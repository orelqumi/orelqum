// Public enquiry intake for Orelqumi Technologies.
// This endpoint accepts submissions; the owner-only /api/portal/leads endpoint remains private.
import {json,fail,ready,bodyJSON,clean,emailOK} from './portal/_lib.js';
// Permit only our own HTTPS Pages deployment hosts and our GitHub Pages origin.
// Numbered preview URLs (e.g. abc123.orelqum.pages.dev) have a distinct Origin.
function allowedOrigin(origin){
 try{
  const url=new URL(origin);
  if(url.protocol!=='https:'||url.username||url.password||url.port||url.pathname!=='/'||url.search||url.hash)return false;
  return url.hostname==='orelqumi.github.io' ||
   url.hostname==='orelqum.pages.dev' ||
   (/^[a-z0-9-]+\.orelqum\.pages\.dev$/.test(url.hostname));
 }catch{return false;}
}
function headersFor(request){
 const origin=request.headers.get('Origin')||'';
 return allowedOrigin(origin)?{'Access-Control-Allow-Origin':origin,'Vary':'Origin'}:{};
}
function respond(request,body,status=200){
 const r=json(body,status);for(const [k,v] of Object.entries(headersFor(request)))r.headers.set(k,v);return r;
}
export function onRequestOptions({request}){
 const origin=request.headers.get('Origin')||'';
 if(!allowedOrigin(origin))return new Response(null,{status:403});
 return new Response(null,{status:204,headers:{...headersFor(request),'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}});
}
export async function onRequestPost({request,env}){
 const origin=request.headers.get('Origin')||'';
 if(!allowedOrigin(origin))return respond(request,{error:'This website is not permitted to submit enquiries.'},403);
 if(!ready(env))return respond(request,{error:'Our enquiry service is temporarily unavailable. Please try again later.'},503);
 try{
  const b=await bodyJSON(request);
  // Quietly acknowledge automated form filling, without storing it.
  if(b.website_url)return respond(request,{ok:true});
  const time=Number(b.form_started_at);
  if(!Number.isFinite(time)||Date.now()-time<1600||Date.now()-time>24*60*60*1000)return respond(request,{error:'Please refresh the form and submit again.'},400);
  if(b.privacy_consent!==true)return respond(request,{error:'Please agree to the privacy notice.'},400);
  const full_name=clean(b.full_name,120),email=clean(b.email,180).toLowerCase(),phone=clean(b.phone,32);
  const kind=clean(b.kind,20),type=clean(b.website_type,120),notes=clean(b.notes,1500);
  if(!['contact','quote','enrol'].includes(kind))return respond(request,{error:'Unknown enquiry type.'},400);
  if(full_name.length<2||!emailOK(email)||!type||notes.length<5)return respond(request,{error:'Please provide your name, email and enquiry details.'},400);
  if(phone&&!/^[+()\d\s.-]{6,32}$/.test(phone))return respond(request,{error:'Please enter a valid phone number.'},400);
  const page_count=clean(b.page_count,32),budget_range=clean(b.budget_range,70),delivery_timeline=clean(b.delivery_timeline,70),launch_date=clean(b.launch_date,20);
  const preferred_contact=clean(b.preferred_contact,40),contact_time=clean(b.contact_time,120),organisation=clean(b.organisation,150),country=clean(b.country,100),project_features=clean(b.project_features,600);
  const website_category=clean(b.website_category,120);
  const allowedPages=['1','2–5','6–10','11–20','21+','Not sure yet'];
  if(page_count&&!allowedPages.includes(page_count))return respond(request,{error:'Choose a valid page count.'},400);
  if(launch_date&&!/^\d{4}-\d{2}-\d{2}$/.test(launch_date))return respond(request,{error:'Choose a valid launch date.'},400);
  if(kind==='quote'&&(!page_count||!budget_range))return respond(request,{error:'Select the page count and budget range.'},400);
  const requested_type=website_category||type;

  // Limit repeated submissions to avoid flooding the owner's CRM.
  const db=env.DB;
  const perEmail=await db.prepare("SELECT COUNT(*) AS count FROM leads WHERE email=? AND created_at >= datetime('now','-1 hour')").bind(email).first();
  if(Number(perEmail?.count||0)>=3)return respond(request,{error:'Too many enquiries from this email. Please try again later.'},429);
  const global=await db.prepare("SELECT COUNT(*) AS count FROM leads WHERE created_at >= datetime('now','-1 hour')").first();
  if(Number(global?.count||0)>=150)return respond(request,{error:'Enquiries are temporarily busy. Please try again later.'},429);
  const id=crypto.randomUUID();
  await db.prepare(`INSERT INTO leads(id,full_name,phone,email,website_type,source,notes,page_count,budget_range,delivery_timeline,launch_date,preferred_contact,contact_time,organisation,country,project_features)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
   .bind(id,full_name,phone,email,requested_type,'Website enquiry',notes,page_count,budget_range,delivery_timeline,launch_date,preferred_contact,contact_time,organisation,country,project_features).run();
  return respond(request,{ok:true,message:'Thank you. Your enquiry has been received by Orelqumi.'},201);
 }catch(e){
  // Avoid exposing database details, SQL, or internal exceptions to visitors.
  console.error('public-enquiry failed',e?.name||'Error');
  return respond(request,{error:'We could not save your enquiry. Please try again later.'},500);
 }
}

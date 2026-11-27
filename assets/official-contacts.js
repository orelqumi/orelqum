// Orelqumi official business contacts. Fill in only VERIFIED public-facing details.
// Do not publish the owner login email unless it is also approved as the business email.
const ORELQUMI_PUBLIC_CONTACTS = Object.freeze({
  email: 'barakareshmy@gmail.com',
  phone: '0727271122',
  whatsapp: '+254727271122', // e.g. +2547... digits with country code
  office: 'Kenya (KE)',
  hours: ''
});
(()=>{const host=document.querySelector('[data-official-contacts]');if(!host)return;
 const c=ORELQUMI_PUBLIC_CONTACTS;const frag=document.createDocumentFragment();
 function item(label,txt,url){if(!txt)return;const p=document.createElement('p');p.style.margin='8px 0';const strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong);const a=document.createElement(url?'a':'span');a.textContent=txt;if(url){a.href=url;a.rel='noopener noreferrer';}p.append(a);frag.append(p);}
 item('Email',c.email,c.email?'mailto:'+c.email:'');item('Phone',c.phone,c.phone?'tel:'+c.phone.replace(/[^+\d]/g,''):'');
 const digits=c.whatsapp.replace(/\D/g,'');item('WhatsApp',c.whatsapp,digits?'https://wa.me/'+digits:'');item('Office',c.office,'');item('Business hours',c.hours,'');
 if(frag.children.length){host.previousElementSibling.hidden=true;host.append(frag);}else host.hidden=true;
})();

-- One-time, non-destructive migration for Orelqumi customer project requirements.
-- Run once only. Existing enquiries and customers are retained.
ALTER TABLE leads ADD COLUMN page_count TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN budget_range TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN delivery_timeline TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN launch_date TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN preferred_contact TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN contact_time TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN organisation TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN country TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN project_features TEXT NOT NULL DEFAULT '';

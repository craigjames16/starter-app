-- Role enum and defaults are defined in 001_initial_schema.sql.
-- Admin bootstrap happens in app code via ADMIN_BOOTSTRAP_EMAIL on signup.

COMMENT ON TYPE public.app_role IS 'Application roles: user (default) and admin';
COMMENT ON COLUMN public.profiles.role IS 'Admin role changes must be audited via admin_audit_events';

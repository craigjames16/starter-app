-- RLS policies: default deny, explicit grants

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
$$;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.billing_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_events ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_select_admin"
  ON public.profiles FOR SELECT
  USING (public.is_admin());

-- billing_customers: users read own row; writes via service role only
CREATE POLICY "billing_customers_select_own"
  ON public.billing_customers FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "billing_customers_select_admin"
  ON public.billing_customers FOR SELECT
  USING (public.is_admin());

-- subscriptions: users read own row; writes via service role only
CREATE POLICY "subscriptions_select_own"
  ON public.subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "subscriptions_select_admin"
  ON public.subscriptions FOR SELECT
  USING (public.is_admin());

-- usage_events
CREATE POLICY "usage_events_select_own"
  ON public.usage_events FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "usage_events_select_admin"
  ON public.usage_events FOR SELECT
  USING (public.is_admin());

-- contact_messages: anyone can submit; admins read
CREATE POLICY "contact_messages_insert_public"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "contact_messages_select_admin"
  ON public.contact_messages FOR SELECT
  USING (public.is_admin());

-- admin_audit_events: admin read only; inserts via service role
CREATE POLICY "admin_audit_events_select_admin"
  ON public.admin_audit_events FOR SELECT
  USING (public.is_admin());

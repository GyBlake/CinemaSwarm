create table if not exists public.agent_profiles (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  name text not null,
  kind text not null default 'agent',
  primary_role text not null,
  primary_domain text not null,
  lifecycle_state text not null check (lifecycle_state in ('seeded', 'gestating', 'active', 'dormant', 'suspended', 'retired', 'archived')),
  autonomy_level text not null check (autonomy_level in ('A0_MANUAL_ONLY', 'A1_REACTIVE', 'A2_PROACTIVE_SUGGEST', 'A3_PROACTIVE_DRAFT', 'A4_SCOPED_AUTONOMY', 'A5_DELEGATED_MULTI_STEP')),
  permission_tier text not null check (permission_tier in ('P0_OBSERVE', 'P1_ADVISE', 'P2_DRAFT', 'P3_SCOPED_EXECUTION', 'P4_EXTERNAL_ACTION', 'P5_SYSTEM_ADMIN')),
  visibility text not null default 'internal' check (visibility in ('internal', 'private', 'public-approved')),
  public_listing boolean not null default false,
  runtime_binding_status text not null default 'not-bound',
  profile jsonb not null default '{}'::jsonb,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, client_key),
  check (visibility <> 'private' or public_listing = false)
);

create index if not exists agent_profiles_project_lifecycle_idx
  on public.agent_profiles (project_id, lifecycle_state);

create index if not exists agent_profiles_project_visibility_idx
  on public.agent_profiles (project_id, visibility);

alter table public.agent_profiles enable row level security;

grant select, insert, update, delete on public.agent_profiles to authenticated;

drop policy if exists "project members can read agent profiles" on public.agent_profiles;
create policy "project members can read agent profiles"
  on public.agent_profiles for select
  using (private.can_access_project(project_id));

drop policy if exists "project editors can insert agent profiles" on public.agent_profiles;
create policy "project editors can insert agent profiles"
  on public.agent_profiles for insert
  with check (private.can_edit_project(project_id) and created_by = auth.uid());

drop policy if exists "project editors can update agent profiles" on public.agent_profiles;
create policy "project editors can update agent profiles"
  on public.agent_profiles for update
  using (private.can_edit_project(project_id))
  with check (private.can_edit_project(project_id));

drop policy if exists "project admins can delete agent profiles" on public.agent_profiles;
create policy "project admins can delete agent profiles"
  on public.agent_profiles for delete
  using (private.can_admin_project(project_id));

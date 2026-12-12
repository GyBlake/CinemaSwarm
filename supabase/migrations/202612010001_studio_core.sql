-- CinemaSwarm Studio cloud foundation
-- Apply only after creating a Supabase project and reviewing access policies.
create extension if not exists pgcrypto;

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated, service_role;

do $$ begin
  create type public.veridex_result as enum ('PASS', 'FAIL', 'UNMEASURED', 'BLOCKED', 'INCONCLUSIVE');
exception when duplicate_object then null; end $$;

create table public.studio_projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  owner_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','producer','editor','reviewer','viewer')),
  created_at timestamptz not null default now(),
  unique (project_id, user_id)
);

create or replace function private.has_project_role(target_project uuid, allowed_roles text[])
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $$
  select exists (
    select 1
    from public.project_members pm
    where pm.project_id = target_project
      and pm.user_id = auth.uid()
      and pm.role = any(allowed_roles)
  );
$$;

create or replace function private.can_access_project(target_project uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $$
  select private.has_project_role(target_project, array['owner','admin','producer','editor','reviewer','viewer']);
$$;

create or replace function private.can_edit_project(target_project uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $$
  select private.has_project_role(target_project, array['owner','admin','producer','editor']);
$$;

create or replace function private.can_admin_project(target_project uuid)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
set row_security = off
as $$
  select private.has_project_role(target_project, array['owner','admin']);
$$;

create or replace function private.add_project_owner_membership()
returns trigger
language plpgsql security definer
set search_path = pg_catalog, public
set row_security = off
as $$
begin
  insert into public.project_members(project_id, user_id, role)
  values (new.id, new.owner_id, 'owner')
  on conflict (project_id, user_id) do nothing;
  return new;
end;
$$;

create trigger studio_projects_add_owner
after insert on public.studio_projects
for each row execute function private.add_project_owner_membership();

-- Authorization predicates live in a non-exposed schema. Only authenticated callers
-- can execute them; each function evaluates membership against auth.uid().
revoke all on function private.has_project_role(uuid, text[]) from public, anon;
revoke all on function private.can_access_project(uuid) from public, anon;
revoke all on function private.can_edit_project(uuid) from public, anon;
revoke all on function private.can_admin_project(uuid) from public, anon;
grant execute on function private.has_project_role(uuid, text[]) to authenticated, service_role;
grant execute on function private.can_access_project(uuid) to authenticated, service_role;
grant execute on function private.can_edit_project(uuid) to authenticated, service_role;
grant execute on function private.can_admin_project(uuid) to authenticated, service_role;


create or replace function private.prevent_project_owner_change()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if new.owner_id is distinct from old.owner_id then
    raise exception 'Project ownership is immutable in this schema; use a reviewed ownership-transfer workflow.';
  end if;
  return new;
end;
$$;

create trigger studio_projects_owner_immutable
before update of owner_id on public.studio_projects
for each row execute function private.prevent_project_owner_change();

create or replace function private.protect_owner_membership()
returns trigger
language plpgsql security definer
set search_path = pg_catalog, public
set row_security = off
as $$
declare
  project_owner uuid;
begin
  if tg_op = 'DELETE' then
    if old.role = 'owner'
       and exists (select 1 from public.studio_projects p where p.id = old.project_id) then
      raise exception 'The project owner membership cannot be removed directly.';
    end if;
    return old;
  end if;

  select owner_id into project_owner
  from public.studio_projects
  where id = new.project_id;

  if new.role = 'owner' and new.user_id is distinct from project_owner then
    raise exception 'Only the immutable project owner may hold the owner role.';
  end if;

  if tg_op = 'UPDATE' and old.role = 'owner'
     and (new.role is distinct from 'owner'
       or new.user_id is distinct from old.user_id
       or new.project_id is distinct from old.project_id) then
    raise exception 'The project owner membership is immutable.';
  end if;

  return new;
end;
$$;

create trigger project_members_protect_owner
before insert or update or delete on public.project_members
for each row execute function private.protect_owner_membership();

create table public.worlds (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  name text not null,
  genre text,
  logline text,
  canon_text text not null default '',
  canon_rules jsonb not null default '[]'::jsonb,
  seed_data jsonb not null default '{}'::jsonb,
  status text not null default 'draft',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, project_id),
  unique (project_id, client_key)
);

create table public.characters (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  world_id uuid,
  name text not null,
  role text not null default '',
  invariant_identity text not null default '',
  canonical_appearance text not null default '',
  voice_reference text not null default '',
  abilities text not null default '',
  relationships jsonb not null default '[]'::jsonb,
  baseline_wardrobe text not null default '',
  baseline_equipment text not null default '',
  status text not null default 'draft',
  notes text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, project_id),
  unique (project_id, client_key),
  foreign key (world_id, project_id) references public.worlds(id, project_id) on delete set null (world_id)
);

create table public.episodes (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  world_id uuid not null,
  season_number integer not null default 1 check (season_number > 0),
  episode_number integer not null check (episode_number > 0),
  title text not null,
  synopsis text not null default '',
  target_runtime_seconds integer check (target_runtime_seconds is null or target_runtime_seconds > 0),
  status text not null default 'seed',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, project_id),
  unique (world_id, season_number, episode_number),
  unique (project_id, client_key),
  foreign key (world_id, project_id) references public.worlds(id, project_id) on delete cascade
);

create table public.panels (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  episode_id uuid not null,
  panel_number integer not null check (panel_number > 0),
  title text not null,
  story_beat text not null default '',
  camera_staging text not null default '',
  sound_direction text not null default '',
  status text not null default 'planned',
  duration_seconds numeric(8,2) check (duration_seconds is null or duration_seconds >= 0),
  continuity_notes text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, project_id),
  unique (episode_id, panel_number),
  unique (project_id, client_key),
  foreign key (episode_id, project_id) references public.episodes(id, project_id) on delete cascade
);

create table public.character_states (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  character_id uuid not null,
  episode_id uuid not null,
  panel_id uuid,
  wardrobe text not null default '',
  body_condition text not null default '',
  equipment text not null default '',
  carried_items text not null default '',
  change_notes text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, project_id),
  unique (project_id, client_key),
  foreign key (character_id, project_id) references public.characters(id, project_id) on delete cascade,
  foreign key (episode_id, project_id) references public.episodes(id, project_id) on delete cascade,
  foreign key (panel_id, project_id) references public.panels(id, project_id) on delete cascade
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  world_id uuid,
  episode_id uuid,
  panel_id uuid,
  asset_type text not null check (asset_type in ('image','video','audio','document','reference','other')),
  display_name text not null,
  storage_bucket text not null default 'cinemaswarm-media',
  storage_path text not null,
  mime_type text not null,
  byte_size bigint not null default 0 check (byte_size >= 0),
  sha256 text,
  source_kind text not null default 'import',
  source_prompt text,
  provider text,
  model text,
  metadata jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, project_id),
  unique (storage_bucket, storage_path),
  unique (project_id, client_key),
  foreign key (world_id, project_id) references public.worlds(id, project_id) on delete set null (world_id),
  foreign key (episode_id, project_id) references public.episodes(id, project_id) on delete set null (episode_id),
  foreign key (panel_id, project_id) references public.panels(id, project_id) on delete set null (panel_id)
);

create table public.character_reference_assets (
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  character_id uuid not null,
  asset_id uuid not null,
  reference_role text not null default 'canonical',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  primary key (project_id, character_id, asset_id),
  foreign key (character_id, project_id) references public.characters(id, project_id) on delete cascade,
  foreign key (asset_id, project_id) references public.media_assets(id, project_id) on delete cascade
);

create table public.character_state_assets (
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  character_state_id uuid not null,
  asset_id uuid not null,
  purpose text not null default 'continuity_evidence',
  created_at timestamptz not null default now(),
  primary key (project_id, character_state_id, asset_id),
  foreign key (character_state_id, project_id) references public.character_states(id, project_id) on delete cascade,
  foreign key (asset_id, project_id) references public.media_assets(id, project_id) on delete cascade
);

create table public.media_asset_references (
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  asset_id uuid not null,
  reference_asset_id uuid not null,
  relationship text not null check (relationship in ('reference','derived_from','variation','composite_source')),
  created_at timestamptz not null default now(),
  primary key (project_id, asset_id, reference_asset_id, relationship),
  check (asset_id <> reference_asset_id),
  foreign key (asset_id, project_id) references public.media_assets(id, project_id) on delete cascade,
  foreign key (reference_asset_id, project_id) references public.media_assets(id, project_id) on delete cascade
);

create table public.asset_versions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  asset_id uuid not null,
  version_number integer not null check (version_number > 0),
  storage_path text not null,
  sha256 text,
  source_prompt text,
  provider text,
  model text,
  provenance jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (asset_id, version_number),
  foreign key (asset_id, project_id) references public.media_assets(id, project_id) on delete cascade
);

create table public.sound_cues (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  episode_id uuid not null,
  panel_id uuid,
  media_asset_id uuid,
  title text not null,
  category text not null check (category in ('ambience','score','dialogue','foley','transition')),
  start_ms bigint not null default 0 check (start_ms >= 0),
  duration_ms bigint not null default 60000 check (duration_ms > 0),
  gain_db numeric(6,2) not null default -18 check (gain_db between -60 and 12),
  fade_in_ms bigint not null default 0 check (fade_in_ms >= 0),
  fade_out_ms bigint not null default 0 check (fade_out_ms >= 0),
  loop_to_duration boolean not null default false,
  duck_under_dialogue boolean not null default true,
  notes text not null default '',
  status text not null default 'briefed',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, client_key),
  foreign key (episode_id, project_id) references public.episodes(id, project_id) on delete cascade,
  foreign key (panel_id, project_id) references public.panels(id, project_id) on delete set null (panel_id),
  foreign key (media_asset_id, project_id) references public.media_assets(id, project_id) on delete set null (media_asset_id)
);

create table public.review_decisions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  panel_id uuid not null,
  discipline text not null check (discipline in ('narrative','canon_integrity','visual_continuity')),
  result public.veridex_result not null default 'UNMEASURED',
  reviewer_id uuid references auth.users(id) on delete set null,
  notes text not null default '',
  evidence jsonb not null default '[]'::jsonb,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, client_key),
  foreign key (panel_id, project_id) references public.panels(id, project_id) on delete cascade
);

create table public.generation_jobs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  client_key text not null,
  episode_id uuid,
  panel_id uuid,
  job_type text not null check (job_type in ('image','video','audio','text','other')),
  provider text,
  model text,
  prompt_text text not null default '',
  parameters jsonb not null default '{}'::jsonb,
  seed_asset_ids uuid[] not null default '{}',
  status text not null default 'queued' check (status in ('queued','running','succeeded','failed','cancelled')),
  output_asset_ids uuid[] not null default '{}',
  error_summary text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  completed_at timestamptz,
  unique (id, project_id),
  unique (project_id, client_key),
  foreign key (episode_id, project_id) references public.episodes(id, project_id) on delete set null (episode_id),
  foreign key (panel_id, project_id) references public.panels(id, project_id) on delete set null (panel_id)
);

create table public.generation_job_assets (
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  generation_job_id uuid not null,
  asset_id uuid not null,
  role text not null check (role in ('input','seed','reference','output')),
  created_at timestamptz not null default now(),
  primary key (project_id, generation_job_id, asset_id, role),
  foreign key (generation_job_id, project_id) references public.generation_jobs(id, project_id) on delete cascade,
  foreign key (asset_id, project_id) references public.media_assets(id, project_id) on delete cascade
);

create or replace function private.bind_review_decision_identity()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if tg_op = 'INSERT' then
    if auth.uid() is not null then
      new.reviewer_id := auth.uid();
    end if;
  else
    new.reviewer_id := old.reviewer_id;
  end if;
  return new;
end;
$$;

create trigger review_decisions_bind_reviewer
before insert or update on public.review_decisions
for each row execute function private.bind_review_decision_identity();

create index worlds_project_idx on public.worlds(project_id);
create index characters_project_world_idx on public.characters(project_id, world_id);
create index episodes_project_world_idx on public.episodes(project_id, world_id, season_number, episode_number);
create index panels_episode_order_idx on public.panels(project_id, episode_id, panel_number);
create index character_states_character_time_idx on public.character_states(project_id, character_id, created_at desc);
create index media_assets_panel_idx on public.media_assets(project_id, panel_id);
create index sound_cues_episode_time_idx on public.sound_cues(project_id, episode_id, start_ms);
create index review_decisions_panel_idx on public.review_decisions(project_id, panel_id);
create index generation_jobs_status_idx on public.generation_jobs(project_id, status, created_at desc);
create index character_reference_assets_character_idx on public.character_reference_assets(project_id, character_id, sort_order);
create index character_state_assets_state_idx on public.character_state_assets(project_id, character_state_id);
create index media_asset_references_source_idx on public.media_asset_references(project_id, asset_id);
create index generation_job_assets_job_idx on public.generation_job_assets(project_id, generation_job_id);

create or replace function private.touch_updated_at()
returns trigger language plpgsql
set search_path = pg_catalog, public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Trigger-only functions are kept in the non-exposed private schema.
-- Authenticated roles receive EXECUTE only so table triggers can fire on their writes;
-- these trigger-returning routines are not callable as PostgREST RPC endpoints.
revoke all on function private.add_project_owner_membership() from public, anon;
revoke all on function private.protect_owner_membership() from public, anon;
grant execute on function private.add_project_owner_membership() to authenticated, service_role;
grant execute on function private.protect_owner_membership() to authenticated, service_role;

revoke all on function private.prevent_project_owner_change() from public, anon;
revoke all on function private.bind_review_decision_identity() from public, anon;
revoke all on function private.touch_updated_at() from public, anon;
grant execute on function private.prevent_project_owner_change() to authenticated, service_role;
grant execute on function private.bind_review_decision_identity() to authenticated, service_role;
grant execute on function private.touch_updated_at() to authenticated, service_role;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'studio_projects','worlds','characters','episodes','panels',
    'character_states','media_assets','sound_cues','review_decisions'
  ] loop
    execute format('create trigger %I_touch_updated_at before update on public.%I for each row execute function private.touch_updated_at()', table_name, table_name);
  end loop;
end;
$$;

alter table public.studio_projects enable row level security;
create policy "project owner and members can read project"
  on public.studio_projects for select
  using (owner_id = auth.uid() or private.can_access_project(id));
create policy "authenticated users can create owned project"
  on public.studio_projects for insert
  with check (owner_id = auth.uid());
create policy "project admins can update project"
  on public.studio_projects for update
  using (private.can_admin_project(id))
  with check (private.can_admin_project(id));
create policy "project owner can delete project"
  on public.studio_projects for delete
  using (owner_id = auth.uid());

alter table public.project_members enable row level security;
create policy "project members can read membership"
  on public.project_members for select
  using (private.can_access_project(project_id));
create policy "project admins can add membership"
  on public.project_members for insert
  with check (private.can_admin_project(project_id));
create policy "project admins can update membership"
  on public.project_members for update
  using (private.can_admin_project(project_id))
  with check (private.can_admin_project(project_id));
create policy "project admins can remove membership"
  on public.project_members for delete
  using (private.can_admin_project(project_id));

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'worlds','characters','episodes','panels','character_states',
    'media_assets','character_reference_assets','character_state_assets',
    'media_asset_references','asset_versions','sound_cues','generation_jobs','generation_job_assets'
  ] loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('create policy %I on public.%I for select using (private.can_access_project(project_id))', table_name || '_members_read', table_name);
    execute format('create policy %I on public.%I for insert with check (private.can_edit_project(project_id))', table_name || '_editors_insert', table_name);
    execute format('create policy %I on public.%I for update using (private.can_edit_project(project_id)) with check (private.can_edit_project(project_id))', table_name || '_editors_update', table_name);
    execute format('create policy %I on public.%I for delete using (private.can_edit_project(project_id))', table_name || '_editors_delete', table_name);
  end loop;
end;
$$;

alter table public.review_decisions enable row level security;
create policy "project members can read review decisions"
  on public.review_decisions for select
  using (private.can_access_project(project_id));
create policy "reviewers can record review decisions"
  on public.review_decisions for insert
  with check (private.has_project_role(project_id, array['owner','admin','producer','editor','reviewer']));
create policy "reviewers can update review decisions"
  on public.review_decisions for update
  using (
    private.has_project_role(project_id, array['owner','admin','producer','editor'])
    or (
      reviewer_id = auth.uid()
      and private.has_project_role(project_id, array['reviewer'])
    )
  )
  with check (
    private.has_project_role(project_id, array['owner','admin','producer','editor'])
    or (
      reviewer_id = auth.uid()
      and private.has_project_role(project_id, array['reviewer'])
    )
  );
create policy "project admins can delete review decisions"
  on public.review_decisions for delete
  using (private.can_admin_project(project_id));

-- PostgREST requires table privileges in addition to RLS policies.
-- No application table privileges are granted to anon.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on
  public.studio_projects,
  public.project_members,
  public.worlds,
  public.characters,
  public.episodes,
  public.panels,
  public.character_states,
  public.media_assets,
  public.character_reference_assets,
  public.character_state_assets,
  public.media_asset_references,
  public.asset_versions,
  public.sound_cues,
  public.review_decisions,
  public.generation_jobs,
  public.generation_job_assets
to authenticated, service_role;

insert into storage.buckets (id, name, public, file_size_limit)
values ('cinemaswarm-media', 'cinemaswarm-media', false, 524288000)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

-- Object paths must be <project-uuid>/<asset-id>/<filename>.
-- Regex guards the cast so malformed object names fail closed instead of raising a UUID cast error.
create policy "project members can read media objects"
  on storage.objects for select
  using (
    bucket_id = 'cinemaswarm-media'
    and split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and private.can_access_project((split_part(name, '/', 1))::uuid)
  );
create policy "project editors can upload media objects"
  on storage.objects for insert
  with check (
    bucket_id = 'cinemaswarm-media'
    and split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and private.can_edit_project((split_part(name, '/', 1))::uuid)
  );
create policy "project editors can update media objects"
  on storage.objects for update
  using (
    bucket_id = 'cinemaswarm-media'
    and split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and private.can_edit_project((split_part(name, '/', 1))::uuid)
  )
  with check (
    bucket_id = 'cinemaswarm-media'
    and split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and private.can_edit_project((split_part(name, '/', 1))::uuid)
  );
create policy "project editors can delete media objects"
  on storage.objects for delete
  using (
    bucket_id = 'cinemaswarm-media'
    and split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and private.can_edit_project((split_part(name, '/', 1))::uuid)
  );

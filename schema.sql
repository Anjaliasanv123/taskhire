create table tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  instructions text not null,
  rubric text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create table submissions (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  name text not null,
  email text not null,
  answer text not null,
  suggested_score int check (suggested_score between 0 and 10),
  reason text,
  final_score int check (final_score between 0 and 10),
  created_at timestamptz not null default now(),
  unique (task_id, email)
);
alter table tasks enable row level security;
alter table submissions enable row level security;

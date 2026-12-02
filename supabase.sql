create table if not exists public.empathy_players (
 token uuid primary key,
 room text not null check (room ~ '^[A-Z0-9]{1,12}$'),
 name text not null check (char_length(name) between 1 and 30),
 score integer not null default 0 check (score between 0 and 1500),
 progress integer not null default 0 check (progress between 0 and 5),
 last_points integer not null default 0,
 updated_at timestamptz not null default now()
);
create index if not exists empathy_ranking on public.empathy_players(room,score desc,progress desc,updated_at asc);
alter table public.empathy_players enable row level security;
revoke all on public.empathy_players from anon, authenticated;
grant select,insert,update on public.empathy_players to service_role;

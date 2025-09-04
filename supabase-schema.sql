-- Supabase schema for Life RPG single-user app

create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  name text not null default 'Walid',
  level int not null default 1,
  exp int not null default 0,
  gold int not null default 600,
  health text not null default '❤️❤️❤️',
  energy int not null default 100,
  stats jsonb not null default '{"Discipline":1,"Knowledge":1,"IT Skills":1,"Fitness":1,"Wealth":1}',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Seed single user
insert into users (name) values ('Walid') on conflict do nothing;

create table if not exists habits (
  id uuid primary key default gen_random_uuid(),
  user_id text references users(id) on delete cascade,
  name text not null,
  type text check (type in ('good','bad')) not null,
  exp_impact int not null,
  frequency text check (frequency in ('daily','weekly')) not null,
  streak int not null default 0,
  last_completed_date date,
  completed_today boolean not null default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists quests (
  id uuid primary key default gen_random_uuid(),
  user_id text references users(id) on delete cascade,
  name text not null,
  type text check (type in ('daily','weekly','monthly')) not null,
  exp_reward int not null,
  gold_reward int not null,
  completed boolean not null default false,
  due_date timestamp with time zone not null,
  streak int not null default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists bosses (
  id uuid primary key default gen_random_uuid(),
  user_id text references users(id) on delete cascade,
  name text not null,
  goal_description text not null,
  exp_reward int not null,
  gold_reward int not null,
  completed boolean not null default false,
  progress int not null default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists achievements (
  id uuid primary key default gen_random_uuid(),
  user_id text references users(id) on delete cascade,
  name text not null,
  description text not null,
  unlocked boolean not null default false,
  exp_bonus int not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists rewards (
  id uuid primary key default gen_random_uuid(),
  user_id text references users(id) on delete cascade,
  name text not null,
  cost int not null,
  description text,
  purchased boolean not null default false,
  quantity int not null default 1,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists completion_logs (
  id uuid primary key default gen_random_uuid(),
  user_id text references users(id) on delete cascade,
  date date not null,
  related_id uuid not null,
  related_type text check (related_type in ('habit','quest')) not null,
  completed boolean not null default false,
  created_at timestamp with time zone default now()
);



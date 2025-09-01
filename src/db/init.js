import 'dotenv/config';
import { query } from './index.js';

async function migrate() {
  // Ensure pgcrypto for gen_random_uuid()
  await query(`create extension if not exists pgcrypto;`);
  await query(`create table if not exists users (
    id uuid primary key default gen_random_uuid(),
    email text unique not null,
    password_hash text not null,
    created_at timestamptz not null default now()
  );`);

  await query(`create table if not exists platforms (
    id text primary key,
    name text not null,
    created_at timestamptz not null default now()
  );`);

  await query(`create table if not exists user_platform_credentials (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references users(id) on delete cascade,
    platform_id text not null references platforms(id) on delete cascade,
    enc_api_key bytea,
    iv bytea,
    created_at timestamptz not null default now(),
    unique(user_id, platform_id)
  );`);

  // Evolve schema: add username/password encrypted columns if not exists
  // Also relax enc_api_key nullability for legacy rows
  await query(`alter table user_platform_credentials alter column enc_api_key drop not null;`).catch(() => {});
  await query(`alter table user_platform_credentials alter column iv drop not null;`).catch(() => {});
  await query(`alter table user_platform_credentials add column if not exists enc_username bytea;`);
  await query(`alter table user_platform_credentials add column if not exists iv_username bytea;`);
  await query(`alter table user_platform_credentials add column if not exists enc_password bytea;`);
  await query(`alter table user_platform_credentials add column if not exists iv_password bytea;`);

  await query(`create table if not exists chat_messages (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references users(id) on delete cascade,
    role text not null check (role in ('user','assistant','system')),
    content text not null,
    created_at timestamptz not null default now()
  );`);

  // Seed OpenAI platform
  await query(`insert into platforms (id, name)
               values ('openai','OpenAI')
               on conflict (id) do nothing;`);

  console.log('Migration complete.');
  process.exit(0);
}

migrate().catch(err => { console.error(err); process.exit(1); });

import { connect } from './connection'

const sql = connect({ max: 1 })

await sql.unsafe('drop schema if exists core, portfolio, leasing, billing, maintenance cascade')
await sql.unsafe('drop table if exists public.schema_migrations, public.seed_info')
// The record `protobase migrate` keeps, which names the app's files: without it they are applied again. The auth store
// and the framework's own schemas stay as they are, with their record.
await sql.unsafe("do $$ begin if to_regclass('migrations.applied') is not null then delete from migrations.applied where name ~ '^[0-9]+_'; end if; end $$")
console.log('dropped all real estate schemas')

await sql.end()

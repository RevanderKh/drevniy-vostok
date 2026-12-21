begin;
create schema east_private;
revoke all on schema east_private from public,anon,authenticated;
create table east_private.owner_claim(email text primary key);
alter table east_private.owner_claim enable row level security;
create table east_private.people(
 uid uuid primary key references auth.users(id) on delete cascade,
 nick text not null default 'Студент', avatar int not null default 0,
 compete boolean not null default false, frozen boolean not null default false,
 manager boolean not null default false, doc jsonb not null default '{}', rev bigint not null default 0
);
create table east_private.points(
 uid uuid references east_private.people on delete cascade, course text, item text,
 day date default (now() at time zone 'Europe/Moscow')::date, atime timestamptz default clock_timestamp(),
 amount int not null, primary key(uid,course,item,day)
);
create index by_day on east_private.points(day,uid);
create table east_private.settings(id boolean primary key default true, unit int default 10 check(unit between 1 and 100), goal int default 100 check(goal between 1 and 100000));
insert into east_private.settings default values;
create table east_private.reports(id bigint generated always as identity primary key,uid uuid references east_private.people on delete set null,body text, closed boolean default false, created timestamptz default now());
create index if not exists east_reports_user on east_private.reports(uid);
create table public.east_courses(code text primary key, content jsonb not null, visible boolean default true, rev int default 1);
alter table public.east_courses enable row level security;
revoke all on public.east_courses from public,anon,authenticated;
grant select on public.east_courses to anon,authenticated;
create policy published on public.east_courses for select using(visible);
alter table east_private.people enable row level security;
alter table east_private.points enable row level security;
alter table east_private.settings enable row level security;
alter table east_private.reports enable row level security;
revoke all on all tables in schema east_private from public,anon,authenticated;

create function east_private.dispatch(op text,p jsonb default '{}') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
 u uuid:=auth.uid(); me east_private.people; cfg east_private.settings;
 today date:=(now() at time zone 'Europe/Moscow')::date;
 c text:=p->>'course'; k text:=p->>'item'; payload jsonb; expected text; pts int:=0; n int; result jsonb;
begin
 if u is null then raise exception 'login required'; end if;
 insert into east_private.people(uid) values(u) on conflict do nothing;
 select * into me from east_private.people where uid=u for update;
 if not me.manager and exists(select 1 from east_private.owner_claim) then
   delete from east_private.owner_claim where email=(select lower(email) from auth.users where id=u and email_confirmed_at is not null);
   if found then update east_private.people set manager=true where uid=u returning * into me; end if;
 end if;
 if me.frozen then raise exception 'account frozen'; end if;
 select * into cfg from east_private.settings;
 if op='sync' then
   if jsonb_typeof(p->'doc') is distinct from 'object' or octet_length((p->'doc')::text)>1000000 then raise exception 'invalid document'; end if;
   if (p->>'rev')::bigint is distinct from me.rev then return jsonb_build_object('conflict',true,'rev',me.rev,'doc',me.doc); end if;
   update east_private.people set doc=p->'doc',rev=rev+1 where uid=u returning * into me;
 elsif op='profile' then
   if length(trim(p->>'nick')) not between 2 and 28 or (p->>'avatar')::int not between 0 and 5 then raise exception 'invalid profile';end if;
   update east_private.people set nick=trim(p->>'nick'),avatar=(p->>'avatar')::int,compete=(p->>'compete')::boolean where uid=u returning * into me;
 elsif op='answer' then
   select content into payload from public.east_courses where code=c and visible;
   if k ~ '^[1-9][0-9]{0,4}-[0-9]{1,2}$' then
     expected:=split_part(payload->'rows'->(split_part(k,'-',1)::int-1)->>(split_part(k,'-',2)::int+3),':',1);
   else expected:=payload->'answers'->>k;
   end if;
   if expected is null or expected='' or expected is distinct from (p->>'answer') then return '{"xp":0}'; end if;
   select count(*) into n from east_private.points where uid=u and day=today;
   if n<80 and not exists(select 1 from east_private.points where uid=u and atime>clock_timestamp()-interval '2 seconds') then
     insert into east_private.points(uid,course,item,amount) values(u,c,k,case when k like 'task%' then cfg.unit*2 else cfg.unit end)
     on conflict do nothing returning amount into pts;
   end if;
   return jsonb_build_object('xp',coalesce(pts,0));
 elsif op='board' then
   select jsonb_agg(t) into result from (
     select nick,avatar,sum(amount) as xp, a.uid=u as mine
     from east_private.people a join east_private.points b using(uid)
     where a.compete and not a.frozen and b.day>=case p->>'period'
       when 'week' then date_trunc('week',today::timestamp)::date
       when 'month' then date_trunc('month',today::timestamp)::date else date '2000-01-01' end
     group by a.uid order by xp desc,min(b.atime),a.uid limit 100
   ) t; return coalesce(result,'[]');
 elsif op='report' then
   if coalesce(length(trim(p->>'body')),0) not between 3 and 1200 or
   (select count(*) from east_private.reports where uid=u and created>now()-interval '1 hour')>=10 then raise exception 'report rejected';end if;
   insert into east_private.reports(uid,body) values(u,p->>'body'); return 'true';
 elsif op='admin' and me.manager then
   if p->>'action'='freeze' then
     update east_private.people set frozen=(p->>'value')::boolean where uid=(p->>'id')::uuid and not manager;
   elsif p->>'action'='resolve' then
     update east_private.reports set closed=(p->>'value')::boolean where id=(p->>'id')::bigint;
   elsif p->>'action'='rules' then
     update east_private.settings set unit=(p->>'unit')::int,goal=(p->>'goal')::int where id returning * into cfg;
   elsif p->>'action'='publish' then
     payload:=p->'content';
     if c !~ '^[a-z0-9_-]{1,40}$' or jsonb_typeof(payload->'rows') is distinct from 'array' or jsonb_array_length(payload->'rows')=0 or length(payload::text)>2000000 then raise exception 'invalid course';end if;
     insert into public.east_courses(code,content,visible) values(c,payload,(p->>'visible')::boolean)
     on conflict(code) do update set content=excluded.content,visible=excluded.visible,rev=east_courses.rev+1
     where east_courses.rev=(p->>'rev')::int;
     if not found then raise exception 'revision conflict';end if;
   end if;
   return jsonb_build_object('people',(select jsonb_agg(jsonb_build_object('id',uid,'nick',nick,'frozen',frozen,'admin',manager) order by nick) from east_private.people),
    'reports',(select jsonb_agg(r order by created desc) from east_private.reports r),
    'courses',(select jsonb_agg(d order by code) from public.east_courses d),'rules',to_jsonb(cfg));
 elsif op<>'me' then raise exception 'not permitted'; end if;
 return jsonb_build_object('doc',me.doc,'rev',me.rev,'nick',me.nick,'avatar',me.avatar,'compete',me.compete,'admin',me.manager,'rules',to_jsonb(cfg),
 'xp',(select coalesce(sum(amount),0) from east_private.points where uid=u),
 'history',(select jsonb_agg(t order by day desc) from (select day,sum(amount) as xp from east_private.points where uid=u group by day order by day desc limit 366)t));
end; $$;
revoke all on function east_private.dispatch(text,jsonb) from public,anon,authenticated;
grant usage on schema east_private to authenticated;
grant execute on function east_private.dispatch(text,jsonb) to authenticated;
create function public.east_api(op text,p jsonb default '{}') returns jsonb
language sql security invoker set search_path = '' as $$
select east_private.dispatch(op,p);
$$;
revoke all on function public.east_api(text,jsonb) from public,anon,authenticated;
grant execute on function public.east_api(text,jsonb) to authenticated;
commit;
do $upgrade$
declare
 src text:=pg_get_functiondef('east_private.dispatch(text,jsonb)'::regprocedure);
begin
 if position('taskHard:' in src)>0 then return;end if;
 src:=replace(src,$old$else expected:=payload->'answers'->>k;$old$,$new$
   elsif k ~ '^taskHard:[1-9][0-9]{0,4}-[0-9]{1,2}$' then
     expected:=split_part(payload->'rows'->(split_part(substr(k,10),'-',1)::int-1)->>(split_part(k,'-',2)::int+3),':',1);
   elsif k='hardFinal' then
     if jsonb_typeof(p->'answer') is distinct from 'object' then return '{"xp":0}';end if;
     select count(*) into n from east_private.points where uid=u and course=c and day=today and item like 'taskHard:%';
     if n<9 then return '{"xp":0}';end if;
     select count(*) into n from jsonb_each_text(p->'answer') f where case when f.key ~ '^[1-9][0-9]{0,4}-[0-9]{1,2}$' then
       f.value<>'' and f.value=split_part(payload->'rows'->(split_part(f.key,'-',1)::int-1)->>(split_part(f.key,'-',2)::int+3),':',1)
       else false end;
     if n<>3 then return '{"xp":0}';end if;
     expected:=p->>'answer';
   else expected:=payload->'answers'->>k;$new$);
 src:=replace(src,'case when k like ''task%'' then cfg.unit*2 else cfg.unit end','case when k=''hardFinal'' then cfg.unit*5 when k like ''task%'' then cfg.unit*2 else cfg.unit end');
 if position('taskHard:' in src)=0 or position('cfg.unit*5' in src)=0 then raise exception 'unexpected version';end if;
 execute src;
end $upgrade$;

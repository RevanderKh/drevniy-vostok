create or replace function public.east_stats27() returns jsonb
language plpgsql security definer set search_path='' as $$
declare today date := (now() at time zone 'Europe/Moscow')::date;
begin
 if not exists(select 1 from east_private.people where uid=auth.uid() and manager and not frozen) then raise exception 'not permitted'; end if;
 return jsonb_build_object(
 'today',today,'participants',(select count(*) from east_private.people where compete and not frozen),
 'week',(select count(distinct uid) from east_private.points where day between today-6 and today),
 'xp',(select coalesce(sum(amount),0) from east_private.points),
 'days',(select jsonb_agg(jsonb_build_array(d,n,x) order by d desc) from
 (select today-i d,count(distinct uid) n,coalesce(sum(amount),0) x from generate_series(0,6) i left join east_private.points on day=today-i group by i) s),
 'east',(select jsonb_build_array(sum(tries),sum(hits),count(*) filter(where tries>0)) from
 (select case when doc#>>'{east,tries}' ~ '^[0-9]{1,10}$' then (doc#>>'{east,tries}')::bigint else 0 end tries,
 case when doc#>>'{east,hits}' ~ '^[0-9]{1,10}$' then (doc#>>'{east,hits}')::bigint else 0 end hits from east_private.people) t));
end $$;
revoke all on function public.east_stats27() from public,anon;
grant execute on function public.east_stats27() to authenticated;

alter table east_private.people add column if not exists look29 jsonb not null default '{}'::jsonb;
do $migration$
declare src text:=pg_get_functiondef('east_private.dispatch(text,jsonb)'::regprocedure);
begin
if position('me.look29' in src)>0 then return;end if;
src:=replace(src,'(p->>''avatar'')::int not between 0 and 5','(p->>''avatar'')::int not between 0 and 17');
src:=replace(src,'set nick=trim(p->>''nick'')',$patch$set look29=case when p ? 'look29' then jsonb_build_object(
 'bio',left(trim(p#>>'{look29,bio}'),96),
 'title',left(p#>>'{look29,title}',2),
 'cover',left(p#>>'{look29,cover}',2),
 'frame',left(p#>>'{look29,frame}',2)) else look29 end,nick=trim(p->>'nick')$patch$);
src:=replace(src,'''nick'',me.nick','''look29'',me.look29,''nick'',me.nick');
if position('me.look29' in src)=0 or position('set look29=' in src)=0 or position('between 0 and 17' in src)=0 then raise exception 'unexpected dispatch';end if;
execute src;
end $migration$;

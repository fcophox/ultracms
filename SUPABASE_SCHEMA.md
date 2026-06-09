# Esquema de Base de Datos para Supabase (Template CMS)

Este documento detalla la estructura y sentencias SQL necesarias para configurar las tablas en tu nuevo proyecto de Supabase. Copia y ejecuta este script en el editor SQL de tu panel de Supabase.

---

## 1. Tablas del Sistema

### Tabla: Artículos (`articles`)
Almacena los artículos y publicaciones del blog, con soporte para traducción (Español e Inglés) y conteo de "likes".

```sql
create table public.articles (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  content text,
  category text,
  status text default 'draft' check (status in ('draft', 'published')),
  published_at timestamp with time zone,
  image_url text,
  tags text[] default '{}'::text[],
  download_url text, -- Si tiene PDF descargable
  title_en text,
  slug_en text unique,
  content_en text,
  likes integer default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Habilitar Row Level Security (RLS)
alter table public.articles enable row level security;
```

### Tabla: Servicios (`services`)
Almacena los servicios dinámicos que se muestran en el sitio web y son gestionados desde el panel de administración.

```sql
create table public.services (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  title_en text,
  description text,
  description_en text,
  icon text default 'Wrench', -- Nombre del icono de Lucide
  status text default 'published' check (status in ('draft', 'published')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Habilitar Row Level Security (RLS)
alter table public.services enable row level security;
```

### Tabla: Mensajes de Contacto (`contact_messages`)
Almacena los mensajes enviados por los usuarios a través de los distintos formularios de la página de contacto.

```sql
create table public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message_type text not null, -- 'message', 'consulting', 'meeting'
  message text not null,
  status text default 'new' check (status in ('new', 'read', 'replied')),
  is_archived boolean default false,
  created_at timestamp with time zone default now()
);

-- Habilitar Row Level Security (RLS)
alter table public.contact_messages enable row level security;
```

### Tabla: Configuración de Calendario (`availability_settings`)
Almacena las restricciones de disponibilidad y horas bloqueadas para el agendamiento en el formulario de contacto.

```sql
create table public.availability_settings (
  id uuid default '00000000-0000-0000-0000-000000000000'::uuid primary key,
  restricted_days integer[] default '{}'::integer[], -- Días bloqueados (0: Domingo, 1: Lunes, etc.)
  daily_slot_restrictions jsonb default '{}'::jsonb,  -- Rangos de horas bloqueados por día
  updated_at timestamp with time zone default now()
);

-- Insertar configuración por defecto si no existe
insert into public.availability_settings (id, restricted_days, daily_slot_restrictions)
values ('00000000-0000-0000-0000-000000000000'::uuid, '{}'::integer[], '{}'::jsonb)
on conflict (id) do nothing;

-- Habilitar Row Level Security (RLS)
alter table public.availability_settings enable row level security;
```

---

## 2. Políticas RLS (Seguridad)

Para permitir que el frontend del sitio lea información pública (como artículos o servicios publicados) y envíe mensajes de contacto, pero que solo los usuarios administradores puedan modificar la base de datos, ejecuta las siguientes políticas:

### Políticas para `articles`
```sql
-- Permitir lectura a usuarios no autenticados solo si están publicados
create policy "Permitir lectura de artículos publicados" 
on public.articles for select 
using (status = 'published');

-- Permitir todo a usuarios administradores autenticados
create policy "Permitir todo a administradores" 
on public.articles for all 
to authenticated 
using (true) 
with check (true);
```

### Políticas para `services`
```sql
-- Permitir lectura de servicios publicados a cualquiera
create policy "Permitir lectura de servicios publicados" 
on public.services for select 
using (status = 'published');

-- Permitir todo a administradores autenticados
create policy "Permitir todo a administradores en servicios" 
on public.services for all 
to authenticated 
using (true) 
with check (true);
```

### Políticas para `contact_messages`
```sql
-- Permitir inserción anónima (pública)
create policy "Permitir crear mensajes de contacto" 
on public.contact_messages for insert 
with check (true);

-- Permitir lectura/actualización solo a administradores autenticados
create policy "Permitir gestión a administradores en contactos" 
on public.contact_messages for all 
to authenticated 
using (true) 
with check (true);
```

### Políticas para `availability_settings`
```sql
-- Permitir lectura pública de configuraciones de calendario
create policy "Permitir lectura pública de disponibilidad" 
on public.availability_settings for select 
using (true);

-- Permitir todo a administradores autenticados
create policy "Permitir actualizar disponibilidad a administradores" 
on public.availability_settings for all 
to authenticated 
using (true) 
with check (true);
```

---

## 3. Triggers para Actualización Automática (`updated_at`)

Crea la función y los triggers correspondientes para actualizar la columna `updated_at` al modificar filas:

```sql
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_articles_updated_at
before update on public.articles
for each row execute function public.handle_updated_at();

create trigger set_services_updated_at
before update on public.services
for each row execute function public.handle_updated_at();
```

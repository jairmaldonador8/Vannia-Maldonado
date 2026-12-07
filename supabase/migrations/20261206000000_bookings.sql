-- Citas agendadas desde el sitio web.
-- El servidor usa la service role key (omite RLS). RLS activo y SIN politicas
-- publicas: con la anon key nadie puede leer ni escribir.

create table public.bookings (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  start_at          timestamptz not null,
  end_at            timestamptz not null,
  status            text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  name              text not null check (char_length(name) between 2 and 80),
  phone             text not null,           -- E.164, ej. +529999915653
  email             text,
  reason            text not null check (reason in ('rinoplastia', 'septoplastia', 'valoracion', 'otro')),
  notes             text check (notes is null or char_length(notes) <= 500),
  consent_at        timestamptz not null,    -- aceptacion del aviso de privacidad (hora del servidor)
  privacy_version   text not null,           -- version (fecha) del aviso aceptado
  calendar_event_id text,
  whatsapp_notified boolean not null default false,
  constraint bookings_range_ok check (end_at > start_at)
);

-- Un solo horario activo por inicio de cita.
create unique index bookings_active_slot_uidx
  on public.bookings (start_at)
  where status = 'confirmed';

-- Ademas: ninguna cita activa puede traslaparse con otra.
alter table public.bookings
  add constraint bookings_no_overlap
  exclude using gist (tstzrange(start_at, end_at) with &&)
  where (status = 'confirmed');

create index bookings_phone_idx on public.bookings (phone) where status = 'confirmed';

alter table public.bookings enable row level security;
-- (sin politicas a proposito)

-- Reversa:
--   drop table public.bookings;

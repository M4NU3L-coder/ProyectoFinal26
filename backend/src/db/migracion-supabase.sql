-- Ejecutar en Supabase SQL Editor después de crear las tablas con schema.sql.
-- Bloquea el acceso anónimo a las tablas mediante la Data API de Supabase.
-- El backend Node se conecta con DATABASE_URL y realiza las consultas desde el servidor.

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_posts ENABLE ROW LEVEL SECURITY;

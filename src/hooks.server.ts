import { createServerClient } from '@supabase/ssr';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
  const supabase = createServerClient(
    import.meta.env.PUBLIC_SUPABASE_URL!,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name) => event.cookies.get(name),
        set: (name, value, options) => event.cookies.set(name, value, options),
        remove: (name, options) => event.cookies.delete(name, options)
      }
    }
  );

  // get session on every request
  const {
    data: { session }
  } = await supabase.auth.getSession();

  // store in locals for server-side load()
  event.locals.session = session;

  // make supabase available during the request (optional)
  event.locals.supabase = supabase;

  // continue processing
  return resolve(event);
};

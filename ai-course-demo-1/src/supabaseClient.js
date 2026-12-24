import { createClient } from "@supabase/supabase-js";

// These come from .env.local (never committed). Only the PUBLISHABLE key belongs here:
// it is safe in a browser because Row Level Security limits what it can do.
// Never put a service_role or secret key in this project.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = url && key ? createClient(url, key) : null;

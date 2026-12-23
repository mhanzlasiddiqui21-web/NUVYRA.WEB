"use strict";

const SUPABASE_URL =
  "https://hhrybvrdabzhbqqjkauc.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_HzZoFzXLZriyWMY_-0EDYQ_EKBnZY-S";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

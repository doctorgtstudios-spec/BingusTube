export async function onRequestGet({ env }) {
  const url = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "https://logllxatmsftlymqqyzv.supabase.co";
  const anonKey = env.SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY || "sb_publishable_xibOvypbosX6O9fhIjZViw_NT5ZnLWo";
  const storageHost = env.SUPABASE_STORAGE_HOST || "";\n  // The publishable key is intentionally browser-safe; database and Storage access must remain protected by RLS.

  if (!url || !anonKey) {
    return new Response(JSON.stringify({
      configured: false,
      message: "Add SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and SUPABASE_PUBLISHABLE_KEY (or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) to Cloudflare Pages environment variables."
    }), {
      status: 503,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
    });
  }

  return new Response(JSON.stringify({ configured: true, url, anonKey, storageHost }), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}
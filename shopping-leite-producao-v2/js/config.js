export const SUPABASE_URL="COLE_AQUI_SUA_SUPABASE_URL";
export const SUPABASE_ANON_KEY="COLE_AQUI_SUA_CHAVE_ANON";
export const SITE={whatsapp:"5571999414402",brand:"Shopping Leite & Produção"};
export const isConfigured=SUPABASE_URL.startsWith("https://")&&!SUPABASE_URL.includes("COLE_AQUI")&&!SUPABASE_ANON_KEY.includes("COLE_AQUI");

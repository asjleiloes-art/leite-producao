import {SUPABASE_URL,SUPABASE_ANON_KEY,isConfigured} from "./config.js";
import {DEMO_ANIMALS} from "./demo-data.js";
export async function client(){if(!isConfigured)return null;const m=await import("https://esm.sh/@supabase/supabase-js@2");return m.createClient(SUPABASE_URL,SUPABASE_ANON_KEY)}
export function demoData(){let s=localStorage.getItem("slp_v2_animals");if(!s){localStorage.setItem("slp_v2_animals",JSON.stringify(DEMO_ANIMALS));return structuredClone(DEMO_ANIMALS)}try{return JSON.parse(s)}catch{return structuredClone(DEMO_ANIMALS)}}
export function saveDemo(a){localStorage.setItem("slp_v2_animals",JSON.stringify(a))}
export function money(v){let n=Number(v||0);return n?n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}):"Consulte"}
export function esc(s=""){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}

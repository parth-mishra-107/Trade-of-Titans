export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export type Role = 'country'|'trading_center'|'admin';
export type Session = {access_token:string; token_type:string; role:Role; country_id:number|null};

export function getSession(): Session|null {
  try { const v=localStorage.getItem('tot_session'); return v?JSON.parse(v):null; } catch { return null; }
}
export function setSession(s:Session){localStorage.setItem('tot_session',JSON.stringify(s));}
export function clearSession(){localStorage.removeItem('tot_session');}

export async function api<T>(path:string, options:RequestInit={}):Promise<T>{
  const s=getSession();
  const headers:Record<string,string>={'Content-Type':'application/json', ...(options.headers as Record<string,string>||{})};
  if(s?.access_token) headers.Authorization=`Bearer ${s.access_token}`;
  const res=await fetch(`${API_URL}${path}`,{...options,headers});
  if(!res.ok){let msg=`Request failed (${res.status})`;try{const d=await res.json();msg=d.detail||d.message||msg;}catch{};throw new Error(msg)}
  return res.json();
}
export const money=(v:number|string|undefined|null)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Number(v||0));

const API=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
export async function api(path,options={}){const headers={'Content-Type':'application/json',...(options.headers||{})};const res=await fetch(API+path,{...options,headers});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||'Request failed');return data;}

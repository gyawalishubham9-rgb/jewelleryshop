import {products} from './data/products';
export async function api(path,method='GET',body,token){
 const r=await fetch(`/api${path}`,{method,headers:{'Content-Type':'application/json',...(token&&{Authorization:`Bearer ${token}`})},body:body&&JSON.stringify(body)});
 const data=await r.json().catch(()=>({}));
 if(!r.ok) throw new Error(data.message||'Cannot reach the server');
 return data;
}
// Replaces the built-in list with MongoDB data, so existing pages keep working unchanged
export async function loadProducts(){
 const list=await api('/products');
 products.splice(0,products.length,...list.map(p=>({...p,inStock:p.stock>0})));
}

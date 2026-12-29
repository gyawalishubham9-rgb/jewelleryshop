import {useEffect,useState} from 'react';
import {api,loadProducts} from '../api';
import {categories,products,npr} from '../data/products';
const STATUSES=['Pending','Confirmed','Shipped','Delivered','Cancelled'];
const blank={name:'',description:'',category:'bridal',price:'',originalPrice:'',stock:'',images:''};
export default function Admin(){
 const [token,setToken]=useState(()=>sessionStorage.getItem('admin')||''),[orders,setOrders]=useState([]),[form,setForm]=useState(blank),[edit,setEdit]=useState(null),[msg,setMsg]=useState('');
 const logout=()=>{sessionStorage.removeItem('admin');setToken('')};
 const call=(p,m,b)=>api(p,m,b,token);
 const refresh=async()=>{await loadProducts();setOrders(await call('/admin/orders'))};
 const run=async fn=>{setMsg('');try{await fn();await refresh()}catch(e){if(e.message==='Please log in again')logout();setMsg(e.message)}};
 useEffect(()=>{if(token)run(async()=>{})},[token]);
 if(!token) return <form className="max-w-sm mx-auto py-20 px-4 space-y-3" onSubmit={async e=>{e.preventDefault();setMsg('');try{const {token}=await api('/admin/login','POST',{password:e.target.password.value});sessionStorage.setItem('admin',token);setToken(token)}catch(x){setMsg(x.message)}}}>
  <h1 className="text-3xl">Admin login</h1><input name="password" type="password" required aria-label="Password" placeholder="Password" className="field"/><button className="btn w-full">Log in</button><p role="alert" className="text-red-700">{msg}</p></form>;
 const save=e=>{e.preventDefault();run(async()=>{
  const body={...form,price:+form.price,stock:+form.stock,originalPrice:+form.originalPrice||null,images:form.images.split(',').map(s=>s.trim()).filter(Boolean)};
  await call(edit?`/admin/products/${edit}`:'/admin/products',edit?'PUT':'POST',body);setForm(blank);setEdit(null);setMsg('Product saved')})};
 const input=(k,label,type='text',required=true)=><input className="field" type={type} min={type==='number'?0:undefined} required={required} placeholder={label} aria-label={label} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>;
 return <div className="wrap py-10 space-y-8">
  <div className="flex justify-between items-center"><h1 className="text-3xl">Admin dashboard</h1><div className="flex gap-2"><button className="ghost" onClick={()=>run(async()=>{})}>Refresh</button><button className="ghost" onClick={logout}>Log out</button></div></div>
  <p>Total products: <b>{products.length}</b> Total orders: <b className="mr-2">{orders.length}</b></p><p role="status" className="text-deep">{msg}</p>
  <section className="space-y-4"><h2 className="text-2xl">Orders</h2>{!orders.length&&<p>No orders yet.</p>}
   {orders.map(o=><div key={o._id} className="border border-line bg-white p-4 text-sm space-y-1">
    <p><b>{o.orderId}</b>, {new Date(o.orderDate).toLocaleString()}</p>
    <p>{o.customerName}, {o.phone} {o.email}</p>
    <p>{[o.address.street,`Ward ${o.address.ward}`,o.address.municipality,o.address.district,o.address.province].join(', ')}</p>
    {o.notes&&<p>Notes: {o.notes}</p>}
    <ul>{o.items.map(i=><li key={i.productId}>{i.name} × {i.quantity} ({npr(i.price*i.quantity)})</li>)}</ul>
    <p>Total: {npr(o.totalAmount)}, {o.paymentMethod}</p>
    <select aria-label="Order status" className="field !w-48" value={o.status} disabled={o.status==='Cancelled'} onChange={e=>run(()=>call(`/admin/orders/${o._id}`,'PATCH',{status:e.target.value}))}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></div>)}</section>
  <section className="space-y-3"><h2 className="text-2xl">{edit?'Edit product':'Add product'}</h2>
   <form onSubmit={save} className="grid sm:grid-cols-2 gap-3">{input('name','Name')}<select aria-label="Category" className="field" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
    {input('price','Price','number')}{input('originalPrice','Original price (optional)','number',false)}{input('stock','Stock quantity','number')}{input('images','Image paths, comma separated')}{input('description','Description')}
    <div className="flex gap-2"><button className="btn">Save</button>{edit&&<button type="button" className="ghost" onClick={()=>{setEdit(null);setForm(blank)}}>Cancel</button>}</div></form>
   {products.map(p=><div key={p.id} className="flex justify-between gap-3 border-b border-line py-2 text-sm"><span>{p.name}, {npr(p.price)}, stock {p.stock}</span><span className="flex gap-3 shrink-0">
    <button className="underline" onClick={()=>{setEdit(p.id);setForm({...blank,...Object.fromEntries(Object.keys(blank).map(k=>[k,p[k]??''])),images:p.images.join(', ')})}}>Edit</button>
    <button className="underline text-red-700" onClick={e=>{const b=e.currentTarget;if(b.dataset.sure)run(()=>call(`/admin/products/${p.id}`,'DELETE'));else{b.dataset.sure=1;b.textContent='Click to confirm'}}}>Delete</button></span></div>)}</section></div>;
}

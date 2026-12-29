import {useState,useRef} from 'react';import {Link} from 'react-router-dom';
import {api,loadProducts} from '../api';
import {useStore} from '../context/Store';import {products,npr,DELIVERY} from '../data/products';import {Img,Empty} from '../components/ui';
export function Cart(){const{items,subtotal,setQty}=useStore();if(!items.length)return <Empty text="Your cart is empty"/>;
return <div className="wrap py-10 max-w-3xl"><h1 className="text-4xl mb-6">Shopping Cart</h1>{items.map(({id,qty,product:p})=><div key={id} className="flex gap-4 border-b border-line py-4">
<Img src={p.images[0]} alt={p.name} className="w-20 h-24 text-[10px]"/><div className="flex-1"><Link to={`/product/${id}`}>{p.name}</Link><p className="text-sm">{npr(p.price*qty)}</p>
<div className="flex items-center gap-4 mt-2"><button aria-label="Decrease" onClick={()=>setQty(id,qty-1)}>−</button>{qty}<button aria-label="Increase" onClick={()=>setQty(id,qty+1)}>+</button><button className="text-sm underline" onClick={()=>setQty(id,0)}>Remove</button></div></div></div>)}
<div className="text-right py-6"><p>Subtotal: {npr(subtotal)}</p><p className="text-sm">Delivery: {npr(DELIVERY)}</p><p className="text-xl my-3">Total: {npr(subtotal+DELIVERY)}</p>
<Link className="ghost mr-2" to="/shop">Continue shopping</Link><Link className="btn mt-2" to="/checkout">Proceed to checkout</Link></div></div>}
export function Wishlist(){const{wish,toggle,add}=useStore(),list=products.filter(p=>wish.includes(p.id));if(!list.length)return <Empty text="Your wishlist is empty"/>;
return <div className="wrap py-10"><h1 className="text-4xl mb-6">Wishlist</h1><div className="grid4">{list.map(p=><div key={p.id} className="border border-line bg-white p-3"><Link to={`/product/${p.id}`}><Img src={p.images[0]} alt={p.name} className="w-full aspect-square"/><h3 className="mt-2">{p.name}</h3></Link><p className="text-sm mb-2">{npr(p.price)}</p>
<button className="btn w-full !px-2" disabled={!p.inStock} onClick={()=>{add(p.id);toggle(p.id)}}>Move to cart</button><button className="text-sm underline mt-2" onClick={()=>toggle(p.id)}>Remove</button></div>)}</div></div>}
const fields={name:'Full name',phone:'Phone number',email:'Email (optional)',province:'Province',district:'District',municipality:'Municipality',ward:'Ward number',street:'Street / address'};
export function Checkout(){const{items,subtotal,clear}=useStore(),[err,setErr]=useState({}),[done,setDone]=useState(null),[busy,setBusy]=useState(false),[fail,setFail]=useState('');
const lock=useRef(false),requestId=useRef(`${Date.now()}-${Math.random().toString(36).slice(2)}`);
if(done)return <Empty text={`Order placed. Your order ID is ${done.orderId}. Pay ${npr(done.totalAmount)} on delivery.`}/>;
if(!items.length)return <Empty text="Add something to your cart first"/>;
const submit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),x={};
Object.keys(fields).forEach(k=>{if(k!=='email'&&!d[k].trim())x[k]='Required'});
if(d.phone&&!/^(\+977)?9[78]\d{8}$/.test(d.phone.replace(/[\s-]/g,'')))x.phone='Enter a 10-digit mobile number';
if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email))x.email='Enter a valid email';
if(d.ward&&!(+d.ward>0&&Number.isInteger(+d.ward)))x.ward='Enter a ward number';
setErr(x);if(Object.keys(x).length||lock.current)return;
lock.current=true;setBusy(true);setFail('');
try{const order=await api('/orders','POST',{customer:d,items:items.map(({id,qty})=>({id,qty})),requestId:requestId.current});
clear();setDone(order);loadProducts().catch(()=>{})}
catch(er){setFail(er.message);await loadProducts().catch(()=>{})}
lock.current=false;setBusy(false)};
return <form noValidate onSubmit={submit} className="wrap py-10 grid lg:grid-cols-[1fr_360px] gap-8"><div className="grid sm:grid-cols-2 gap-4 content-start"><h1 className="text-4xl sm:col-span-2">Checkout</h1>
{Object.entries(fields).map(([k,l])=><label key={k} className="text-sm">{l}{k==='province'?<select name={k} className="field"><option value="">Select</option>{['Koshi','Madhesh','Bagmati','Gandaki','Lumbini','Karnali','Sudurpashchim'].map(p=><option key={p}>{p}</option>)}</select>:<input name={k} className="field" aria-invalid={!!err[k]}/>}<span className="text-red-700 text-xs">{err[k]}</span></label>)}
<label className="text-sm sm:col-span-2">Order notes<textarea name="notes" className="field"/></label></div>
<aside className="bg-sand p-6 h-fit space-y-3 text-sm"><h2 className="text-2xl">Order summary</h2>{items.map(i=><p key={i.id} className="flex justify-between gap-3"><span>{i.product.name} × {i.qty}</span><span>{npr(i.qty*i.product.price)}</span></p>)}
<p className="border-t border-gold pt-3">Subtotal: {npr(subtotal)}<br/>Delivery: {npr(DELIVERY)}</p><p className="text-lg">Total: {npr(subtotal+DELIVERY)}</p>
<label className="block"><input type="radio" defaultChecked name="pay"/> Cash on Delivery</label><label className="block text-muted"><input type="radio" disabled name="pay"/> Online payment (coming soon)</label><p role="alert" className="text-red-700">{fail}</p><button className="btn w-full" disabled={busy}>{busy?'Placing order…':'Place Order'}</button></aside></form>}

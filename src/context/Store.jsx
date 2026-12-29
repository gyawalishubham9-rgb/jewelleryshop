import {createContext,useContext,useEffect,useState} from 'react';
import {products} from '../data/products';
const Ctx=createContext();export const useStore=()=>useContext(Ctx);
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
export function StoreProvider({children}){
const[cart,setCart]=useState(()=>load('cart')),[wish,setWish]=useState(()=>load('wish')),[toast,setToast]=useState('');
useEffect(()=>{localStorage.setItem('cart',JSON.stringify(cart))},[cart]);
useEffect(()=>{localStorage.setItem('wish',JSON.stringify(wish))},[wish]);
useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2200);return()=>clearTimeout(t)},[toast]);
const max=id=>products.find(p=>p.id===id)?.stock??0;
const add=(id,q=1)=>{setCart(c=>c.some(i=>i.id===id)?c.map(i=>i.id===id?{...i,qty:Math.min(i.qty+q,max(id))}:i):[...c,{id,qty:Math.min(q,max(id))}]);setToast('Added to cart')};
const setQty=(id,q)=>setCart(c=>q<1?c.filter(i=>i.id!==id):c.map(i=>i.id===id?{...i,qty:Math.min(q,max(id))}:i));
const toggle=id=>{setToast(wish.includes(id)?'Removed from wishlist':'Added to wishlist');setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id])};
const items=cart.map(i=>({...i,product:products.find(p=>p.id===i.id)})).filter(i=>i.product);
const subtotal=items.reduce((s,i)=>s+i.qty*i.product.price,0),count=items.reduce((s,i)=>s+i.qty,0);
return <Ctx.Provider value={{items,count,subtotal,wish,add,setQty,toggle,clear:()=>setCart([])}}>{children}
{toast&&<div role="status" className="fixed bottom-4 inset-x-4 sm:left-auto bg-ink text-white px-5 py-3 text-sm z-50">{toast}</div>}</Ctx.Provider>}

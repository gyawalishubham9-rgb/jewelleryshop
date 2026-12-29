import {useState} from 'react';import {useParams,Link} from 'react-router-dom';
import {products,categories,npr} from '../data/products';import {useStore} from '../context/Store';import {Img,Grid,Empty} from '../components/ui';
function View({p}){const{add,toggle,wish}=useStore(),[i,setI]=useState(0),[q,setQ]=useState(1),cat=categories.find(c=>c.slug===p.category);
return <div className="wrap py-10"><p className="text-sm text-muted mb-6"><Link to="/shop">Shop</Link> / <Link to={`/category/${cat.slug}`}>{cat.name}</Link></p>
<div className="grid md:grid-cols-2 gap-10"><div><Img src={p.images[i]} alt={`${p.name}, view ${i+1}`} className="w-full aspect-square"/>
<div className="grid grid-cols-3 gap-2 mt-2">{p.images.map((s,n)=><button key={s} onClick={()=>setI(n)} aria-pressed={i===n} className={`border-2 ${i===n?'border-deep':'border-transparent'}`}><Img src={s} alt={`View ${n+1}`} className="w-full aspect-square text-xs"/></button>)}</div></div>
<div><h1 className="text-4xl mb-3">{p.name}</h1><p className="text-xl">{npr(p.price)} {p.originalPrice&&<s className="text-muted text-base">{npr(p.originalPrice)}</s>}</p>
<p className="my-4 text-muted">{p.description}</p><p className="text-sm">Category: {cat.name}<br/>Availability: {p.inStock?'In stock':'Sold out'} </p>
<div className="flex items-center gap-3 my-6"><button className="ghost" aria-label="Decrease" onClick={()=>setQ(Math.max(1,q-1))}>−</button><span>{q}</span><button className="ghost" aria-label="Increase" onClick={()=>setQ(Math.min(q+1,p.stock||1))}>+</button></div>
<div className="flex flex-wrap gap-3"><button className="btn" disabled={!p.inStock} onClick={()=>add(p.id,q)}>Add to Cart</button><button className="ghost" onClick={()=>toggle(p.id)}>{wish.includes(p.id)?'Remove from Wishlist':'Add to Wishlist'}</button></div></div></div>
<h2 className="h2 mt-16">Related pieces</h2><Grid list={products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,4)}/></div>}
export default function Product(){const{id}=useParams(),p=products.find(x=>x.id===+id);return p?<View key={id} p={p}/>:<Empty text="Product not found"/>}

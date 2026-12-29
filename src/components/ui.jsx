import {useState} from 'react';import {Link} from 'react-router-dom';import {Heart} from 'lucide-react';
import {useStore} from '../context/Store';import {npr} from '../data/products';
export function Img({src,alt,className=''}){const[bad,setBad]=useState(null);
return bad===src?<div role="img" aria-label={alt} className={`bg-sand flex items-center justify-center text-center p-4 font-serif text-deep ${className}`}>{alt}</div>
:<img src={src} alt={alt} loading="lazy" onError={()=>setBad(src)} className={`object-cover ${className}`}/>}
export function Card({p}){const{add,toggle,wish}=useStore();return <article className="group relative border border-line bg-white flex flex-col">
<Link to={`/product/${p.id}`} className="overflow-hidden"><Img src={p.images[0]} alt={p.name} className="w-full aspect-[4/5] transition duration-500 group-hover:scale-105"/></Link>
<button aria-label="Toggle wishlist" onClick={()=>toggle(p.id)} className="absolute right-2 top-2 bg-white p-2"><Heart size={18} fill={wish.includes(p.id)?'#A78348':'none'}/></button>
<div className="p-3 flex-1 flex flex-col gap-2"><h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
<p className="text-sm">{npr(p.price)} {p.originalPrice&&<s className="text-muted">{npr(p.originalPrice)}</s>}</p>
<button className="ghost !px-2 mt-auto" disabled={!p.inStock} onClick={()=>add(p.id)}>{p.inStock?'Add to Cart':'Sold out'}</button></div></article>}
export const Grid=({list})=><div className="grid4">{list.map(p=><Card key={p.id} p={p}/>)}</div>;
export const Empty=({text})=><div className="wrap py-24 text-center"><h2 className="text-2xl mb-6">{text}</h2><Link className="btn" to="/shop">Continue shopping</Link></div>;

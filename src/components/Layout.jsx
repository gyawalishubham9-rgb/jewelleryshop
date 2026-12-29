import {useEffect,useState} from 'react';import {Link,NavLink,useLocation} from 'react-router-dom';
import {Search,Heart,ShoppingBag,Menu,X} from 'lucide-react';import {useStore} from '../context/Store';import {categories} from '../data/products';
export const FB='https://www.facebook.com/aadipanchadhatu/',TT='https://www.tiktok.com/@payrididi1';
const nav=[['/','Home'],['/shop','Shop'],['/category/bridal','Bridal Collection'],['/category/tilhari','Tilhari & Pote'],['/category/necklaces','Necklaces'],['/category/earrings','Earrings'],['/contact','Contact']];
const Badge=({n})=>n>0&&<span className="absolute -top-2 -right-2 bg-deep text-white text-[10px] rounded-full min-w-4 px-1">{n}</span>;
export default function Layout({children}){const[open,setOpen]=useState(false),{count,wish}=useStore(),{pathname}=useLocation();
useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[pathname]);
return <><p className="bg-ink text-sand text-xs text-center p-2">Discover Timeless Traditional Jewellery | Nationwide Delivery Across Nepal</p>
<header className="sticky top-0 z-40 bg-ivory border-b border-line"><div className="wrap py-4 flex items-center justify-between gap-3">
<button className="xl:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<Link to="/" className="font-serif tracking-wide text-base sm:text-xl whitespace-nowrap">AADI PANCHADHATU</Link>
<nav className={`${open?'flex':'hidden'} xl:flex absolute xl:static top-full inset-x-0 bg-ivory flex-col xl:flex-row gap-4 xl:gap-5 p-4 xl:p-0 text-sm border-b xl:border-0 border-line`}>
{nav.map(([to,l])=><NavLink key={to} to={to} end className={({isActive})=>isActive?'text-deep':'hover:text-deep'}>{l}</NavLink>)}
<details key={pathname} className="relative"><summary className="cursor-pointer">All categories</summary><div className="xl:absolute right-0 xl:w-64 bg-white border border-line p-3 mt-2">
{categories.map(c=><Link key={c.slug} className="block py-2 hover:text-deep" to={`/category/${c.slug}`}>{c.name}</Link>)}</div></details></nav>
<div className="flex gap-4"><Link to="/shop?focus=1" aria-label="Search"><Search size={20}/></Link>
<Link to="/wishlist" aria-label="Wishlist" className="relative"><Heart size={20}/><Badge n={wish.length}/></Link>
<Link to="/cart" aria-label="Cart" className="relative"><ShoppingBag size={20}/><Badge n={count}/></Link></div></div></header>
<main>{children}</main>
<footer className="bg-ink text-sand mt-16"><div className="wrap py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
<div><h3 className="text-xl mb-3">Aadi Panchadhatu</h3><p>Traditional Nepali and Panchadhatu jewellery.</p></div>
<div><h3 className="mb-3">Quick links</h3>{[['/shop','Shop'],['/about','About Us'],['/contact','Contact'],['/policy/privacy','Privacy Policy'],['/policy/returns','Return Policy'],['/policy/shipping','Shipping Policy']].map(([t,l])=><Link className="block py-1" key={t} to={t}>{l}</Link>)}</div>
<div><h3 className="mb-3">Categories</h3>{categories.map(c=><Link className="block py-1" key={c.slug} to={`/category/${c.slug}`}>{c.name}</Link>)}</div>
<div><h3 className="mb-3">Visit us</h3><p>Saraswati Nagar, Chabahil/Kapan, Kathmandu</p><p className="my-2">Hitec Vision Building, Gongabu, Kathmandu</p><p>Phone: [add number]<br/>Email: [add email]</p>
<p className="mt-3 flex gap-4"><a href={FB} target="_blank" rel="noreferrer">Facebook</a><a href={TT} target="_blank" rel="noreferrer">TikTok</a></p></div></div>
<p className="text-center text-xs pb-6">© {new Date().getFullYear()} Aadi Panchadhatu. Demo prototype.</p></footer></>}

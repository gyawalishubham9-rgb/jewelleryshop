import {useParams,useSearchParams,useNavigate,Link} from 'react-router-dom';
import {categories,products,npr} from '../data/products';import {Grid} from '../components/ui';
const sorts={popular:(a,b)=>b.popularity-a.popularity,new:(a,b)=>b.id-a.id,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price};
export default function Shop(){const{slug}=useParams(),go=useNavigate(),[sp,setSp]=useSearchParams();
const q=sp.get('q')||'',top=Math.max(13000,...products.map(p=>p.price)),max=+sp.get('max')||top,sort=sp.get('sort')||'popular';
const set=(k,v)=>{const n=new URLSearchParams(sp);n.set(k,v);setSp(n,{replace:true})};
const cat=categories.find(c=>c.slug===slug);
const list=products.filter(p=>(!slug||p.category===slug)&&p.price<=max&&p.name.toLowerCase().includes(q.toLowerCase())).sort(sorts[sort]||sorts.popular);
return <div className="wrap py-10"><p className="text-sm text-muted"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link>{cat&&` / ${cat.name}`}</p>
<h1 className="text-4xl my-4">{cat?.name||'Shop all jewellery'}</h1>
<div className="grid lg:grid-cols-[230px_1fr] gap-8"><aside className="space-y-4 text-sm">
<input autoFocus={sp.has('focus')} className="field" aria-label="Search" placeholder="Search jewellery" value={q} onChange={e=>set('q',e.target.value)}/>
<select aria-label="Category" className="field" value={slug||''} onChange={e=>go(`${e.target.value?`/category/${e.target.value}`:'/shop'}?${sp}`)}><option value="">All categories</option>{categories.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
<label className="block">Up to {npr(max)}<input type="range" min="800" max={top} step="100" value={max} onChange={e=>set('max',e.target.value)} className="w-full accent-[#A78348]"/></label>
<select aria-label="Sort" className="field" value={sort} onChange={e=>set('sort',e.target.value)}><option value="popular">Popularity</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></aside>
<div>{list.length?<div className="[&>.grid4]:lg:grid-cols-3"><Grid list={list}/></div>:<p>No matches. Try another search or raise the price limit.</p>}</div></div></div>}

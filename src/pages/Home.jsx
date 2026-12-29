import {useState} from 'react';import {Link} from 'react-router-dom';
import {categories,products} from '../data/products';import {Grid,Img} from '../components/ui';import {FB,TT} from '../components/Layout';
const S=({title,children,alt})=><section className={alt?'bg-sand py-16':'py-16'}><div className="wrap"><h2 className="h2">{title}</h2>{children}</div></section>;
export default function Home(){const[sent,setSent]=useState(false);return <>
<section className="bg-sand grid md:grid-cols-2 min-h-[75vh]"><div className="self-center p-8 lg:p-20"><h1 className="text-5xl lg:text-7xl leading-tight mb-6">Tradition That Shines Forever</h1>
<p className="text-muted mb-8 max-w-md">Discover timeless jewellery inspired by Nepal's rich heritage and crafted to celebrate your special moments.</p>
<div className="flex flex-wrap gap-3"><Link className="btn" to="/shop">Explore Collection</Link><Link className="ghost" to="/about">Discover More</Link></div></div>
<Img src="/images/hero.jpg" alt="Bridal jewellery photograph" className="w-full h-full min-h-[26rem]"/></section>
<S title="Shop by Category"><div className="grid grid-cols-2 lg:grid-cols-3 gap-4">{categories.map(c=><Link key={c.slug} to={`/category/${c.slug}`} className="group">
<Img src={c.image} alt={c.name} className="w-full aspect-square group-hover:opacity-90"/><h3 className="mt-3 text-lg">{c.name}</h3><p className="text-sm text-muted">{c.text}</p><span className="text-sm text-deep underline">Explore</span></Link>)}</div></S>
<S title="Discover Our Collections"><Grid list={products.filter(p=>p.featured)}/></S>
<S alt title="Celebrating Tradition, Embracing Elegance"><div className="grid md:grid-cols-2 gap-8 items-center"><Img src="/images/story.jpg" alt="Jewellery lifestyle photograph" className="w-full aspect-[4/3]"/>
<div><p className="text-muted mb-6">From pote and tilhari to bridal sets, Nepali jewellery marks life's celebrations. Explore our Panchadhatu and gold-plated traditional collections.</p><Link className="btn" to="/about">Discover Our Story</Link></div></div></S>
<S title="Best Sellers (demo)"><Grid list={products.filter(p=>p.bestseller).slice(0,8)}/></S>
<S title="Why Choose Us?"><div className="grid4 text-center">{['Traditional Jewellery Collections','Nationwide Delivery','Carefully Selected Designs','Customer Support'].map(t=><h3 key={t} className="border-t border-gold pt-4">{t}</h3>)}</div></S>
<section className="bg-ink text-white text-center py-20 px-4"><h2 className="text-3xl sm:text-5xl max-w-3xl mx-auto mb-8">Celebrate Every Occasion with Timeless Elegance</h2><Link className="btn !bg-gold !text-ink" to="/shop">Shop Now</Link></section>
<S title="Sample testimonials"><div className="grid md:grid-cols-3 gap-4">{['The pote colour matched my outfit.','Ordering for the wedding felt simple.','A lovely gift idea for my sister.'].map(q=><blockquote key={q} className="border border-line p-6 font-serif">“{q}”<p className="font-sans text-xs text-muted mt-3">Demo text, not a real customer review</p></blockquote>)}</div></S>
<S title="Follow Our Jewellery Journey"><div className="grid4">{[1,2,3,4].map(n=><Img key={n} src={`/images/social-${n}.jpg`} alt={`Sample post ${n}`} className="w-full aspect-square"/>)}</div>
<p className="flex justify-center gap-4 mt-6"><a className="ghost" href={FB} target="_blank" rel="noreferrer">Facebook</a><a className="ghost" href={TT} target="_blank" rel="noreferrer">TikTok</a></p></S>
<S alt title="Join our newsletter">{sent?<p role="status" className="text-center">Thank you. This is a demo, so no email was sent or saved.</p>:
<form onSubmit={e=>{e.preventDefault();setSent(true)}} className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto"><input required type="email" aria-label="Email" placeholder="Your email" className="field"/><button className="btn">Subscribe</button></form>}</S></>}

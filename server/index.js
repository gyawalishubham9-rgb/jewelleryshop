import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import crypto from 'crypto';
import {Product,Order,STATUSES} from './models.js';
import {DELIVERY} from '../src/data/products.js';

const {MONGO_URI,ADMIN_PASSWORD,PORT=5000}=process.env;
if(!MONGO_URI||!ADMIN_PASSWORD) throw new Error('Set MONGO_URI and ADMIN_PASSWORD in server/.env');
const app=express();
app.use(cors({origin:/^http:\/\/(localhost|127\.0\.0\.1):\d+$/}),express.json());
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
const route=fn=>(req,res,next)=>fn(req,res).catch(next);

// Admin login: signed token, valid for 2 hours
const secret=crypto.randomBytes(32);
const sign=t=>crypto.createHmac('sha256',secret).update(t).digest('hex');
const same=(a,b)=>crypto.timingSafeEqual(Buffer.from(sign(a)),Buffer.from(sign(b)));
const admin=(req,res,next)=>{
 const [exp,sig]=(req.headers.authorization||'').replace('Bearer ','').split('.');
 if(sig&&Date.now()<+exp&&same(sig,sign(exp))) return next();
 res.status(401).json({message:'Please log in again'});
};
app.post('/api/admin/login',(req,res)=>{
 if(!same(String(req.body.password),ADMIN_PASSWORD)) return res.status(401).json({message:'Wrong password'});
 const exp=String(Date.now()+2*3600e3); res.json({token:`${exp}.${sign(exp)}`});
});

app.get('/api/products',route(async(req,res)=>res.json(await Product.find().sort('id').lean())));

app.post('/api/orders',route(async(req,res)=>{
 const {customer={},items,requestId}=req.body;
 const c=Object.fromEntries(['name','phone','email','province','district','municipality','ward','street','notes'].map(k=>[k,String(customer[k]||'').trim()]));
 if(['name','phone','province','district','municipality','ward','street'].some(k=>!c[k])) throw fail('Please fill in all required fields');
 const phone=c.phone.replace(/[\s-]/g,'');
 if(!/^(\+977)?9[78]\d{8}$/.test(phone)) throw fail('Invalid phone number');
 if(c.email&&!/^\S+@\S+\.\S+$/.test(c.email)) throw fail('Invalid email');
 if(!/^[1-9]\d?$/.test(c.ward)) throw fail('Invalid ward number');
 if(typeof requestId!=='string'||!requestId) throw fail('Missing request ID');
 if(!Array.isArray(items)||!items.length||items.some(i=>!Number.isInteger(i?.id)||!Number.isInteger(i?.qty)||i.qty<1)) throw fail('Invalid cart');
 const done=()=>Order.findOne({requestId}).lean();
 let order=await done();
 if(!order) try{
  // Transaction: stock changes and the order are saved together, or not at all
  await mongoose.connection.transaction(async session=>{
   const lines=[];
   for(const {id,qty} of items){
    const p=await Product.findOneAndUpdate({id,stock:{$gte:qty}},{$inc:{stock:-qty}},{session,new:true});
    if(!p) throw fail(`Not enough stock for ${(await Product.findOne({id}))?.name||'a removed product'}`,409);
    lines.push({productId:id,name:p.name,price:p.price,quantity:qty});
   }
   const {name,email,notes,province,district,municipality,ward,street}=c;
   [order]=await Order.create([{orderId:`AP-${Date.now().toString(36)}-${crypto.randomBytes(2).toString('hex')}`.toUpperCase(),requestId,
    customerName:name,phone,email,notes,address:{province,district,municipality,ward,street},items:lines,deliveryCharge:DELIVERY,
    totalAmount:lines.reduce((s,l)=>s+l.price*l.quantity,DELIVERY)}],{session});
  });
 }catch(e){ order=await done(); if(!order) throw e; }
 res.status(201).json({orderId:order.orderId,totalAmount:order.totalAmount});
}));

app.get('/api/admin/orders',admin,route(async(req,res)=>res.json(await Order.find().sort('-orderDate').lean())));
app.patch('/api/admin/orders/:id',admin,route(async(req,res)=>{
 const {status}=req.body;
 if(!STATUSES.includes(status)) throw fail('Invalid status');
 await mongoose.connection.transaction(async session=>{
  const o=await Order.findById(req.params.id).session(session);
  if(!o) throw fail('Order not found',404);
  if(o.status==='Cancelled') throw fail('A cancelled order cannot be changed');
  if(status==='Cancelled') for(const i of o.items) await Product.updateOne({id:i.productId},{$inc:{stock:i.quantity}},{session});
  o.status=status; await o.save({session});
 });
 res.json({ok:true});
}));
const pick=b=>Object.fromEntries(['name','description','category','price','originalPrice','stock','images'].filter(k=>k in b).map(k=>[k,b[k]]));
app.post('/api/admin/products',admin,route(async(req,res)=>{
 const last=await Product.findOne().sort('-id');
 res.status(201).json(await Product.create({...pick(req.body),id:(last?.id||0)+1}));
}));
app.put('/api/admin/products/:id',admin,route(async(req,res)=>{
 const p=await Product.findOneAndUpdate({id:+req.params.id},pick(req.body),{new:true,runValidators:true});
 if(!p) throw fail('Product not found',404);
 res.json(p);
}));
app.delete('/api/admin/products/:id',admin,route(async(req,res)=>{await Product.deleteOne({id:+req.params.id});res.json({ok:true})}));

app.use((err,req,res,next)=>{
 const status=err.status||(['ValidationError','CastError'].includes(err.name)?400:500);
 if(status===500) console.error(err);
 res.status(status).json({message:status===500?'Server error, please try again':err.message});
});

try{
 await mongoose.connect(MONGO_URI);
 await Promise.all([Product.init(),Order.init()]);
 console.log(`MongoDB connected: ${mongoose.connection.name}`);
 app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`));
}catch(e){console.error('MongoDB connection failed:',e.message);process.exit(1)}

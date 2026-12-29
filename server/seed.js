import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import 'dotenv/config';
import mongoose from 'mongoose';
import {Product} from './models.js';
import {products} from '../src/data/products.js';
await mongoose.connect(process.env.MONGO_URI);
// Adds missing products only, so admin edits and stock are kept
const r=await Product.bulkWrite(products.map(({inStock,...p})=>({updateOne:{filter:{id:p.id},update:{$setOnInsert:{...p,stock:inStock?10:0}},upsert:true}})));
console.log(`Seed done: ${r.upsertedCount} products added`);
await mongoose.disconnect();

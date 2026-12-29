import mongoose from 'mongoose';
const {Schema,model}=mongoose;
export const Product=model('Product',new Schema({
 id:{type:Number,unique:true,required:true}, name:{type:String,required:true,trim:true}, description:String,
 category:{type:String,required:true,enum:['bridal','tilhari','necklaces','bangles','earrings','ceremonial']},
 price:{type:Number,required:true,min:1}, originalPrice:Number, images:[String],
 stock:{type:Number,required:true,min:0,validate:Number.isInteger},
 popularity:{type:Number,default:0}, featured:Boolean, bestseller:Boolean}));
export const STATUSES=['Pending','Confirmed','Shipped','Delivered','Cancelled'];
export const Order=model('Order',new Schema({
 orderId:{type:String,unique:true}, requestId:{type:String,unique:true},
 customerName:String, phone:String, email:String,
 address:{province:String,district:String,municipality:String,ward:String,street:String}, notes:String,
 items:[{_id:false,productId:Number,name:String,price:Number,quantity:Number}],
 deliveryCharge:Number, totalAmount:Number, paymentMethod:{type:String,default:'Cash on Delivery'},
 status:{type:String,enum:STATUSES,default:'Pending'}},{timestamps:{createdAt:'orderDate'}}));

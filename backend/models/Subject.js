import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},code:{type:String,required:true,unique:true,uppercase:true,trim:true},credits:{type:Number,required:true,min:1},semester:{type:Number,required:true,min:1,max:8}},{timestamps:true});
schema.index({semester:1});
export default mongoose.model('Subject',schema);

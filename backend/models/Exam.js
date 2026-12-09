import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},semester:{type:Number,required:true,min:1,max:8},academicYear:{type:String,default:'2026-27'},maxMarks:{type:Number,default:100,min:1},examDate:{type:Date}},{timestamps:true});
export default mongoose.model('Exam',schema);

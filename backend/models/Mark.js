import mongoose from 'mongoose';
const schema=new mongoose.Schema({studentId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},examId:{type:mongoose.Schema.Types.ObjectId,ref:'Exam',required:true},subjectId:{type:mongoose.Schema.Types.ObjectId,ref:'Subject',required:true},marksObtained:{type:Number,required:true,min:0},total:{type:Number,required:true},percentage:{type:Number,required:true},grade:{type:String,required:true},gradePoint:{type:Number,required:true}},{timestamps:true});
schema.index({studentId:1,examId:1,subjectId:1},{unique:true});
export default mongoose.model('Mark',schema);

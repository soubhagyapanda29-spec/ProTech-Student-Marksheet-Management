import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true,select:false}, role:{type:String,enum:['student','teacher'],required:true},
  rollNo:{type:String,trim:true}, department:{type:String,default:'Computer Science & Engineering'}
},{timestamps:true});
userSchema.index({email:1},{unique:true});
export default mongoose.model('User',userSchema);

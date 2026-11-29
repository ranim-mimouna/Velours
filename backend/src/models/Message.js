import mongoose from 'mongoose';
const schema=new mongoose.Schema({order:{type:mongoose.Schema.Types.ObjectId,ref:'Order',required:true},sender:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},text:{type:String,required:true,maxlength:2000},readAt:Date},{timestamps:true}); schema.index({order:1,createdAt:1}); export default mongoose.model('Message',schema);

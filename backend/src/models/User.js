import mongoose from 'mongoose';
const sellerSchema=new mongoose.Schema({
  type:{type:String,enum:['boutique','couturier','mixte']},businessName:String,bio:String,city:String,address:String,
  categories:[String],portfolio:[String],deliveryMode:{type:String,enum:['national','zones','local','aucune'],default:'national'},deliveryZones:[String],remoteOrders:{type:Boolean,default:true},fittingRequired:{type:Boolean,default:false},verified:{type:Boolean,default:false},foundingSeller:{type:Boolean,default:false},trialEndsAt:Date,subscriptionStatus:{type:String,enum:['essai','actif','expire'],default:'essai'},replyTime:String
},{_id:false});
const measurementsSchema=new mongoose.Schema({height:Number,usualSize:String,bust:Number,waist:Number,hips:Number,shoulders:Number,armLength:Number,inSeam:Number},{_id:false});
const schema=new mongoose.Schema({firstName:{type:String,required:true},lastName:String,email:{type:String,required:true,unique:true,lowercase:true,trim:true},phone:String,password:{type:String,required:true},role:{type:String,enum:['client','seller','admin'],default:'client'},phoneVerified:{type:Boolean,default:true},active:{type:Boolean,default:true},avatar:String,city:String,measurements:measurementsSchema,seller:sellerSchema},{timestamps:true});
export default mongoose.model('User',schema);

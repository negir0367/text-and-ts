import mongoose,{Schema,Document}from 'mongoose';

interface Message extends Document{

  content:string;
  createdAt:Date
} 

const MessageSchema: Schema<Message> = new Schema({
content:{type:String,required:true},
createdAt:{type:Date,required:true} 
})

interface User extends Document{
  username: string;
  email: string;
  password: string;
  verifyCode:string;
 verifycodeexpiry:Date;
 isAcceptingMessage: boolean;
 message:Message[]
}
const UserSchema:Schema<User>=new Schema({
  username:{type:String,required:true},
  email:{type:String,required:true,unique:true,match:[,'please use a valid email address']},
  password:{type:String,required:true},
  verifyCode:{type:String,required:true},
  verifycodeexpiry:{type:Date,required:true},
   isAcceptingMessage:{type:Boolean,required:true},
   message:[MessageSchema]
})
const UserModel = (mongoose.models.User as mongoose.Model<User>)|| mongoose.model<User>("User",UserSchema)
export default UserModel
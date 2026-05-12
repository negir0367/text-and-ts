import dbConnect from "../../../lib/dbconnect";
import nextauth from 'next-auth';
import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import bcrypt from "bcryptjs"
import UserModel from "../../../models/user.model";
import { error } from "node:console";



const authoption:NextAuthOptions={
  providers:[
CredentialsProvider({
  id:"credentials",
  name:"Credentials",
   credentials: {
      email: { label: "Email", type: "text"},
      password: { label: "Password", type: "password" }
    },
 async authorize(credentials:any):Promise<any>{
  await dbConnect()
  try{
    if(!credentials?.identifier || !credentials?.password){
      throw new Error('Missing credentials')
    }

    const user = await UserModel.findOne({
      $or:[
        {email:credentials.identifier},
        {name:credentials.identifier}
      ]
    })
    
    if(!user){
      throw new Error('No user found with this email or username')
    }

    const isPasswordValid = await bcrypt.compare(credentials.password, user.password)
    if(!isPasswordValid){
      throw new Error('Invalid password')
    }

    return user
  }
  catch(err:any){
    throw new Error(err.message || 'Authentication failed')
  }
 }
})
  ],
   
  callbacks: {
    async jwt({ token, user }) {
      if(user){
        token._id = user._id?.toString()
        token.isVerified = user.isVerified
        token.username= user.username
        token.isacceptingmessage=user.isacceptingmessage
      }
      return token
    },
    async session({ session, token }) {
      if(token) {
        session.user._id = token._id
        session.user.isVerified = token.isVerified
        session.user.isacceptingmessage = token.isacceptingmessage
        session.user.username = token.username
      }
      return session
    }
  },
  pages:{
    signIn:'/sign-in'
  },
  session:{
    strategy:"jwt"
  },
  secret:process.env.NEXTAUTH_SECRET
}
export default authoption
import mongoose from 'mongoose';

declare const process: {
  env: {
    MONGO_URI?: string
  }
}

type ConnectionObject = {
  isConnected?: number
}
const connection : ConnectionObject = {}

async function dbConnect():Promise<void> {
  if(connection.isConnected) {
    console.log("already connected to database")
    return
  }
  try{
  const db = await mongoose.connect(process.env.MONGO_URI || '',{})
  }
  catch(error){
  console.log(error,"not connecting to db");
  process.exit(1)
  }
}
export default dbConnect;
import dbConnect from "../../lib/dbconnect";
import UserModel from "../../models/user.model";
import bcrypt from "bcrypt";

import sendverification from "../../helper/sendemailverificatioemail";

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { email, password, username } = await request.json();

    // Check verified username
    const existingverificationusername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingverificationusername) {
      return Response.json(
        {
          success: false,
          message: "Username is already taken",
        },
        { status: 400 }
      );
    }

    // Check email
    const existinguserbyemail = await UserModel.findOne({
      email,
    });

    if (existinguserbyemail) {
      return Response.json(
        {
          success: false,
          message: "User already exists with this email",
        },
        { status: 400 }
      );
    }

    // Hash password
    const hashedpassword = await bcrypt.hash(password, 10);

    // Generate verify code
    const verifyCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // Expiry time
    const verifycodeexpiry = new Date();
    verifycodeexpiry.setHours(
      verifycodeexpiry.getHours() + 1
    );

    // Create user
    const newuser = new UserModel({
      username,
      email,
      password: hashedpassword,
      verifyCode,
      verifycodeexpiry,
      isVerified: false,
      isAcceptingMessage: true,
      messages: [],
    });

    // Save user
    await newuser.save();

    // Send verification email
    await sendverification(email, username, verifyCode);

    return Response.json(
      {
        success: true,
        message: "User registered successfully",
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.log(error, "error registering");

    return Response.json(
      {
        success: false,
        message: "Error registering user",
      },
      {
        status: 500,
      }
    );
  }
}
export default 
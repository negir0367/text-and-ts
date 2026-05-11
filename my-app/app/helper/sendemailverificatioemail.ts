import { resend } from './lib/resend.ts';
import Verificationemail from '../../../emails/verificationemail.ts';
import { Apiresponse } from '../type/Apiresponse.ts';

const sendverification = async (
  email: string,
  username: string,
  verifycode: string,
): Promise<Apiresponse> => {

  try {

    // Email sending logic
    await resend.emails.send({
      from: 'onboarding@example.com',
      to: email,
      subject: 'Verify your account',
      react: Verificationemail({
        username,
        verifycode
      }),
    });

    return {
      success: true,
      message: "Verification email sent successfully"
    };

  } catch (error) {

    console.log(error);

    return {
      success: false,
      message: "Verification email failed"
    };
  }
}

export default sendverification;
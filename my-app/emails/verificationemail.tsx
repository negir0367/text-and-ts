import { Html, Head, Font, Preview, Heading, Row, Section, Text, Button } from '@react-email/components';
  

interface Verificationemailprops {
username:string;
otp:string;
}



export default function Verificationemail({ username, otp }: Verificationemailprops) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Verification Code</title>
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Verdana"
          webFont={{
            url: 'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxK.woff2',
            format: 'woff2',
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Verify your email address</Preview>
      <Section>
        <Heading as={2}>Hello {username},</Heading>
        <Text>
          Thank you for signing up. Please use the following verification code to complete your registration:
        </Text>
        <Row>
          <Text style={{ fontSize: '24px', fontWeight: 'bold' }}>{otp}</Text>
        </Row>
        <Text>
          If you did not request this, please ignore this email.
        </Text>
        <Button
          href={`http://localhost:3000/verify?token=${otp}`}
          style={{
            backgroundColor: '#000',
            color: '#fff',
            padding: '12px 20px',
            textDecoration: 'none',
            borderRadius: '5px',
          }}
        >
          Verify Email
        </Button>
      </Section>
    </Html>
  );
}
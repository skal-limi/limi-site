import { Html, Head, Body, Container, Section, Text, Heading } from '@react-email/components';

export const EmailTemplate = ({ name, email, message }) => (
  <Html>
    <Head />
    <Body style={main}>
      <Container style={container}>
        <Section style={section}>
          <Heading as="h2" style={heading}>New Contact Form Submission</Heading>
          <Text style={text}><strong>Name:</strong> {name}</Text>
          <Text style={text}><strong>Email:</strong> {email}</Text>
          <Text style={text}><strong>Message:</strong></Text>
          <Text style={messageStyle}>{message}</Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

const main = {
  backgroundColor: '#ffffff',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
  maxWidth: '600px',
};

const section = {
  padding: '24px',
  border: '1px solid #eaeaea',
  borderRadius: '8px',
};

const heading = {
  fontSize: '24px',
  color: '#333',
  marginBottom: '20px',
};

const text = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#333',
  margin: '10px 0',
};

const messageStyle = {
  backgroundColor: '#f8f9fa',
  padding: '15px',
  borderRadius: '4px',
  marginTop: '10px',
  borderLeft: '4px solid #93CFA2',
  fontStyle: 'italic',
};

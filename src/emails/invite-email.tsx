import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
  Heading,
} from '@react-email/components';
import * as React from 'react';

interface InviteEmailProps {
  projectName?: string;
  invitedBy?: string;
  inviteLink?: string;
}

export const InviteEmail = ({
  projectName = 'Our Project',
  invitedBy = 'A team member',
  inviteLink = 'https://skillmapper.ai/invite',
}: InviteEmailProps) => {
  const previewText = `You have been drafted to the ${projectName} squad.`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
           <Heading style={h1}>Incoming Transmission</Heading>
          <Text style={paragraph}>
            You have been drafted to join the <strong>{projectName}</strong> squad.
          </Text>
          <Text style={paragraph}>
            Your mission, should you choose to accept it, comes from team leader <strong>{invitedBy}</strong>.
          </Text>
          <Section style={btnContainer}>
            <Button style={button} href={inviteLink}>
              Accept Mission
            </Button>
          </Section>
          <Text style={paragraph}>
            This message will self-destruct in 7 days. If the mission button is compromised, use this secure channel:
            <br />
            <a href={inviteLink} style={link}>{inviteLink}</a>
          </Text>
          <Hr style={hr} />
          <Text style={footer}>
            This invitation was intended for you. If you were not expecting this invitation, you can ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

export default InviteEmail;

const main = {
  backgroundColor: '#0f111a',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
  color: '#e2e8f0'
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
  width: '580px',
  border: '1px solid #334155',
  borderRadius: '8px',
  marginTop: '40px',
};

const h1 = {
  color: '#a89cf6',
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: '24px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '30px 0',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#cbd5e1',
  padding: '0 20px',
};

const btnContainer = {
  textAlign: 'center' as const,
  padding: '12px 20px',
};

const button = {
  backgroundColor: '#7D55C7',
  borderRadius: '6px',
  color: '#fff',
  fontSize: '16px',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  padding: '12px 24px',
  fontWeight: 'bold',
};

const hr = {
  borderColor: '#334155',
  margin: '20px 0',
};

const footer = {
  color: '#64748b',
  fontSize: '12px',
  padding: '0 20px',
};

const link = {
    color: '#a89cf6',
    wordBreak: 'break-all' as const,
}

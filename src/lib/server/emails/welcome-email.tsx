import type { CSSProperties } from "react";

import { Button, Column, Row, Section, Text } from "@react-email/components";

import { colors, EmailLayout } from "./layout";

type WelcomeEmailProps = {
  name: string;
  /** Where the button points: the platform's address. */
  appUrl: string;
};

const heading: CSSProperties = {
  margin: "0 0 12px",
  fontSize: "24px",
  lineHeight: "30px",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  color: colors.ink,
};

const paragraph: CSSProperties = {
  margin: "0 0 24px",
  fontSize: "15px",
  lineHeight: "24px",
  color: colors.muted,
};

const sectionLabel: CSSProperties = {
  margin: "0 0 14px",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: colors.brand,
};

const stepNumber: CSSProperties = {
  width: "28px",
  height: "28px",
  margin: 0,
  borderRadius: "14px",
  backgroundColor: colors.brandSoft,
  border: `1px solid ${colors.brandBorder}`,
  color: colors.brand,
  fontSize: "13px",
  lineHeight: "28px",
  fontWeight: 700,
  textAlign: "center",
};

const stepTitle: CSSProperties = {
  margin: "0 0 2px",
  fontSize: "15px",
  lineHeight: "22px",
  fontWeight: 600,
  color: colors.ink,
};

const stepBody: CSSProperties = {
  margin: 0,
  fontSize: "14px",
  lineHeight: "21px",
  color: colors.muted,
};

const button: CSSProperties = {
  display: "inline-block",
  backgroundColor: colors.brand,
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: 600,
  lineHeight: "20px",
  textDecoration: "none",
  padding: "13px 26px",
  borderRadius: "10px",
};

const small: CSSProperties = {
  margin: "28px 0 0",
  fontSize: "13px",
  lineHeight: "20px",
  color: colors.faint,
};

const STEPS = [
  {
    title: "Complete your profile",
    body: "Add your details so teammates and judges know who you are.",
  },
  {
    title: "Join or form a team",
    body: "Create a team for an event, or accept an invitation sent to this email address.",
  },
  {
    title: "Submit before the deadline",
    body: "Your team leader submits the project, and the judges take it from there.",
  },
];

export function WelcomeEmail({ name, appUrl }: WelcomeEmailProps) {
  return (
    <EmailLayout preview="Your email is verified. Here is what happens next.">
      <Text style={heading}>Welcome to Hack2Hire, {name}</Text>
      <Text style={paragraph}>
        Your email is verified and your account is ready. Here is what happens
        next.
      </Text>

      <Text style={sectionLabel}>Your next steps</Text>
      {STEPS.map((step, index) => (
        <Row key={step.title} style={{ marginBottom: "16px" }}>
          <Column style={{ width: "44px", verticalAlign: "top" }}>
            <Text style={stepNumber}>{index + 1}</Text>
          </Column>
          <Column style={{ verticalAlign: "top" }}>
            <Text style={stepTitle}>{step.title}</Text>
            <Text style={stepBody}>{step.body}</Text>
          </Column>
        </Row>
      ))}

      <Section style={{ margin: "28px 0 0" }}>
        <Button href={appUrl} style={button}>
          Open Hack2Hire
        </Button>
      </Section>

      <Text style={small}>
        Good luck, and have fun building. If you did not create this account,
        you can ignore this email.
      </Text>
    </EmailLayout>
  );
}

WelcomeEmail.PreviewProps = {
  name: "Ayesha",
  appUrl: "http://localhost:3000",
} satisfies WelcomeEmailProps;

export default WelcomeEmail;

import type { CSSProperties } from "react";

import { Hr, Section, Text } from "@react-email/components";

import { colors, EmailLayout, fonts } from "./layout";

type VerificationCodeEmailProps = {
  /** The 6-digit code. */
  code: string;
  /** Minutes until the code stops working. */
  expiresInMinutes: number;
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

const codeBox: CSSProperties = {
  backgroundColor: colors.brandSoft,
  border: `1px solid ${colors.brandBorder}`,
  borderRadius: "12px",
  padding: "22px 12px",
  textAlign: "center",
};

const codeText: CSSProperties = {
  margin: 0,
  fontFamily: fonts.mono,
  fontSize: "40px",
  lineHeight: "44px",
  fontWeight: 700,
  letterSpacing: "0.3em",
  // The trailing letter-space would push the digits off-centre.
  paddingLeft: "0.3em",
  color: colors.ink,
};

const note: CSSProperties = {
  margin: "20px 0 0",
  fontSize: "14px",
  lineHeight: "22px",
  color: colors.muted,
  textAlign: "center",
};

const small: CSSProperties = {
  margin: 0,
  fontSize: "13px",
  lineHeight: "20px",
  color: colors.faint,
};

const rule: CSSProperties = {
  border: "none",
  borderTop: `1px solid ${colors.line}`,
  margin: "28px 0 20px",
};

export function VerificationCodeEmail({
  code,
  expiresInMinutes,
}: VerificationCodeEmailProps) {
  return (
    <EmailLayout preview={`Your Hack2Hire verification code is ${code}`}>
      <Text style={heading}>Confirm your email</Text>
      <Text style={paragraph}>
        Enter this code to verify your email address and finish creating your
        account.
      </Text>

      <Section style={codeBox}>
        <Text style={codeText}>{code}</Text>
      </Section>

      <Text style={note}>
        This code expires in <strong>{expiresInMinutes} minutes</strong>.
      </Text>

      <Hr style={rule} />

      <Text style={small}>
        Never share this code with anyone. Hack2Hire will never ask you for it.
        If you did not create an account, you can safely ignore this email.
      </Text>
    </EmailLayout>
  );
}

VerificationCodeEmail.PreviewProps = {
  code: "482916",
  expiresInMinutes: 5,
} satisfies VerificationCodeEmailProps;

export default VerificationCodeEmail;

import type { CSSProperties, ReactNode } from "react";

import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

// Email clients ignore most modern CSS, so these are inline styles with
// system fonts and table-friendly layout. Brand blue matches the logo.
export const colors = {
  brand: "#3361ff",
  brandSoft: "#eef2ff",
  brandBorder: "#d3deff",
  ink: "#0f1115",
  muted: "#5b6472",
  faint: "#8a93a1",
  line: "#e6e9f0",
  page: "#f3f5fa",
  card: "#ffffff",
} as const;

export const fonts = {
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  mono: "'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace",
} as const;

const body: CSSProperties = {
  backgroundColor: colors.page,
  margin: 0,
  padding: "32px 12px",
  fontFamily: fonts.sans,
  color: colors.ink,
};

const container: CSSProperties = { maxWidth: "520px", margin: "0 auto" };

const wordmark: CSSProperties = {
  margin: 0,
  padding: "0 4px 18px",
  fontSize: "24px",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  color: colors.ink,
};

const card: CSSProperties = {
  backgroundColor: colors.card,
  borderTop: `4px solid ${colors.brand}`,
  borderRadius: "14px",
  padding: "36px 32px",
  boxShadow: "0 1px 3px rgba(15, 17, 21, 0.06)",
};

const footer: CSSProperties = {
  margin: 0,
  padding: "20px 8px 0",
  fontSize: "12px",
  lineHeight: "18px",
  color: colors.faint,
  textAlign: "center",
};

type EmailLayoutProps = {
  /** The grey line shown next to the subject in the inbox list. */
  preview: string;
  children: ReactNode;
};

export function EmailLayout({ preview, children }: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Text style={wordmark}>
            hack<span style={{ color: colors.brand }}>2</span>hire
          </Text>
          <Section style={card}>{children}</Section>
          <Text style={footer}>
            Run by UMT ACM
            <br />
            You received this email because it was used to create an account.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

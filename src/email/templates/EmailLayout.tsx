import type { ReactNode } from "react";
import {
    Body,
    Container,
    Head,
    Html,
    Preview,
    Section,
    Text,
} from "@react-email/components";

export const SITE_TITLE = "Karasu Lab";

interface EmailLayoutProps {
    /** Inbox preview text shown next to the subject. */
    preview: string;
    children: ReactNode;
}

/**
 * Shared frame of every email: the site title centered in the header, the
 * message body, and the current year with the organization name in the footer.
 */
export function EmailLayout({ preview, children }: EmailLayoutProps) {
    return (
        <Html lang="ja">
            <Head />
            <Preview>{preview}</Preview>
            <Body style={body}>
                <Container style={container}>
                    <Section style={header}>
                        <Text style={title}>{SITE_TITLE}</Text>
                    </Section>
                    <Section style={content}>{children}</Section>
                    <Section style={footer}>
                        <Text style={footerText}>
                            {new Date().getFullYear()} {SITE_TITLE}
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

export const emailStyles = {
    heading: {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#111827",
        margin: "0 0 16px",
    } satisfies React.CSSProperties,
    paragraph: {
        fontSize: "16px",
        lineHeight: "26px",
        color: "#374151",
        margin: "0 0 16px",
    } satisfies React.CSSProperties,
    note: {
        fontSize: "13px",
        lineHeight: "20px",
        color: "#6b7280",
        margin: "16px 0 0",
    } satisfies React.CSSProperties,
    button: {
        backgroundColor: "#000000",
        borderRadius: "4px",
        color: "#ffffff",
        fontSize: "14px",
        fontWeight: "bold",
        textDecoration: "none",
        padding: "12px 24px",
        display: "inline-block",
    } satisfies React.CSSProperties,
};

const body: React.CSSProperties = {
    backgroundColor: "#f6f9fc",
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans JP', sans-serif",
    margin: 0,
    padding: "24px 0",
};

const container: React.CSSProperties = {
    backgroundColor: "#ffffff",
    margin: "0 auto",
    maxWidth: "560px",
};

const header: React.CSSProperties = {
    borderBottom: "1px solid #e5e7eb",
    padding: "24px 48px",
};

const title: React.CSSProperties = {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    margin: 0,
};

const content: React.CSSProperties = {
    padding: "32px 48px",
};

const footer: React.CSSProperties = {
    borderTop: "1px solid #e5e7eb",
    padding: "16px 48px",
};

const footerText: React.CSSProperties = {
    fontSize: "12px",
    color: "#6b7280",
    textAlign: "center",
    margin: 0,
};

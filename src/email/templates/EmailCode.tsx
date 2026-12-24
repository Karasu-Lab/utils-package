import { Text } from "@react-email/components";

interface EmailCodeProps {
    /** The six-character alphanumeric code. */
    code: string;
}

/** Renders a one-time code in bold cyan so it stands out in the message. */
export function EmailCode({ code }: EmailCodeProps) {
    return <Text style={codeStyle}>{code}</Text>;
}

const codeStyle: React.CSSProperties = {
    color: "#0e7490",
    fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
    fontSize: "32px",
    fontWeight: "bold",
    letterSpacing: "0.2em",
    textAlign: "center",
    margin: "24px 0",
};

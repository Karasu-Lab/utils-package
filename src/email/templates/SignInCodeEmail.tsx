import { Text } from "@react-email/components";
import { EmailCode } from "./EmailCode";
import { EmailLayout, emailStyles } from "./EmailLayout";

interface SignInCodeEmailProps {
    code: string;
    /** How many minutes the code stays valid. */
    minutes: number;
}

/**
 * Email template carrying the six-character sign-in code.
 *
 * @param code - The one-time sign-in code.
 * @param minutes - Validity period of the code, in minutes.
 */
export function SignInCodeEmail({ code, minutes }: SignInCodeEmailProps) {
    return (
        <EmailLayout preview="サインインコード">
            <Text style={emailStyles.heading}>サインインコード</Text>
            <Text style={emailStyles.paragraph}>
                Karasu Lab のサインインコードです。サインイン画面に入力してください。
            </Text>
            <EmailCode code={code} />
            <Text style={emailStyles.note}>
                このコードは {minutes} 分間有効です。心当たりがない場合は、このメールを破棄してください。
            </Text>
        </EmailLayout>
    );
}

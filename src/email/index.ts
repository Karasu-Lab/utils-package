import { createElement } from "react";
import { Resend } from "resend";
import { PasswordResetEmail } from "./templates/PasswordResetEmail";
import { SignInCodeEmail } from "./templates/SignInCodeEmail";
import { VerificationEmail } from "./templates/VerificationEmail";

export interface SendPasswordResetEmailOptions {
    /** Resend API key. */
    apiKey: string;
    /** Verified sender address, e.g. "noreply@karasu256.com". */
    from: string;
    /** Recipient email address. */
    to: string;
    /** Fully-qualified one-time reset URL. */
    resetUrl: string;
}

interface SenderOptions {
    /** Resend API key. */
    apiKey: string;
    /** Verified sender address, e.g. "noreply@karasu256.com". */
    from: string;
    /** Recipient email address. */
    to: string;
}

export interface SendVerificationEmailOptions extends SenderOptions {
    /** Fully-qualified one-time verification URL. */
    verifyUrl: string;
}

export interface SendSignInCodeEmailOptions extends SenderOptions {
    /** The six-character one-time code. */
    code: string;
    /** How many minutes the code stays valid. */
    minutes: number;
}

/**
 * Sends the address verification email via Resend.
 *
 * @throws when the Resend API call fails.
 */
export async function sendVerificationEmail(
    opts: SendVerificationEmailOptions,
): Promise<void> {
    const resend = new Resend(opts.apiKey);
    const { error } = await resend.emails.send({
        from: opts.from,
        to: opts.to,
        subject: "メールアドレスの確認",
        react: createElement(VerificationEmail, { verifyUrl: opts.verifyUrl }),
        text: `Karasu Lab へのご登録ありがとうございます。\n次のリンクを開いて、メールアドレスを確認してください。\n${opts.verifyUrl}\n心当たりがない場合は、このメールを破棄してください。`,
    });
    if (error) {
        throw new Error(error.message);
    }
}

/**
 * Sends the sign-in code email via Resend.
 *
 * @throws when the Resend API call fails.
 */
export async function sendSignInCodeEmail(
    opts: SendSignInCodeEmailOptions,
): Promise<void> {
    const resend = new Resend(opts.apiKey);
    const { error } = await resend.emails.send({
        from: opts.from,
        to: opts.to,
        subject: "サインインコード",
        react: createElement(SignInCodeEmail, {
            code: opts.code,
            minutes: opts.minutes,
        }),
        text: `Karasu Lab のサインインコード: ${opts.code}\nこのコードは ${opts.minutes} 分間有効です。心当たりがない場合は、このメールを破棄してください。`,
    });
    if (error) {
        throw new Error(error.message);
    }
}

/**
 * Sends a password reset email via Resend.
 *
 * @throws when the Resend API call fails.
 */
export async function sendPasswordResetEmail(
    opts: SendPasswordResetEmailOptions,
): Promise<void> {
    const resend = new Resend(opts.apiKey);
    const { error } = await resend.emails.send({
        from: opts.from,
        to: opts.to,
        subject: "パスワードリセット",
        react: createElement(PasswordResetEmail, { resetUrl: opts.resetUrl }),
    });
    if (error) {
        throw new Error(error.message);
    }
}

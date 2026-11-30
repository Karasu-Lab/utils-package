import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const requestHeaders = vi.hoisted(() => ({ current: new Headers() }));

vi.mock("next/headers", () => ({
    headers: async () => requestHeaders.current,
}));

import { getSessionUser } from "../src/server/session";

const authApiUrl = "https://api-auth.karasu256.com";

describe("getSessionUser", () => {
    beforeEach(() => {
        process.env.APP_ENV = "production";
        vi.stubGlobal(
            "fetch",
            vi.fn(async () =>
                Response.json({
                    user: {
                        id: "user-1",
                        email: "a@example.com",
                        name: "A",
                        image: null,
                    },
                }),
            ),
        );
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        delete process.env.APP_ENV;
    });

    it.each([
        ["prefixed session cookie", "production.session_token=abc.def"],
        [
            "secure prefixed session cookie",
            "__Secure-production.session_token=abc.def",
        ],
    ])(
        "recognises the %s issued by api-auth.karasu256.com",
        async (_name, cookie) => {
            requestHeaders.current = new Headers({ cookie });
            expect(await getSessionUser(authApiUrl)).toEqual({
                uid: "user-1",
                email: "a@example.com",
                name: "A",
                image: null,
            });
        },
    );

    it("returns null without a session cookie", async () => {
        requestHeaders.current = new Headers({ cookie: "NEXT_LOCALE=ja" });
        expect(await getSessionUser(authApiUrl)).toBeNull();
    });
});

import {type NextRequest, NextResponse} from "next/server";
import {
	validateSession,
	redirectToLogin,
	thonLabsConfig,
} from "@thonlabs/nextjs/server";

export const config = {
	matcher: "/((?!_next/static|_next/image|favicon.ico|favicon.png).*)",
};

export async function middleware(req: NextRequest) {
	const redirect = await validateSession(req, ["^(?!/admin)"]);
	if (redirect) {
		return redirectToLogin(req, redirect);
	}

	return NextResponse.next(thonLabsConfig(req));
}

import { NextRequest, NextResponse } from "next/server";
import { userTypes } from "./app/challenges/(challenge)/day9/page";

export async function middleware(request: NextRequest) {
  const pathName = request.nextUrl.pathname;

  if (pathName.includes("/challenges/day9")) {
    const userTypesArray = userTypes.map((each) => each.type);

    let userType = request.nextUrl.pathname.split("/").pop();
    const userTypeData = userTypes.find((u) => u.type === userType);


    if (pathName === "/challenges/day9") {
      return NextResponse.next();
    }

    const isNotAllowedRoute = ![...userTypesArray, "not-allowed"].includes(userType as string);
    const isUserDisabled = userTypeData && !userTypeData.isEnabled;

    if (isNotAllowedRoute || isUserDisabled) {
      return NextResponse.redirect(
        new URL("/challenges/day9/not-allowed", request.nextUrl)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/challenges/day9/:path*",
};

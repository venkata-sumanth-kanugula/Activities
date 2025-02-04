import { NextRequest, NextResponse } from "next/server";
import { UserTypesData } from "./utils/challenges";

export async function middleware(request: NextRequest) {
  const pathName = request.nextUrl.pathname;
  let response = NextResponse.next();
  response.headers.set("Access-Control-Allow-Origin", "*")

  if (pathName.includes("/challenges/challenge9")) {
    const userTypesArray = UserTypesData.map((each) => each.type);

    let userType = request.nextUrl.pathname.split("/").pop();
    const userTypeData = UserTypesData.find((u) => u.type === userType);


    if (pathName === "/challenges/challenge9") {
      return NextResponse.next();
    }

    const isNotAllowedRoute = ![...userTypesArray, "not-allowed"].includes(userType as string);
    const isUserDisabled = userTypeData && !userTypeData.isEnabled;

    if (isNotAllowedRoute || isUserDisabled) {
      return NextResponse.redirect(
        new URL("/challenges/challenge9/not-allowed", request.nextUrl)
      );
    }
  }

  return response
}

export const config = {
  matcher: ["/challenges/challenge9/:path*", "/api/:path*"],
};

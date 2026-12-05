import { type NextRequest, NextResponse } from "next/server";
import { DAFTAR_PEMOHON } from "@/data/pemohon";

const VALID_APPLICANT_IDS = new Set(DAFTAR_PEMOHON.map((item) => item.id));

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    process.env.NODE_ENV === "production" &&
    (pathname === "/dev" || pathname.startsWith("/dev/"))
  ) {
    return NextResponse.rewrite(
      new URL("/__tidak_ditemukan__/404", request.url)
    );
  }

  const match = pathname.match(/^\/lender\/([^/]+)$/);
  const id = match?.[1];

  if (id && !VALID_APPLICANT_IDS.has(id)) {
    return NextResponse.rewrite(
      new URL("/lender/__tidak_ditemukan__/404", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/lender/:id", "/dev", "/dev/:path*"],
};

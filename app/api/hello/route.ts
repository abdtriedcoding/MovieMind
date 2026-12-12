import { NextResponse } from "next/server";

/**
 * Legacy route from the original app (`pages/api/hello.js`), preserved for
 * backward compatibility. New code should use /api/movies or /api/search.
 */
export function GET() {
  return NextResponse.json({ name: "John Doe" });
}

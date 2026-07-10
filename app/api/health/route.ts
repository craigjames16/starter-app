import { NextResponse } from "next/server";

import {
  getAppUrl,
  getServerEnv,
  getServiceStatus,
  isMockMode,
} from "@/lib/env/server";

export async function GET() {
  const env = getServerEnv();
  const services = getServiceStatus();

  return NextResponse.json({
    ok: true,
    mode: isMockMode() ? "mock" : "live",
    appEnv: env.APP_ENV,
    appUrl: getAppUrl(),
    services,
    timestamp: new Date().toISOString(),
  });
}

import { NextRequest } from "next/server";

export function getContext(req: NextRequest) {
  const tenantId = req.headers.get("x-tenant-id");
  const deviceId = req.headers.get("x-device-id");

  if (!tenantId || !deviceId) {
    throw new Error("Missing tenant or device ID");
  }

  return {
    tenantId: tenantId.trim().toLowerCase(),
    deviceId
  };
}

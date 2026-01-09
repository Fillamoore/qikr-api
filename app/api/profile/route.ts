import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getContext } from "@/lib/requestContext";

export async function GET(req: NextRequest) {
  try {
    const { tenantId, deviceId } = getContext(req);

    // ensure device exists
    await query(
      `
      INSERT INTO devices (tenant_id, device_id)
      VALUES ($1, $2)
      ON CONFLICT (tenant_id, device_id)
      DO UPDATE SET last_seen_at = now()
      `,
      [tenantId, deviceId]
    );

    const rows = await query(
      `
      SELECT role, seniority, organisation_type,
             sectors, personal_priorities,
             created_at, updated_at
      FROM profiles
      WHERE tenant_id = $1 AND device_id = $2
      `,
      [tenantId, deviceId]
    );

    if (rows.length === 0) {
      return NextResponse.json({ exists: false });
    }

    return NextResponse.json({
      exists: true,
      profile: rows[0]
    });
  } catch (e: any) {
    return NextResponse.json(
      { error: e.message },
      { status: 400 }
    );
  }
}

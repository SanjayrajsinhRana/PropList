import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

type RegisterBody = {
  email?: string;
  password?: string;
  fullName?: string;
};

const DEFAULT_ORG_ID = "11111111-1111-1111-1111-111111111111";

export async function POST(request: Request) {
  try {
    const body: RegisterBody = await request.json().catch(() => ({}));
    const email = body.email?.trim();
    const password = body.password;
    const fullName = body.fullName?.trim() || "New User";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const supabaseAdmin = createAdminClient();
    const emailConfirm = process.env.SUPABASE_BYPASS_EMAIL_CONFIRM === "true";

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: emailConfirm,
      user_metadata: {
        full_name: fullName,
        org_id: DEFAULT_ORG_ID,
        role: "org_admin",
      },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, user: data.user }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

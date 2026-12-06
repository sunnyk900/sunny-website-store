import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("order"));
  const token = (req.headers.get("authorization") || "").replace(
    /^Bearer\s+/i,
    ""
  );

  if (!id || !token) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  const s = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );

  const { data: u } = await s.auth.getUser(token);
  const email = (u.user?.email || "").toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "Invalid login" }, { status: 401 });
  }

  const { data } = await s
    .from("orders")
    .select("customer_email,status,delivery_path,product_slug")
    .eq("id", id)
    .single();

  if (
    !data ||
    String(data.customer_email).toLowerCase() !== email ||
    data.status !== "delivered" ||
    !data.delivery_path
  ) {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const { data: signed } = await s.storage
    .from("deliveries")
    .createSignedUrl(data.delivery_path, 3600, {
      download: `${data.product_slug}.zip`,
    });

  if (!signed) {
    return NextResponse.json({ error: "File error" }, { status: 500 });
  }
  return NextResponse.json({ url: signed.signedUrl });
}

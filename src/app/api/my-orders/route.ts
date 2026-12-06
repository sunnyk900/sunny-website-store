import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const token = (req.headers.get("authorization") || "").replace("Bearer ", "");
  if (!token) {
    return NextResponse.json({ error: "Login karo" }, { status: 401 });
  }
  const s = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
  const { data: u, error: ue } = await s.auth.getUser(token);
  if (ue || !u.user?.email) {
    return NextResponse.json({ error: "Login karo" }, { status: 401 });
  }
  const { data, error } = await s
    .from("orders")
    .select("id,product_slug,amount,status,utr,created_at")
    .eq("customer_email", u.user.email)
    .order("id", { ascending: false });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ orders: data, email: u.user.email });
}

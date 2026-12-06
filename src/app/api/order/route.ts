import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

export async function POST(req: NextRequest) {
  const token = (req.headers.get("authorization") || "").replace("Bearer ", "");
  if (!token) {
    return NextResponse.json({ error: "Pehle login karo" }, { status: 401 });
  }
  const s = db();
  const { data: u, error: ue } = await s.auth.getUser(token);
  if (ue || !u.user?.email) {
    return NextResponse.json({ error: "Pehle login karo" }, { status: 401 });
  }

  const b = (await req.json()) as {
    slug: string;
    name: string;
    phone: string;
    utr: string;
  };
  if (!b.slug || !b.name?.trim() || !b.phone?.trim() || !b.utr?.trim()) {
    return NextResponse.json({ error: "Sab details bharo" }, { status: 400 });
  }

  const { data: p } = await s
    .from("products")
    .select("slug,price,is_active")
    .eq("slug", b.slug)
    .maybeSingle();
  if (!p || !p.is_active) {
    return NextResponse.json({ error: "Website nahi mili" }, { status: 404 });
  }

  const { error } = await s.from("orders").insert({
    customer_name: b.name.trim(),
    customer_email: u.user.email,
    customer_phone: b.phone.trim(),
    product_slug: p.slug,
    amount: p.price,
    status: "pending",
    utr: b.utr.trim(),
  });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

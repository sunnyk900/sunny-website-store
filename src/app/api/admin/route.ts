import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

type ProductInput = {
  id?: number;
  slug: string;
  name: string;
  category?: string;
  demo_url: string;
  price: number;
  original_price: number;
  description?: string;
  is_active: boolean;
};

type Body = {
  action: string;
  id?: number;
  orderId?: number;
  path?: string;
  status?: string;
  note?: string;
  price?: number;
  product?: ProductInput;
};

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

async function isAdmin(req: NextRequest) {
  const token = (req.headers.get("authorization") || "").replace("Bearer ", "");
  if (!token) return false;
  const { data, error } = await db().auth.getUser(token);
  if (error || !data.user?.email) return false;
  const allowed = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(data.user.email.toLowerCase());
}

function msgOf(e: unknown) {
  if (e instanceof Error) return e.message;
  const m = (e as { message?: string } | null)?.message;
  return m || "Error";
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const b = (await req.json()) as Body;
  const s = db();

  try {
    if (b.action === "load") {
      const [p, o] = await Promise.all([
        s.from("products").select("*").order("id", { ascending: true }),
        s.from("orders").select("*").order("id", { ascending: false }),
      ]);
      if (p.error) throw p.error;
      if (o.error) throw o.error;
      return NextResponse.json({ products: p.data, orders: o.data });
    }

    if (b.action === "saveProduct" && b.product) {
      const pr = b.product;
      const row = {
        slug: pr.slug.trim(),
        name: pr.name.trim(),
        category: pr.category?.trim() || null,
        demo_url: pr.demo_url.trim(),
        price: Number(pr.price),
        original_price: Number(pr.original_price),
        description: pr.description?.trim() || null,
        is_active: pr.is_active,
      };
      const { error } = pr.id
        ? await s.from("products").update(row).eq("id", pr.id)
        : await s.from("products").insert(row);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    if (b.action === "deleteProduct" && b.id) {
      const { error } = await s.from("products").delete().eq("id", b.id);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    if (b.action === "setPrice" && b.id && typeof b.price === "number") {
      const { error } = await s
        .from("products")
        .update({ price: b.price })
        .eq("id", b.id);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    if (b.action === "updateOrder" && b.orderId && b.status) {
      if (!["pending", "approved", "rejected"].includes(b.status)) {
        return NextResponse.json({ error: "Bad status" }, { status: 400 });
      }
      const { error } = await s
        .from("orders")
        .update({ status: b.status, admin_note: b.note ?? null })
        .eq("id", b.orderId);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    if (b.action === "uploadUrl" && b.orderId) {
      const path = `orders/${b.orderId}/${Date.now()}.zip`;
      const { data, error } = await s.storage
        .from("deliveries")
        .createSignedUploadUrl(path);
      if (error) throw error;
      return NextResponse.json({ path, token: data.token });
    }

    if (b.action === "attachDelivery" && b.orderId && b.path) {
      const { error } = await s
        .from("orders")
        .update({
          delivery_path: b.path,
          status: "delivered",
          delivered_at: new Date().toISOString(),
        })
        .eq("id", b.orderId);
      if (error) throw error;
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: msgOf(e) }, { status: 500 });
  }
}

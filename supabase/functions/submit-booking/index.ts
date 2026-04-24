import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingPayload {
  full_name: string;
  phone: string;
  email: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  notes?: string;
}

const CLINIC_EMAIL = Deno.env.get("CLINIC_EMAIL") ?? "clinic@example.com";

function validate(b: any): { ok: true; data: BookingPayload } | { ok: false; error: string } {
  if (!b || typeof b !== "object") return { ok: false, error: "Invalid body" };
  const required = ["full_name", "phone", "email", "service", "preferred_date", "preferred_time"];
  for (const k of required) {
    if (typeof b[k] !== "string" || !b[k].trim()) return { ok: false, error: `Missing ${k}` };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return { ok: false, error: "Invalid email" };
  if (b.full_name.length > 100 || b.phone.length > 20 || b.email.length > 255 || b.service.length > 100) {
    return { ok: false, error: "Field too long" };
  }
  if (b.notes && typeof b.notes === "string" && b.notes.length > 1000) return { ok: false, error: "Notes too long" };
  return {
    ok: true,
    data: {
      full_name: b.full_name.trim(),
      phone: b.phone.trim(),
      email: b.email.trim(),
      service: b.service.trim(),
      preferred_date: b.preferred_date,
      preferred_time: b.preferred_time,
      notes: b.notes ? String(b.notes).trim() : "",
    },
  };
}

async function sendViaResend(payload: BookingPayload): Promise<{ sent: boolean; error?: string }> {
  const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
  if (!RESEND_API_KEY) return { sent: false, error: "RESEND_API_KEY not configured" };

  const subject = `New appointment request — ${payload.full_name}`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a3a4a">
      <h2 style="color:#1aa39c">New appointment request</h2>
      <table style="width:100%;border-collapse:collapse;margin-top:16px">
        <tr><td style="padding:8px;border-bottom:1px solid #e0eef0"><b>Patient</b></td><td style="padding:8px;border-bottom:1px solid #e0eef0">${payload.full_name}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e0eef0"><b>Phone</b></td><td style="padding:8px;border-bottom:1px solid #e0eef0">${payload.phone}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e0eef0"><b>Email</b></td><td style="padding:8px;border-bottom:1px solid #e0eef0">${payload.email}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e0eef0"><b>Service</b></td><td style="padding:8px;border-bottom:1px solid #e0eef0">${payload.service}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e0eef0"><b>Date</b></td><td style="padding:8px;border-bottom:1px solid #e0eef0">${payload.preferred_date}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #e0eef0"><b>Time</b></td><td style="padding:8px;border-bottom:1px solid #e0eef0">${payload.preferred_time}</td></tr>
        ${payload.notes ? `<tr><td style="padding:8px"><b>Notes</b></td><td style="padding:8px">${payload.notes.replace(/</g, "&lt;")}</td></tr>` : ""}
      </table>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "Brightsmile Bookings <onboarding@resend.dev>",
      to: [CLINIC_EMAIL],
      subject,
      html,
      reply_to: payload.email,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    return { sent: false, error: `Resend ${res.status}: ${text}` };
  }
  return { sent: true };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await req.json();
    const result = validate(body);
    if (!result.ok) {
      return new Response(JSON.stringify({ error: result.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const data = result.data;

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error: dbError } = await supabase.from("appointments").insert(data);
    if (dbError) {
      console.error("DB insert failed:", dbError);
      return new Response(JSON.stringify({ error: "Could not save booking" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const emailResult = await sendViaResend(data);
    if (!emailResult.sent) {
      console.warn("Email not sent:", emailResult.error);
    }

    return new Response(
      JSON.stringify({ success: true, emailSent: emailResult.sent }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Booking error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

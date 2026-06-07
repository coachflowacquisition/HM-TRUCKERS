import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

export const config = {
  maxDuration: 10,
};

export default async function handler(req: any, res: any) {
  // Allow CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, businessDetails } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  // Split name into first and last
  const nameParts = name.trim().split(/\s+/);
  const first_name = nameParts[0] || "";
  const last_name = nameParts.slice(1).join(" ") || "";

  try {
    const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase configuration");
      return res.status(500).json({ error: "Database configuration error" });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Insert lead into hm_truckers_leads
    const { data: lead, error: insertError } = await supabase
      .from("hm_truckers_leads")
      .insert({
        first_name,
        last_name,
        email,
        phone: phone || null,
        message: businessDetails || null,
        status: "new",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Failed to insert lead:", insertError);
      return res.status(500).json({ error: "Failed to save lead" });
    }

    // Try sending email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const resendFrom = process.env.RESEND_FROM_EMAIL || "noreply@coachflowacquisition.com";
    const adminEmail = process.env.ADMIN_EMAIL || "coachflowacquisition@gmail.com";

    if (resendKey) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: resendFrom,
        to: adminEmail,
        subject: "HM Truckers Lead Submission",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #D50000; border-bottom: 2px solid #D50000; padding-bottom: 10px; margin-top: 0;">New HM Truckers Lead</h2>
            <p>You have received a new lead submission from the <strong>HM Truckers</strong> website.</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 150px; border-bottom: 1px solid #eee;">First Name:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${first_name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #eee;">Last Name:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${last_name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #eee;">Email:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #eee;">Phone:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${phone || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Business Details:</td>
                <td style="padding: 8px 0; white-space: pre-wrap;">${businessDetails || "N/A"}</td>
              </tr>
            </table>
            <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #eee; font-size: 12px; color: #888; text-align: center;">
              This inquiry was sent automatically from the HM Truckers admin backend.
            </div>
          </div>
        `,
      });
    } else {
      console.warn("Resend API key is missing. Skipping email notification.");
    }

    return res.status(200).json({ ok: true, lead });
  } catch (err: any) {
    console.error("Internal server error in leads API:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

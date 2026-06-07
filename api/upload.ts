import { createClient } from "@supabase/supabase-js";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "6mb",
    },
  },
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

  const { file, filename } = req.body;

  if (!file || !filename) {
    return res.status(400).json({ error: "File data and filename are required" });
  }

  try {
    const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase configuration");
      return res.status(500).json({ error: "Database configuration error" });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Parse base64
    const base64Data = file.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    const cleanFilename = filename.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const uniquePath = `hm-truckers/media/${Date.now()}-${cleanFilename}`;

    // Upload to Supabase Storage
    const { data, error: uploadError } = await supabase.storage
      .from("assets")
      .upload(uniquePath, buffer, {
        contentType: getContentType(filename),
        upsert: true,
      });

    if (uploadError) {
      console.error("Supabase storage upload error:", uploadError);
      return res.status(500).json({ error: "Failed to upload file to storage" });
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from("assets")
      .getPublicUrl(uniquePath);

    return res.status(200).json({ ok: true, url: publicUrl, path: uniquePath });
  } catch (err: any) {
    console.error("Internal server error in upload API:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

function getContentType(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase();
  if (ext === "jpg" || ext === "jpeg") return "image/jpeg";
  if (ext === "png") return "image/png";
  if (ext === "gif") return "image/gif";
  if (ext === "webp") return "image/webp";
  if (ext === "avif") return "image/avif";
  return "application/octet-stream";
}

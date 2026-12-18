import { NextRequest, NextResponse } from "next/server";

const FALLBACK_WEB3FORMS_KEY = "2be89897-8535-4d39-b2ce-1bbca837ee2b";

interface EligibilityPayload {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  clinic?: string;
  niche?: string;
  source?: string;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EligibilityPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const website = (body.website ?? "").trim();
    const clinic = (body.clinic ?? "").trim();
    const niche = (body.niche ?? "clinic").trim();
    const source = (body.source ?? "starion.site").trim();

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name and work email." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const leadPayload = {
      name,
      owner_name: name,
      clinic_name: clinic || website || name,
      email,
      phone,
      website,
      niche,
      source,
      status: "New Lead",
      createdAt: new Date().toISOString(),
    };

    const n8nWebhookUrl = process.env.N8N_ELIGIBILITY_WEBHOOK_URL?.trim();

    if (n8nWebhookUrl) {
      const n8nRes = await fetch(n8nWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload),
        signal: AbortSignal.timeout(10000),
      });

      if (!n8nRes.ok) {
        const text = await n8nRes.text().catch(() => "");
        return NextResponse.json(
          {
            success: false,
            error: `Webhook delivery failed (${n8nRes.status}). ${text.slice(0, 120)}`.trim(),
          },
          { status: 502, headers: CORS_HEADERS }
        );
      }

      return NextResponse.json(
        {
          success: true,
          channel: "n8n",
          message:
            "Thank you! We'll contact you within 24 hours to schedule your free AI voice setup.",
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // Fallback to Web3Forms when N8N_ELIGIBILITY_WEBHOOK_URL is not yet configured
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim() || FALLBACK_WEB3FORMS_KEY;
    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3Key,
        subject: `Starion AI Voice Eligibility: ${leadPayload.clinic_name}`,
        from_name: "Starion Partner Portal",
        name,
        email,
        phone,
        website,
        niche,
        source,
        botcheck: false,
      }),
      signal: AbortSignal.timeout(10000),
    });

    const web3Data = (await web3Res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
    };

    if (!web3Res.ok || !web3Data.success) {
      return NextResponse.json(
        {
          success: false,
          error: web3Data.message || "Unable to submit right now. Please try again.",
        },
        { status: 502, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        channel: "web3forms",
        message:
          "Thank you! We'll contact you within 24 hours to schedule your free AI voice setup.",
      },
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

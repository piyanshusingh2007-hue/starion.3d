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
      try {
        const n8nRes = await fetch(n8nWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadPayload),
          signal: AbortSignal.timeout(10000),
        });

        if (n8nRes.ok) {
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

        console.error(`n8n webhook returned ${n8nRes.status}; falling back to Web3Forms.`);
      } catch (n8nErr) {
        console.error("n8n webhook request failed; falling back to Web3Forms:", n8nErr);
      }
    }

    // Web3Forms free tier rejects server-side requests (HTTP 403), so signal the
    // browser to submit directly to Web3Forms whenever n8n is unset or errored.
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim() || FALLBACK_WEB3FORMS_KEY;
    return NextResponse.json(
      {
        success: true,
        channel: "client-web3forms",
        web3Key,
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

import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 2000;

interface InquiryPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export async function POST(request: Request) {
  let body: InquiryPayload;

  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { error: "Please send a valid inquiry payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Partial<Record<"name" | "email" | "message", string>> = {};

  if (name.length > MAX_NAME_LENGTH) {
    fieldErrors.name = `Please keep your name under ${MAX_NAME_LENGTH} characters.`;
  }

  if (!email) {
    fieldErrors.email = "Please enter your email address so we can reply.";
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address (for example, you@domain.com).";
  }

  if (!message) {
    fieldErrors.message = "Please type your inquiry before sending.";
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    fieldErrors.message = `Please keep your inquiry under ${MAX_MESSAGE_LENGTH} characters.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const id = `INQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const receivedAt = new Date().toISOString();

  console.info("[inquiry]", {
    id,
    receivedAt,
    hasName: Boolean(name),
    messageLength: message.length,
  });

  return NextResponse.json(
    {
      ok: true,
      id,
      receivedAt,
    },
    { status: 201 }
  );
}

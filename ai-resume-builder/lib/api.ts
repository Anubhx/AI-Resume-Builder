import { auth } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";

export class BadRequest extends Error {}

type Handler<Context> = (
  request: NextRequest,
  userId: string,
  context: Context
) => Promise<Response>;

/** Every API route goes through here, so none can be called without a signed-in user. */
export function withUser<Context>(failure: string, handler: Handler<Context>) {
  return async (request: NextRequest, context: Context) => {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Sign in to continue." }, { status: 401 });
    }

    try {
      return await handler(request, userId, context);
    } catch (error) {
      if (error instanceof BadRequest) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      console.error(failure, error);
      return NextResponse.json({ error: failure }, { status: 500 });
    }
  };
}

export async function readJson(request: NextRequest): Promise<Record<string, unknown>> {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") throw new BadRequest("The request was not valid JSON.");
  return body as Record<string, unknown>;
}

export function readText(
  value: unknown,
  label: string,
  { min = 0, max }: { min?: number; max: number }
): string {
  const text = typeof value === "string" ? value.trim() : "";
  if (text.length < min) {
    throw new BadRequest(text ? `${label} is too short.` : `${label} is missing.`);
  }
  if (text.length > max) {
    throw new BadRequest(`${label} is too long. The limit is ${max.toLocaleString("en-US")} characters.`);
  }
  return text;
}

import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminMutation } from "@/lib/adminAuth";
import { canAccessAdminMenu } from "@/lib/adminPermissions";
import { seoDefaults, validSeo, type SeoPath } from "@/lib/seo";
import { readSeo, saveSeo } from "@/lib/seoStore";

async function handle(request: NextRequest) {
  const auth = await requireAdminMutation(request);
  if (!auth.ok) return auth.response;
  const { adminRole, menuPermissions } = auth.payload;
  if (!canAccessAdminMenu(adminRole, menuPermissions, "SETTINGS")) {
    return new NextResponse(null, { status: 403 });
  }
  const path = request.nextUrl.searchParams.get("path") as SeoPath;
  if (!Object.hasOwn(seoDefaults, path)) return new NextResponse(null, { status: 400 });

  try {
    if (request.method === "GET") {
      return NextResponse.json(await readSeo(path), { headers: { "Cache-Control": "no-store" } });
    }
    const body = await request.json().catch(() => null);
    const version = body?.version;
    if (!validSeo(body) || typeof version !== "string" || version.length > 128) {
      return new NextResponse(null, { status: 400 });
    }
    const text = { title: body.title.trim(), description: body.description.trim() };
    const nextVersion = await saveSeo(path, text, version);
    revalidatePath(path);
    return NextResponse.json({ ...text, version: nextVersion });
  } catch (error) {
    const conflict = error instanceof Error &&
      ["PreconditionFailed", "ConditionalRequestConflict"].includes(error.name);
    return new NextResponse(null, { status: conflict ? 409 : 503 });
  }
}

export { handle as GET, handle as PUT };

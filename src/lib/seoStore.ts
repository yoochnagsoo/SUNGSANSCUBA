import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { s3Client, s3GalleryBucket } from "@/lib/aws/s3";
import { renderSeo, seoDefaults, validSeo, type SeoPath, type SeoText } from "./seo";
import { siteUrl } from "./site";

function location(path: SeoPath) {
  return { Bucket: s3GalleryBucket, Key: `site-settings/seo/${path.slice(1) || "home"}.json` };
}

export async function readSeo(path: SeoPath) {
  const { title, description } = seoDefaults[path];
  try {
    const result = await s3Client.send(new GetObjectCommand(location(path)));
    const overrides = JSON.parse(await result.Body!.transformToString());
    const text = { title: overrides.title ?? title, description: overrides.description ?? description };
    if (!validSeo(text)) throw new Error("Invalid SEO data");
    return { ...text, version: result.ETag };
  } catch (error) {
    if (error instanceof Error && error.name === "NoSuchKey") {
      return { title, description, version: "" };
    }
    throw error;
  }
}

export async function saveSeo(path: SeoPath, text: SeoText, version: string) {
  const defaults = seoDefaults[path];
  const result = await s3Client.send(new PutObjectCommand({
    ...location(path),
    ...(version ? { IfMatch: version } : { IfNoneMatch: "*" }),
    ContentType: "application/json",
    CacheControl: "no-store",
    Body: JSON.stringify({
      title: text.title === defaults.title ? undefined : text.title,
      description: text.description === defaults.description ? undefined : text.description,
    }),
  }));
  return result.ETag;
}

export async function loadMetadata(path: SeoPath) {
  const text = await readSeo(path).catch(() => {
    console.error("SEO 설정 조회 실패", path);
    return seoDefaults[path];
  });
  return {
    title: renderSeo(text.title),
    description: renderSeo(text.description),
    alternates: { canonical: siteUrl + path },
  };
}

const TODAY = new Date().toISOString().slice(0, 10);

type NetlifyContext = { next: () => Promise<Response> };

export default async (_request: Request, context: NetlifyContext) => {
  const res = await context.next();
  if (res.status !== 200) return res;

  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.includes("xml")) return res;

  const body = await res.text();
  const updated = body.replace(/(<lastmod>)[^<]+(<\/lastmod>)/g, `$1${TODAY}$2`);

  const headers = new Headers(res.headers);
  headers.set("cache-control", "no-store");

  return new Response(updated, { status: 200, headers });
};

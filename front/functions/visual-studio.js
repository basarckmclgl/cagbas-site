const STUDIO_URL = "https://ed7ab219.cagbas-site.pages.dev/ai-studio";

export async function onRequest({ request }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const upstream = await fetch(STUDIO_URL, {
    method: request.method,
    headers: { "Accept": request.headers.get("Accept") || "text/html" },
    redirect: "follow"
  });

  const headers = new Headers(upstream.headers);
  // The original editor sets X-Frame-Options: SAMEORIGIN on its own
  // deployment hostname. Remove that one header so the unchanged editor
  // can be displayed inside the main site's same-origin iframe.
  headers.delete("X-Frame-Options");
  const csp = headers.get("Content-Security-Policy");
  if (csp && /frame-ancestors/i.test(csp)) {
    const next = csp.split(";").filter(rule => !/^\s*frame-ancestors\b/i.test(rule)).join(";").trim();
    if (next) headers.set("Content-Security-Policy", next);
    else headers.delete("Content-Security-Policy");
  }
  headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers
  });
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    const type = response.headers.get("content-type") || "";
    if (request.method !== "GET" || !response.ok || !type.includes("text/html")) return response;
    if (url.pathname.startsWith("/panel") || url.pathname.startsWith("/admin") || url.pathname.startsWith("/api")) return response;
    return new HTMLRewriter()
      .on("body", { element(element) {
        element.append('<script src="/assets/cagbas-assistant.js" defer></script>', { html: true });
      }})
      .transform(response);
  }
};
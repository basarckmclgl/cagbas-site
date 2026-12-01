export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    if (request.method !== "GET" || !response.ok ||
        !/^text\\/html/i.test(response.headers.get("content-type") || "")) return response;
    if (/^\\/(panel|admin|api)(\\/|$)/i.test(url.pathname)) return response;
    return new HTMLRewriter()
      .on("body", { element(element) {
        element.append('<script src="/assets/cagbas-assistant.js" defer></script>', { html: true });
      }})
      .transform(response);
  }
};
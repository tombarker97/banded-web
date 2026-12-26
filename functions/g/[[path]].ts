// Cloudflare Pages Function — proxies /g/* to the Banded backend on Railway.
//
// Gig invite pages (banded.uk/g/{token}) and their preview images
// (banded.uk/g/{token}/og.png) are rendered by the backend, exactly like the
// profile pages under /u/*. See functions/u/[[path]].ts for why this is a
// 200 rewrite and not a redirect.

const ORIGIN = "https://api.banded.uk";

export const onRequest: PagesFunction = async ({ request }) => {
  const incoming = new URL(request.url);
  const target = ORIGIN + incoming.pathname + incoming.search;
  return fetch(new Request(target, request));
};

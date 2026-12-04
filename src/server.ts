import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { openAsBlob } from "node:fs";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function preventStaleHtml(response: Response): Response {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) return response;

  const headers = new Headers(response.headers);
  // A document contains hashed asset URLs. If a mobile browser or an in-app
  // webview keeps an old document after a deployment, those old assets may no
  // longer exist and the page is rendered as unstyled HTML. Do not store HTML;
  // hashed /assets files remain safely cacheable for a year by Nitro.
  headers.set("cache-control", "no-store, no-cache, must-revalidate, max-age=0");
  headers.set("pragma", "no-cache");
  headers.set("expires", "0");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

async function serveBaseDirectionsVideo(request: Request) {
  const file = await openAsBlob(
    import.meta.env.DEV ? "public/kak-dobratsya-do-bazy.mp4" : ".output/public/kak-dobratsya-do-bazy.mp4",
    { type: "video/mp4" },
  );
  const headers = new Headers({ "content-type": file.type, "accept-ranges": "bytes" });
  const range = request.method === "GET" && /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, file.size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), file.size - 1) : file.size - 1;
    if (start > end) {
      headers.set("content-range", `bytes */${file.size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set("content-range", `bytes ${start}-${end}/${file.size}`);
    headers.set("content-length", String(end - start + 1));
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  }
  headers.set("content-length", String(file.size));
  return new Response(request.method === "HEAD" ? null : file, { headers });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      if (
        (request.method === "GET" || request.method === "HEAD") &&
        new URL(request.url).pathname === "/media/kak-dobratsya-do-bazy.mp4"
      ) {
        return await serveBaseDirectionsVideo(request);
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return preventStaleHtml(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return preventStaleHtml(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};

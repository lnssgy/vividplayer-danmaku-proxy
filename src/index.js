// Vivid Player 用的弹弹play 兼容弹幕 API 代理（Cloudflare Worker）
// 需要的环境变量/机密：
//   APP_ID      = 弹弹play 开发者中心申请到的 AppId
//   APP_SECRET  = 弹弹play 开发者中心申请到的 AppSecret
//   TOKEN       = 你自己设定的随机字符串，用来保护这个代理
// Vivid Player 的 API 地址填写：
//   https://<你的worker域名>/<TOKEN>
// 不要带 /api/v2，Vivid Player 会自动拼接接口路径。

const UPSTREAM = "https://api.dandanplay.net";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const prefix = `/${env.TOKEN}`;

    if (!url.pathname.startsWith(`${prefix}/`)) {
      return new Response("Not Found", { status: 404 });
    }

    const upstreamPath = url.pathname.slice(prefix.length);
    if (!upstreamPath.startsWith("/api/v2/")) {
      return new Response("Not Found", { status: 404 });
    }

    const headers = new Headers();
    headers.set("X-AppId", env.APP_ID);
    headers.set("X-AppSecret", env.APP_SECRET);
    headers.set("Accept", "application/json");

    const init = {
      method: request.method,
      headers,
      redirect: "manual",
    };

    if (request.method !== "GET" && request.method !== "HEAD") {
      const contentType = request.headers.get("Content-Type");
      if (contentType) headers.set("Content-Type", contentType);
      init.body = await request.arrayBuffer();
    }

    const upstream = await fetch(`${UPSTREAM}${upstreamPath}${url.search}`, init);
    const outHeaders = new Headers(upstream.headers);
    outHeaders.set("Access-Control-Allow-Origin", "*");

    return new Response(upstream.body, {
      status: upstream.status,
      headers: outHeaders,
    });
  },
};

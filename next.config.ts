import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

/* RSS 를 지금 쪽 내용으로 새로 쓴다 — 2026-12-27
   사이트를 만드는 곳이 `npx next build` 로 돌아 package.json 의 postbuild 가 불리지 않는다.
   그래서 만들기가 끝날 때(본체 프로세스가 0 으로 끝날 때 한 번) 여기서 부른다. 고장 나도 사이트 만들기는 그대로 간다. */
if (process.argv[2] === "build" && /[\\/]next(\.js)?$/.test(process.argv[1] || "")) {
  process.once("exit", (code) => {
    if (code || !existsSync("out/index.html")) return;
    try {
      execFileSync(process.execPath, ["scripts/rss-from-out.mjs", "out"], { stdio: "inherit" });
    } catch {}
  });
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  /* ★ 2026-08-31 — 사이트맵은 슬래시형(/access-7/)인데 서버가 308 로 슬래시를 떼어내
     사이트맵 89개 중 74개가 리디렉션이었다. 수집 예산만 버리고 색인이 안 된다.
     슬래시 쪽을 정본으로 삼는다. */
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

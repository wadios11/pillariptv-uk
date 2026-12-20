import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "4e3daa2f028c6ec19aa61261c6f7db52",
  worker: defineWorker({
    name: "pillariptv-uk",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-20",
    workersDev: true,
    domains: [
      { hostname: "pillariptv.uk", production: true, previews: false },
      { hostname: "www.pillariptv.uk", production: true, previews: false },
    ],
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      EMAIL: bindings.sendEmail({
        destinationAddress: "zulachiads1@gmail.com",
      }),
    },
  }),
});

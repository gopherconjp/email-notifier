import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "email-notifier",
    compatibilityDate: "2026-07-30",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/index.ts",
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
      logs: {
        enabled: true,
      },
      traces: {
        enabled: true,
      },
    },
  },
});

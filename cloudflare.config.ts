import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "spensadahub",
    compatibilityDate: "2026-12-23",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/server/index.ts",
    observability: {
      enabled: true,
      headSamplingRate: 1,
    },
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    triggers: [
      triggers.scheduled({
        schedule: "0 0 * * *",
      }),
    ],
    env: {
      APP_NAME: bindings.text("SPENSADA HUB"),
      SCHOOL_NAME: bindings.text("SMP Negeri 1 Dawe Kudus"),
      TIMEZONE: bindings.text("Asia/Jakarta"),
      ALLOWED_ORIGINS: bindings.text(""),
      DB: bindings.d1({
        name: "spensadahub-db",
        id: "11111111-1111-4111-8111-111111111111",
      }),
      BUCKET: bindings.r2({
        name: "spensadahub-assets",
      }),
    },
  },
});

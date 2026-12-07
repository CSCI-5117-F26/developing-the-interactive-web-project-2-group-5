import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    MONGO_MONGODB_URI: {},
    BETTER_AUTH_SECRET: {},
    BETTER_AUTH_URL: { public: true },
    R2_ACCOUNT_ID: {},
    R2_ACCESS_KEY_ID: {},
    R2_SECRET_ACCESS_KEY: {},
    R2_BUCKET: {},
    R2_PUBLIC_URL: { public: true }
});
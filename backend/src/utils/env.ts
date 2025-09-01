//to load and validate env

import "dotenv/config";

const required = ["PORT", "JWT_SECRET", "DATABASE_URL"] as const;
for (const key of required){
    if (!process.env[key]) {
    console.warn(`[env] Missing ${key} in environment`);
  }
}
export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 4000),
  JWT_SECRET: process.env.JWT_SECRET ?? "dev-secret",
};
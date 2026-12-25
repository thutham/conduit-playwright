import { requireEnv } from "./env";

export const user = {
  email: requireEnv("CONDUIT_EMAIL"),
  password: requireEnv("CONDUIT_PASSWORD"),
  username: requireEnv("CONDUIT_USERNAME"),
};

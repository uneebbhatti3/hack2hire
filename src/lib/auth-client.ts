import { emailOTPClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Same-origin, so no baseURL is needed. Used by client components.
export const authClient = createAuthClient({
  plugins: [emailOTPClient()],
});

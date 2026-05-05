"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

export default function Page() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const nextPath = searchParams.get("next") || "/";

      setIsLoading(true);
      await authClient.signIn.social({
        provider: "google",
        callbackURL: nextPath,
        errorCallbackURL: `/login?next=${encodeURIComponent(nextPath)}`,
      });
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <button
      className="w-full"
      disabled={isLoading}
      onClick={handleSignIn}
      type="button"
    >
      Continue with Google
    </button>
  );
}

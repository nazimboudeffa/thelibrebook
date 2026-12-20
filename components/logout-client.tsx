"use client";

import { signOut } from "next-auth/react";
import { useEffect } from "react";

export function LogoutClient() {
  useEffect(() => {
    void signOut({ callbackUrl: "/" });
  }, []);

  return <p className="medium">Logging out...</p>;
}

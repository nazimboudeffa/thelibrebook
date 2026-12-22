import Link from "next/link";
import type { ReactNode } from "react";
import { logoutAction } from "@/actions/auth";

export function TlbShell({ logged, children }: { logged: boolean; children: ReactNode }) {
  return (
    <div className="tlb">
      <div className="tlb-bar">
        <div className="tlb-bar-in">
          <span className="tlb-logo">
            <Link href="/">thelibrebook</Link>
          </span>
          <nav>
            <Link href="/">Accueil</Link>
            <Link href="/friends">Explorer</Link>
            {logged ? (
              <form action={logoutAction} style={{ display: "inline" }}>
                <button type="submit" className="tlb-logout">Se dÃ©connecter</button>
              </form>
            ) : (
              <Link href="/login">Se connecter</Link>
            )}
          </nav>
        </div>
      </div>
      {children}
      <div className="tlb-foot">
        <span>thelibrebook Â© 2026</span>
        <span>
          <Link href="/about">Ã€ propos</Link> Â· <Link href="/terms">Conditions</Link> Â·{" "}
          <Link href="/policy">ConfidentialitÃ©</Link>
        </span>
      </div>
    </div>
  );
}

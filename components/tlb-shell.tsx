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
                <button type="submit" className="tlb-logout">Se déconnecter</button>
              </form>
            ) : (
              <Link href="/login">Se connecter</Link>
            )}
          </nav>
        </div>
      </div>
      {children}
      <div className="tlb-foot">
        <span>thelibrebook © 2026</span>
        <span>
          <Link href="/about">À propos</Link> · <Link href="/terms">Conditions</Link> ·{" "}
          <Link href="/policy">Confidentialité</Link>
        </span>
      </div>
    </div>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { logoutAction } from "@/actions/auth";

export function TlbShell({ logged, children }: { logged: boolean; children: ReactNode }) {
  return (
    <div className="tlb">
      <div className="tlb-bar">
        <div className="tlb-bar-in">
          <span className="tlb-logo">the libre book</span>
          <nav>
            <Link href="/messages">Accueil</Link>
            <Link href="/profile">Profil</Link>
            <Link href="/friends">Amis</Link>
            <Link href="/messages">Messages</Link>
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
        <span>the libre book © 2026 · une expérience personnelle de codewithadu.de</span>
        <span>
          <Link href="/about">À propos</Link> · <Link href="/terms">Conditions</Link> ·{" "}
          <Link href="/policy">Confidentialité</Link>
        </span>
      </div>
    </div>
  );
}

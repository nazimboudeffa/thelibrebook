import Link from "next/link";

export function TlbLeftNavAbout() {
  return (
    <div className="tlb-nav">
      <h2>Navigation</h2>
      <div><Link href="/about">À propos</Link></div>
      <div><Link href="/terms">Conditions</Link></div>
      <div><Link href="/privacy">Confidentialité</Link></div>
    </div>
  );
}

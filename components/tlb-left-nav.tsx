import Link from "next/link";

export function TlbLeftNav() {
  return (
    <div className="tlb-nav">
      <h2>Navigation</h2>
      <div><Link href="/">Mon fil</Link></div>
      <div><Link href="/profile">Mon profil</Link></div>
      <div><Link href="/friends">Mes amis</Link></div>
    </div>
  );
}

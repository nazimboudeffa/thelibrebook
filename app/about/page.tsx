import { auth } from "@/auth";
import { TlbLeftNav } from "@/components/tlb-left-nav";
import { TlbLeftNavAbout } from "@/components/tlb-left-nav-about";
import { TlbShell } from "@/components/tlb-shell";

export default async function Page() {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);

  return (
    <TlbShell logged={logged}>
      <div className="tlb-page tlb-about-page">
        <div className="tlb-left">
          {logged ? <TlbLeftNav /> : <TlbLeftNavAbout />}
        </div>
        <main className="tlb-right tlb-about-content">
          <h1>About thelibrebook</h1>
          <p className="tlb-status">
            Un petit réseau social inspiré des débuts du web, simple et calme.
          </p>
          <p className="tlb-status">
            Ici, on publie peu : un message court par jour. Le fil ne garde que les 140
            derniers messages, puis les plus anciens disparaissent. Pas d&apos;algorithme
            opaque, pas de course à l&apos;attention — juste des nouvelles de personnes réelles.
          </p>
          <h2>Comment ça marche</h2>
          <div className="tlb-info">
            <div>1. Connecte-toi avec un lien magique reçu par email (pas de mot de passe).</div>
            <div>2. Écris un message de 140 caractères maximum.</div>
            <div>3. Suis jusqu&apos;à 7 profils pour garder un fil humain.</div>
          </div>
          <h2>Le projet</h2>
          <div className="tlb-info">
            <div><b>Règle</b> 140 caractères</div>
            <div><b>Rythme</b> 1 message / jour</div>
            <div><b>Réseau</b> 7 profils suivis</div>
            <div><b>Mémoire</b> 140 messages max</div>
          </div>
          <h2>Les personnes derrière</h2>
          <p>
            <a href="https://codewithadu.de">codewithadu.de</a>
          </p>
          <p>
            Port of the famous social network of the 2000&apos;s on shiny techs
          </p>
        </main>
      </div>
    </TlbShell>
  );
}

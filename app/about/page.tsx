import { auth } from "@/auth";
import { TlbLeftNav } from "@/components/tlb-left-nav";
import { TlbLoginPanel } from "@/components/tlb-login-panel";
import { TlbShell } from "@/components/tlb-shell";

export default async function Page() {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);

  return (
    <TlbShell logged={logged}>
      <div className="tlb-page tlb-about-page">
        <div className="tlb-left">
          {logged ? <TlbLeftNav /> : <TlbLoginPanel />}
        </div>
        <main className="tlb-right tlb-about-content">
          <h1>About thelibrebook</h1>
          <p>[ About ]</p>

          <h2>The Project</h2>
          <p>
            thelibrebook is an online directory that connects people through
            social networks.
          </p>

          <h2>The People</h2>
          <p>
            <a href="https://codewithadu.de">codewithadu.de</a>
          </p>
          <p>Port of the famous social network of the 2000&apos;s on shiny techs</p>
        </main>
      </div>
    </TlbShell>
  );
}

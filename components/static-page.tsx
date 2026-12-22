import { legacyContent } from "@/lib/legacy-content";
import { TlbShell } from "@/components/tlb-shell";
import { TlbLoginPanel } from "@/components/tlb-login-panel";
import { TlbLeftNav } from "@/components/tlb-left-nav";
import { auth } from "@/auth";

/** Page annexe pleine largeur, sans colonne de gauche ni login. */
export function LegacyContent({ name }: { name: string }) {
  return <div dangerouslySetInnerHTML={{ __html: legacyContent[name] ?? legacyContent.privacy }} />;
}

export async function StaticPage({ name }: { name: string }) {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);

  if (name === "contact") {
    return (
      <TlbShell logged={logged}>
        <div className="tlb-page">
          <div className="tlb-left">
            {logged ? <TlbLeftNav /> : <TlbLoginPanel />}
          </div>
          <main className="tlb-right tlb-static-page" aria-labelledby="contact-title">
            <div className="tlb-static-content">
              <header className="tlb-static-header">
                <p className="tlb-static-kicker">Nous écrire</p>
                <h1 id="contact-title">Contact</h1>
                <p>
                  Une question, une suggestion ou une école à ajouter au réseau ?
                  Retrouvez ici les meilleurs moyens de nous joindre.
                </p>
              </header>

              <div className="tlb-contact-grid">
                <section className="tlb-contact-card" aria-labelledby="school-title">
                  <h2 id="school-title">Suggérer une nouvelle école</h2>
                  <p>
                    Proposez une école à rejoindre. Vous pouvez nous laisser votre adresse
                    électronique pour être informé lorsqu’elle sera ajoutée.
                  </p>
                  <form className="tlb-contact-form" method="post" action="/contact">
                    <label>
                      Nouvelle école
                      <input className="tlb-contact-input" type="text" name="newschool" placeholder="Nom de l’établissement" />
                    </label>
                    <label>
                      Adresse électronique <span>(facultatif)</span>
                      <input className="tlb-contact-input" type="email" name="email" placeholder="vous@example.com" />
                    </label>
                    <button className="tlb-btn tlb-contact-submit" type="submit">Envoyer la suggestion</button>
                  </form>
                </section>

                <aside className="tlb-contact-card" aria-labelledby="email-title">
                  <h2 id="email-title">Nous contacter par courriel</h2>
                  <p>
                    Consultez d’abord notre <a href="/faq">FAQ</a>. Lorsque cela est possible,
                    écrivez depuis votre adresse universitaire afin de faciliter le suivi.
                  </p>
                  <dl className="tlb-contact-list">
                    <div>
                      <dt>Informations et assistance</dt>
                      <dd><a href="mailto:info@thelibrebook.com">info@thelibrebook.com</a></dd>
                    </div>
                    <div>
                      <dt>Suggestions et demandes</dt>
                      <dd><a href="mailto:requests@thelibrebook.com">requests@thelibrebook.com</a></dd>
                    </div>
                  </dl>
                </aside>
              </div>
            </div>
          </main>
        </div>
      </TlbShell>
    );
  }

  return (
    <TlbShell logged={logged}>
      <div className="tlb-page">
        <div className="tlb-left">
          {logged ? <TlbLeftNav /> : <TlbLoginPanel />}
        </div>
        <div className="tlb-right">
          <LegacyContent name={name} />
        </div>
      </div>
    </TlbShell>
  );
}

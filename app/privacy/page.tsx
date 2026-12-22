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
          <h1>Politique de confidentialité</h1>
          <p>Dernière mise à jour : 22 décembre 2026.</p>

          <h2>Qui est responsable</h2>
          <p>
            The Libre Book est une expérience personnelle de{" "}
            <a href="https://codewithadu.de">codewithadu.de</a>. Pour toute
            question sur vos données, vous pouvez nous contacter via{" "}
            <a href="https://codewithadu.de">codewithadu.de</a>.
          </p>

          <h2>Données collectées</h2>
          <p>Pour faire fonctionner le réseau, The Libre Book conserve uniquement :</p>
          <ul>
            <li>
              votre adresse email, qui sert à vous envoyer le lien magique de
              connexion — il n’y a pas de mot de passe ;
            </li>
            <li>
              votre profil : pseudo, nom affiché et les informations que vous
              renseignez (ville, école, centres d’intérêt) ;
            </li>
            <li>vos messages et commentaires, leurs dates, et vos likes ;</li>
            <li>vos abonnements : les profils que vous suivez, dans la limite de 7 ;</li>
            <li>
              un compteur par jour de publication, pour appliquer le quota
              quotidien de messages ;
            </li>
            <li>
              les jetons techniques de connexion : lien magique valable 10
              minutes et session de connexion.
            </li>
          </ul>
          <p>
            The Libre Book ne collecte ni numéro de téléphone, ni localisation,
            ni contacts, et ne dépose aucun cookie publicitaire ou de mesure
            d’audience. Le seul cookie utilisé est celui de votre session de
            connexion.
          </p>

          <h2>Ce qui est public</h2>
          <p>
            Votre profil, vos messages, vos commentaires et vos likes sont
            publics. Votre adresse email n’est jamais affichée publiquement.
          </p>

          <h2>Durée de conservation</h2>
          <p>
            Le fil oublie : le réseau conserve au maximum 140 messages par
            utilisateur actif, et les messages les plus anciens sont supprimés
            définitivement avec leurs commentaires et leurs likes, comme
            l’expliquent les <a href="/terms">conditions d’utilisation</a>. Vous
            pouvez aussi supprimer vos propres messages à tout moment.
          </p>
          <p>
            Votre compte et votre profil sont conservés tant que vous utilisez
            The Libre Book. Vous pouvez demander la suppression de votre compte
            et de vos données à tout moment via le contact ci-dessus ; la
            suppression est faite manuellement.
          </p>

          <h2>Partage des données</h2>
          <p>
            Vos données ne sont ni vendues, ni cédées, ni utilisées à des fins
            publicitaires. Elles transitent uniquement par les prestataires
            techniques nécessaires au fonctionnement du service : l’hébergement
            du site, la base de données et l’envoi des emails de connexion.
          </p>

          <h2>Vos droits</h2>
          <p>
            Conformément au Règlement général sur la protection des données
            (RGPD), vous pouvez demander l’accès à vos données, leur
            rectification, leur suppression ou leur portabilité, ainsi que vous
            opposer à leur traitement, en nous contactant via{" "}
            <a href="https://codewithadu.de">codewithadu.de</a>. Vous pouvez
            également saisir la CNIL si vous estimez que vos droits ne sont pas
            respectés.
          </p>

          <h2>Modifications</h2>
          <p>
            Cette politique peut évoluer avec le service. La date de dernière
            mise à jour figure en haut de cette page, et les changements
            importants seront signalés sur le site.
          </p>
        </main>
      </div>
    </TlbShell>
  );
}

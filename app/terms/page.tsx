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
          <h1>Conditions d’utilisation</h1>
          <p>
            The Libre Book est un petit réseau de messages courts : 140
            caractères, 1 message par jour, et un fil qui oublie. En utilisant
            The Libre Book, vous acceptez les règles ci-dessous.
          </p>

          <h2>Âge minimum</h2>
          <p>
            Vous devez avoir au moins 16 ans pour utiliser The Libre Book, ou
            l’âge requis dans votre pays s’il est plus élevé.
          </p>

          <h2>Votre compte</h2>
          <p>
            La connexion se fait par lien magique envoyé par e-mail, sans mot de
            passe. Vous pouvez modifier votre pseudo et les informations de
            votre profil à tout moment. Certains pseudos sont réservés (admin,
            login, profile, conditions, etc.) et ne peuvent pas être utilisés.
          </p>
          <p>
            La suppression du compte n’est pas proposée pour le moment. Vous
            pouvez en revanche supprimer vos messages et vos commentaires à
            tout moment, et retirer vos likes.
          </p>

          <h2>Quota quotidien</h2>
          <p>
            Chaque utilisateur peut publier 1 message par jour, qu’il s’agisse
            de posts ou de commentaires. Les deux partagent le même quota.
          </p>
          <p>
            Le quota se remet à zéro à minuit UTC, un seul horaire pour tout le
            monde — soit 1 h du matin en France l’hiver et 2 h l’été. Supprimer
            un message ne libère pas de place dans le quota quotidien.
          </p>

          <h2>140 caractères, texte uniquement</h2>
          <p>
            Les posts et les commentaires sont limités à 140 caractères, comptés
            en graphèmes pour bien gérer les emojis et les accents. Seul le
            texte est autorisé : pas d’images, de vidéos, d’audios ni de
            fichiers.
          </p>

          <h2>140 messages présents</h2>
          <p>
            Votre profil peut contenir 140 messages au maximum, posts et
            commentaires confondus. Ce sont les messages présents qui comptent :
            supprimer un ancien message libère une place pour un nouveau.
          </p>

          <h2>Le fil oublie</h2>
          <p>
            The Libre Book n’est pas une archive. Le fil garde au maximum 140
            messages par utilisateur actif — un utilisateur actif est quelqu’un
            qui a publié dans les 28 derniers jours. Au-delà, les messages les
            plus anciens sont supprimés définitivement, avec leurs commentaires
            et leurs likes. Tant que vous publiez, vos messages restent ; si
            vous partez longtemps, le fil finit par vous oublier. Écrivez pour
            aujourd’hui, dites l’essentiel.
          </p>

          <h2>Likes et abonnements</h2>
          <p>
            Vous pouvez mettre un seul like par post et le retirer à tout
            moment. Vous pouvez suivre jusqu’à 7 profils ; les messages des
            profils que vous suivez ne sont visibles que sur votre propre
            profil. Vous pouvez vous désabonner à tout moment.
          </p>

          <h2>Vos messages</h2>
          <p>
            Vous pouvez supprimer vos propres messages et commentaires à tout
            moment, mais vous ne pouvez pas les modifier. Supprimer un post
            supprime aussi ses commentaires et ses likes.
          </p>

          <h2>Contenus autorisés</h2>
          <p>
            Vous vous engagez à publier des contenus licites et respectueux :
            pas de harcèlement, d’insultes, de propos haineux, de spam ou de
            diffusion d’informations personnelles appartenant à autrui.
          </p>
        </main>
      </div>
    </TlbShell>
  );
}

import Link from "next/link";
import { sendMagicLinkAction } from "@/actions/auth";
import { MAX_USERS } from "@/lib/constants";

type Props = { sent?: string; error?: string };

export function TlbLoginPanel({ sent, error }: Props) {
  return (
    <section className="tlb-login-panel" aria-labelledby="login-title">
      <h2 id="login-title" className="tlb-login-title">Connexion</h2>
      <div className="tlb-login-body">
        <p className="tlb-login-intro">
          Bienvenue sur <strong>thelibrebook</strong>.
        </p>
        <p className="tlb-login-description">
          Pas de mot de passe : saisis ton email, on t&apos;envoie un lien magique.
        </p>

        <form className="tlb-login-form" action={sendMagicLinkAction}>
          <label htmlFor="login-email">Adresse email :</label>
          <input
            id="login-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="vous@exemple.com"
            required
          />
          <button className="tlb-btn" type="submit">Recevoir le lien</button>
        </form>

        {sent && (
          <p className="tlb-login-message" role="status">
            Lien magique envoyé. Vérifie ta boîte mail, et les spams.
          </p>
        )}
        {error === "max_users" && (
          <p className="tlb-login-message tlb-login-error" role="alert">
            Les inscriptions sont temporairement fermées : le nombre maximum de comptes ({MAX_USERS}) a été atteint.
          </p>
        )}
        {error && error !== "max_users" && (
          <p className="tlb-login-message tlb-login-error" role="alert">Impossible d&apos;envoyer le lien. Vérifie l&apos;email.</p>
        )}

        <p className="tlb-login-terms">
          En continuant, tu acceptes les <Link href="/terms">conditions</Link> et la{" "}
          <Link href="/privacy">politique de confidentialité</Link>.
        </p>
      </div>
    </section>
  );
}

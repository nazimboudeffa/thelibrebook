import Link from "next/link";
import { sendMagicLinkAction } from "@/actions/auth";
import { MAX_USERS } from "@/lib/constants";

type Props = { sent?: string; error?: string };

export function TlbLoginPanel({ sent, error }: Props) {
  return (
    <>
      <h2>Connexion</h2>
      <p className="tlb-status">
        Pas de mot de passe : saisis ton email, on t&apos;envoie un lien magique.
      </p>
      <form className="tlb-status-box" action={sendMagicLinkAction}>
        <div>Email :</div>
        <input
          type="email"
          name="email"
          placeholder="vous@exemple.com"
          required
          style={{ width: "92%" }}
        />
        <div className="tlb-quota">
          En continuant, tu acceptes les <Link href="/terms">conditions</Link> et la{" "}
          <Link href="/policy">politique de confidentialité</Link>.
        </div>
        <button className="tlb-btn" type="submit">Recevoir le lien</button>
      </form>

      {sent && (
        <p className="tlb-status">
          Lien magique envoyé. Vérifie ta boîte mail, et les spams.
        </p>
      )}
      {error === "max_users" && (
        <p className="tlb-status">
          Les inscriptions sont temporairement fermées : le nombre maximum de comptes ({MAX_USERS}) a été atteint.
        </p>
      )}
      {error && error !== "max_users" && (
        <p className="tlb-status">Impossible d&apos;envoyer le lien. Vérifie l&apos;email.</p>
      )}
    </>
  );
}

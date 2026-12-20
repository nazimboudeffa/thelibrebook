import Link from "next/link";
import { LegacyPanel, LegacyShell } from "@/components/legacy-shell";
import { sendMagicLinkAction } from "@/actions/auth";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ sent?: string; error?: string }>;
};

function LoginLeftPanel() {
  return (
    <table className="dashedtable" width="100%" cellSpacing="0" cellPadding="2">
      <tbody>
        <tr>
          <td align="right">
            <div style={{ textAlign: "center" }}>
              <p>
                <Link href="/">[ main ]</Link>
              </p>
              <p>
                <Link href="/login">[ login ]</Link>
              </p>
              <p>
                <Link href="/register">[ register ]</Link>
              </p>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default async function LoginPage({ searchParams }: Props) {
  const { sent, error } = await searchParams;

  return (
    <LegacyShell leftPanel={<LoginLeftPanel />}>
      <LegacyPanel title="Login">
        <p className="medium">
          Connexion par lien magique : saisissez votre email, nous vous envoyons un lien.
        </p>
        <form action={sendMagicLinkAction}>
          <table cellSpacing="0" cellPadding="2" border={0}>
            <tbody>
              <tr>
                <td>Email:</td>
                <td>
                  <input
                    placeholder="vous@exemple.com"
                    type="email"
                    className="inputtext"
                    name="email"
                    size={30}
                    required
                  />
                </td>
              </tr>
              <tr style={{ height: 7 }}>
                <td />
                <td />
              </tr>
            </tbody>
          </table>
          <input type="submit" value="Login" className="inputsubmit" name="submit" />
          &nbsp;&nbsp;
          <Link className="inputsubmit" href="/register">
            Register
          </Link>
        </form>
        <p>
          &nbsp;<br />
          If you have forgotten your password, click <Link href="/reset">here</Link> to reset it.
          <br />
          &nbsp;
        </p>
        {sent && (
          <p className="blue">Lien magique envoyé. Vérifiez votre boîte mail (et les spams).</p>
        )}
        {error && (
          <p className="medium">
            Impossible d&apos;envoyer le lien. Vérifiez l&apos;email et la configuration SMTP.
          </p>
        )}
      </LegacyPanel>
    </LegacyShell>
  );
}

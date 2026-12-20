import { LegacyShell } from "@/components/legacy-shell";
import { DefaultLeftPanel } from "@/components/left-panels";
import { sendMagicLinkAction } from "@/actions/auth";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ sent?: string; error?: string }> };

export default async function RegisterPage({ searchParams }: Props) {
  const { sent, error } = await searchParams;

  return (
    <LegacyShell leftPanel={<DefaultLeftPanel />}>
      <table className="bordertable" width="100%" cellSpacing={0} cellPadding={0} border={1}>
        <tbody>
          <tr>
            <td>
              <table width="100%" cellSpacing={0} cellPadding={2} border={0}>
                <tbody>
                  <tr>
                    <td className="white" style={{ backgroundColor: "#3B5998" }}>
                      Registration
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ textAlign: "center" }}>
                <table width="95%" cellSpacing={0} cellPadding={0} border={0}>
                  <tbody>
                    <tr>
                      <td>
                        <div style={{ textAlign: "center" }}>
                          <table width="90%" cellSpacing={0} cellPadding={0} border={0}>
                            <tbody>
                              <tr>
                                <td>
                                  &nbsp;<br />
                                  To register for thelibrebook.com, just fill in the fields below.
                                  You will receive a <b>magic link</b> by email: no password needed.
                                  <p />
                                  <div style={{ textAlign: "center" }}>
                                    <form action={sendMagicLinkAction}>
                                      <table cellSpacing={0} cellPadding={2} border={0}>
                                        <tbody>
                                          <tr>
                                            <td>Name:</td>
                                            <td>
                                              <input className="inputtext" type="text" name="name" size={30} />
                                            </td>
                                          </tr>
                                          <tr>
                                            <td>Status:</td>
                                            <td>
                                              <select className="inputtext" name="status" defaultValue="1">
                                                <option value="1">Student (Full-Time)</option>
                                                <option value="5">Grad Student</option>
                                                <option value="2">Alumnus/Alumna</option>
                                                <option value="3">Faculty</option>
                                                <option value="4">Staff</option>
                                              </select>
                                            </td>
                                          </tr>
                                          <tr>
                                            <td>Email: (school)</td>
                                            <td>
                                              <input
                                                className="inputtext"
                                                type="email"
                                                name="email"
                                                size={30}
                                                required
                                              />
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                      <p>
                                        <input type="submit" value="Register Now!" className="inputsubmit" />
                                      </p>
                                    </form>
                                  </div>
                                  {sent && (
                                    <p className="blue">
                                      Lien magique envoyé. Cliquez dessus pour finaliser l&apos;inscription.
                                    </p>
                                  )}
                                  {error && (
                                    <p className="medium">
                                      Impossible d&apos;envoyer le lien. Vérifiez la configuration SMTP.
                                    </p>
                                  )}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </LegacyShell>
  );
}

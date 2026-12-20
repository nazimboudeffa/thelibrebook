import Link from "next/link";
import { sendMagicLinkAction } from "@/actions/auth";

export function DefaultLeftPanel() {
  return (
    <>
      <table className="dashedtable" width="100%" cellSpacing="0" cellPadding="2">
        <tbody>
          <tr>
            <td align="right">
              <p />
              <form action={sendMagicLinkAction}>
                Email:
                <br />
                <input className="inputtext" type="email" name="email" size={20} required />
                <br />
                <span>Magic link by email</span>
                <br />
                <div style={{ textAlign: "center" }}>
                  <input className="inputsubmit" type="submit" value="login" />
                </div>
              </form>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export function LoggedLeftPanel({ unreadCount = 2 }: { unreadCount?: number }) {
  return (
    <>
      <table className="dashedtable" cellSpacing="0" cellPadding="0" width="100%">
        <tbody>
          <tr>
            <td align="left">
              <div style={{ textAlign: "center" }}>
                <div>
                  <form action="/search">
                    <input className="inputtext" name="name" type="text" style={{ width: 85 }} />
                    <br />quick&nbsp;search&nbsp;
                    <input type="submit" className="inputsubmit" style={{ width: 22 }} value="go" />
                  </form>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <br />
      <table className="dashedtable" cellSpacing={0} cellPadding={10} width="100%">
        <tbody>
          <tr>
            <td align="left">
              <p style={{ color: "#538ADC" }}>
                <Link href="/profile">My Profile</Link> [ <Link href="/edit_profile">edit</Link> ]
                <br />
                <Link href="/friends">My Friends</Link>
                <br />
                <Link href="/groups">My Groups</Link>
                <br />
                <Link href="/messages">My Messages</Link>{" "}
                {unreadCount > 0 && <b>{unreadCount}</b>}
                <br />
                <Link href="/account">My Account</Link>
                <br />
                <Link href="/privacy">My Privacy</Link>
                <br />
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

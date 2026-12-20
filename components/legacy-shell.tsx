import Link from "next/link";
import type { ReactNode } from "react";

type LegacyShellProps = {
  children: ReactNode;
  logged?: boolean;
  leftPanel?: ReactNode;
  footerLinks?: boolean;
};

export function LegacyMenu({ logged = false }: { logged?: boolean }) {
  const links = logged
    ? [
        { href: "/home", label: "home" },
        { href: "/search", label: "search" },
        { href: "/invite", label: "invite" },
        { href: "/logout", label: "logout" },
      ]
    : [
        { href: "/login", label: "login" },
        { href: "/register", label: "register" },
        { href: "/about", label: "about" },
        { href: "/faq", label: "faq" },
      ];

  return (
    <table width="100%" cellSpacing="0" cellPadding="4" border={0}>
      <tbody>
        <tr style={{ height: 21 }}>
          {links.map((link) => (
            <td
              key={link.label}
              style={{ backgroundColor: "#3B5998", verticalAlign: "bottom" }}
            >
              &nbsp;<Link className="menu" href={link.href}>
                {link.label}
              </Link>
            </td>
          ))}
          <td width="100%" style={{ backgroundColor: "#3B5998" }}>&nbsp;</td>
        </tr>
      </tbody>
    </table>
  );
}

export function LegacyFooter() {
  return (
    <p>
      <Link href="/about">about</Link>&nbsp;&nbsp;
      <Link href="/contact">contact</Link>&nbsp;&nbsp;
      <Link href="/jobs">jobs</Link>&nbsp;&nbsp;
      {/* <Link href="/faq">faq</Link>&nbsp;&nbsp; */}
      <Link href="/announce">announce</Link>&nbsp;&nbsp;
      <Link href="/media">advertise</Link>&nbsp;&nbsp;
      <Link href="/terms">terms</Link>&nbsp;&nbsp;
      <Link href="/policy">privacy</Link>&nbsp;&nbsp;<span title="ik">&nbsp;</span>&nbsp;&nbsp;
      <br />an open source project
      <br />
      Thelibrebook <span title="6ms">©</span> <span title="">20</span>
      <span title="360624">26</span>
      <br />
    </p>
  );
}

export function LegacyHeader({ logged = false }: { logged?: boolean }) {
  return (
    <table className="bottomborder" width="100%" cellSpacing="0" cellPadding="0" border={0}>
      <tbody>
        <tr>
          <td width="350" style={{ backgroundColor: "#3B5998" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-left.jpg" alt="Thelibrebook" />
          </td>
          <td>
            <table width="100%" cellSpacing="0" cellPadding="0" border={0}>
              <tbody>
                <tr>
                  <td>
                    <table width="100%" cellSpacing="0" cellPadding="0" border={0}>
                      <tbody>
                        <tr>
                          <td style={{ backgroundColor: "#3B5998" }}>
                            <Link href="/">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src="/images/logo-right.jpg"
                                style={{ border: 0 }}
                                alt="Thelibrebook"
                              />
                            </Link>
                          </td>
                          <td width="100%" style={{ backgroundColor: "#3B5998" }}>&nbsp;</td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td>
                    <LegacyMenu logged={logged} />
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export function LegacyShell({
  children,
  logged = false,
  leftPanel,
  footerLinks = true,
}: LegacyShellProps) {
  return (
    <div className="legacy-shell" style={{ textAlign: "center" }}>
      <table
        className="bordertable legacy-page"
        width="700"
        cellSpacing={0}
        cellPadding={0}
        border={0}
      >
        <tbody>
          <tr>
            <td>
              <LegacyHeader logged={logged} />
            </td>
          </tr>
          <tr>
            <td>
              <table width="100%" cellSpacing="0" cellPadding="2" border={0}>
                <tbody>
                  <tr>
                    <td style={{ verticalAlign: "top" }}>
                      <table width="105" cellSpacing="0" cellPadding="0" border={0}>
                        <tbody>
                          <tr>
                            <td>{leftPanel}</td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td width="595" style={{ verticalAlign: "top" }}>
                      {children}
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td>
              {footerLinks && (
                <div style={{ textAlign: "center" }}>
                  <LegacyFooter />
                  <br />
                </div>
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** Bloc titre bleu utilisé en haut de chaque panneau de contenu. */
export function LegacyPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <table className="bordertable" width="100%" cellSpacing="0" cellPadding="0" border={1}>
      <tbody>
        <tr>
          <td>
            <table width="100%" cellSpacing="0" cellPadding="2" border={0}>
              <tbody>
                <tr>
                  <td className="white" style={{ backgroundColor: "#3B5998" }}>{title}</td>
                </tr>
              </tbody>
            </table>
            <div style={{ textAlign: "center" }}>
              <p className="title">[ {title} ]</p>
              {children}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

import Link from "next/link";
import type { LegacyUser } from "@/lib/legacy-users";

function formatLegacyDate(value: string): string {
  const match = value.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (!match) return value;
  const [, day, month, year] = match;
  return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <td>{label}</td>
      <td>{value}</td>
    </tr>
  );
}

function SectionHeader({ label, edit }: { label: string; edit?: string }) {
  return (
    <tr>
      <td colSpan={2}>
        <b>{label}:</b>
      </td>
      <td align="right" style={{ color: "#538ae2" }}>
        {edit && <Link href={edit}>[ edit ]</Link>}
      </td>
    </tr>
  );
}

export function ProfileCard({ user, isMe }: { user: LegacyUser; isMe: boolean }) {
  return (
    <table cellSpacing={0} cellPadding={2} border={0} width="100%">
      <tbody>
        <tr>
          <td colSpan={2}>
            <table width="100%" cellSpacing={0} cellPadding={2} border={0}>
              <tbody>
                <tr>
                  <td className="white" style={{ backgroundColor: "#3B5998" }} colSpan={2}>
                    Information
                  </td>
                  <td align="right" className="white" style={{ backgroundColor: "#3B5998" }}>
                    {isMe && <Link className="menu" href="/edit_profile">[ edit ]</Link>}
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td>
            <table className="bordertable" cellSpacing={0} cellPadding={2} border={0} width="100%">
              <tbody>
                <tr>
                  <td>
                    <table cellSpacing={0} cellPadding={2} border={0}>
                      <tbody>
                        <SectionHeader label="Account Info" />
                        <Row label="Name:" value={user.name} />
                        <Row label="Member Since:" value={formatLegacyDate(user.member_since)} />
                        <Row label="Last Update:" value={formatLegacyDate(user.last_update)} />
                        <SectionHeader label="Basic Info" edit="/edit_profile?s=basic" />
                        <tr>
                          <td>School:</td>
                          <td>
                            <Link href={`/search?school=${encodeURIComponent(user.school)}`}>
                              {user.school}
                            </Link>
                          </td>
                        </tr>
                        <Row label="Status:" value={user.status} />
                        <Row label="Sex:" value={user.sex} />
                        <Row label="Birthday:" value={formatLegacyDate(user.birthday)} />
                        <Row label="Home Town:" value={user.home_town} />
                        <Row label="Highschool:" value={user.high_school} />
                        <SectionHeader label="Contact Info" edit="/edit_profile?s=contact" />
                        <Row label="Email:" value={user.email} />
                        <Row label="Screenname:" value={user.screenname} />
                        <Row label="Mobile:" value={user.mobile} />
                        <SectionHeader label="Personal Info" edit="/edit_profile?s=personal" />
                        <Row label="Looking For:" value={user.looking_for} />
                        <Row label="Interested In:" value={user.interested_in} />
                        <Row label="Relationship Status:" value={user.relationship} />
                        <Row label="Political Views:" value={user.political_view} />
                        <Row label="Interests:" value={user.interests} />
                        <Row label="Music:" value={user.favourite_music} />
                      </tbody>
                    </table>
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

function PicturePanel({ user }: { user: LegacyUser }) {
  return (
    <>
      <table className="bordertable" cellSpacing={0} cellPadding={0} width="100%">
        <tbody>
          <tr>
            <td>
              <table cellSpacing={0} cellPadding={2} border={0} width="100%">
                <tbody>
                  <tr>
                    <td className="white" style={{ backgroundColor: "#3B5998" }} colSpan={2}>
                      Picture
                    </td>
                    <td align="right" className="white" style={{ backgroundColor: "#3B5998" }}>
                      <Link className="menu" href="/edit_picture">[ edit ]</Link>
                    </td>
                  </tr>
                </tbody>
              </table>
              <br />
              <div style={{ textAlign: "center" }}>
                <table cellSpacing={0} cellPadding={2} border={0} width="95%">
                  <tbody>
                    <tr>
                      <td align="center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/images/${user.picture}`} alt={user.name} />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <br />
    </>
  );
}

function SideActions({ isMe, school }: { isMe: boolean; school: string }) {
  if (!isMe) {
    return (
      <>
        <table className="bordertable" cellSpacing={0} cellPadding={2} width="100%">
          <tbody>
            <tr>
              <td className="white" style={{ backgroundColor: "#3B5998" }}>Add to friends</td>
            </tr>
            <tr>
              <td><Link href="/messages">Send message</Link></td>
            </tr>
            <tr>
              <td><Link href="/poke">Poke</Link></td>
            </tr>
          </tbody>
        </table>
        <br />
      </>
    );
  }

  return (
    <>
      <table className="bordertable" cellSpacing={0} cellPadding={0} width="100%">
        <tbody>
          <tr>
            <td>
              <table className="bottomborder" cellSpacing={0} cellPadding={2} border={0} width="100%">
                <tbody>
                  <tr><td><Link href="/friends">View My Friends</Link></td></tr>
                </tbody>
              </table>
              <table className="bottomborder" cellSpacing={0} cellPadding={2} border={0} width="100%">
                <tbody>
                  <tr><td><Link href="/edit_profile">Edit your profile</Link></td></tr>
                </tbody>
              </table>
              <table className="bottomborder" cellSpacing={0} cellPadding={2} border={0} width="100%">
                <tbody>
                  <tr><td><Link href="/account">My account preferences</Link></td></tr>
                </tbody>
              </table>
              <table cellSpacing={0} cellPadding={2} border={0} width="100%">
                <tbody>
                  <tr><td><Link href="/privacy">My privacy preferences</Link></td></tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
      <br />
      <table className="bordertable" cellSpacing={0} cellPadding={0} width="100%">
        <tbody>
          <tr>
            <td>
              <table cellSpacing={0} cellPadding={2} border={0} width="100%">
                <tbody>
                  <tr><td className="white" style={{ backgroundColor: "#3B5998" }}>Friends at {school}</td></tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
      <br />
    </>
  );
}

export function ProfileLayout({ user, isMe }: { user: LegacyUser; isMe: boolean }) {
  return (
    <table className="bordertable" width="100%" cellSpacing={0} cellPadding={0} border={1}>
      <tbody>
        <tr>
          <td>
            <table width="100%" cellSpacing={0} cellPadding={2} border={0}>
              <tbody>
                <tr>
                  <td className="white" style={{ backgroundColor: "#3B5998" }}>
                    {isMe ? "Profile (This is you)" : user.name}
                  </td>
                </tr>
              </tbody>
            </table>
            <table width="100%" cellSpacing={2} cellPadding={2} border={0}>
              <tbody>
                <tr>
                  <td style={{ verticalAlign: "top" }}>
                    <PicturePanel user={user} />
                    <SideActions isMe={isMe} school={user.school} />
                  </td>
                  <td>
                    <ProfileCard user={user} isMe={isMe} />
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

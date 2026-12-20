import Link from "next/link";
import { LegacyShell } from "@/components/legacy-shell";
import { DefaultLeftPanel } from "@/components/left-panels";
import { searchUsers } from "@/lib/search";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ query?: string; school?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { query = "", school = "" } = await searchParams;
  const hasSearch = Boolean(query.trim() || school.trim());
  const results = hasSearch ? await searchUsers(query, school) : [];

  return (
    <LegacyShell leftPanel={<DefaultLeftPanel />}>
      <table className="bordertable" width="100%" cellSpacing={0} cellPadding={0} border={1}>
        <tbody>
          <tr>
            <td className="white" style={{ backgroundColor: "#3B5998" }}>
              {hasSearch ? "Search Results" : "Search"}
            </td>
          </tr>
          <tr>
            <td>
              <div style={{ textAlign: "center" }}>
                <form action="/search">
                  <input className="inputtext" name="query" type="text" defaultValue={query} />
                  <input type="submit" className="inputsubmit" value="go" />
                </form>
                {hasSearch && (
                  <>
                    <p className="medium">
                      <b>Search Results for {school ? "school" : "query"} :</b>{" "}
                      {school || query}
                    </p>
                    {results.length === 0 && <p className="medium">Aucun résultat.</p>}
                    {results.map((user) => (
                      <table
                        key={user.id}
                        className="bordertable"
                        cellSpacing={0}
                        cellPadding={2}
                        border={0}
                        width="100%"
                      >
                        <tbody>
                          <tr>
                            <td>
                              <Link href={`/profile/${user.id}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={`/images/${user.picture}`}
                                  width={50}
                                  alt=""
                                  style={{ verticalAlign: "middle", marginRight: 8 }}
                                />
                              </Link>
                              <Link href={`/profile/${user.id}`} className="larger-a">
                                {user.name}
                              </Link>
                              <span className="medium"> — {user.school}</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    ))}
                  </>
                )}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </LegacyShell>
  );
}

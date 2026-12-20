// Génère les routes Next.js correspondant aux pages statiques de 2005.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const pages = {
  about: "about",
  announce: "announce",
  contact: "contact",
  faq: "faq",
  jobs: "jobs",
  media: "media",
  policy: "policy",
  privacy: "privacy",
  terms: "terms",
  // Ces sept pages étaient byte-pour-byte identiques en 2005.
  account: "privacy",
  edit_picture: "privacy",
  edit_profile: "privacy",
  friends: "privacy",
  groups: "privacy",
  invite: "privacy",
};

for (const [route, content] of Object.entries(pages)) {
  const dir = join(root, "app", route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "page.tsx"),
    `import { StaticPage } from "@/components/static-page";\n\nexport default function Page() {\n  return <StaticPage name="${content}" />;\n}\n`,
    "utf8",
  );
}

console.log(`${Object.keys(pages).length} routes statiques générées.`);

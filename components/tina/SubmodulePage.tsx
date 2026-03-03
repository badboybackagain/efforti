import SubmodulePageClient from "@/components/tina/SubmodulePageClient";
import { getSubmoduleData } from "@/lib/tina/submodule";
import fs from "node:fs/promises";
import path from "node:path";

type SubmodulePageProps = {
  collection: string;
  relativePath: string;
  howWorksFirst?: boolean;
};

const getOutcomesTitle = async (relativePath: string) => {
  const slug = relativePath.replace(/\.json$/i, "");
  const contentDir = path.join(process.cwd(), "content");

  try {
    const entries = await fs.readdir(contentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const indexPath = path.join(contentDir, entry.name, "index.json");
      try {
        const raw = await fs.readFile(indexPath, "utf-8");
        const data = JSON.parse(raw);
        const items = data?.features?.items ?? [];
        for (const item of items) {
          const route = typeof item?.route === "string" ? item.route : "";
          const title = typeof item?.title === "string" ? item.title : "";
          const routeSlug = route.split("/").filter(Boolean).pop();
          if (routeSlug === slug && title) {
            return title;
          }
        }
      } catch {
        continue;
      }
    }
  } catch {
    return null;
  }

  return null;
};

export default async function SubmodulePage({
  collection,
  relativePath,
  howWorksFirst = false,
}: SubmodulePageProps) {
  const { data, query, variables } = await getSubmoduleData(
    collection,
    relativePath,
  );
  const outcomesTitle = await getOutcomesTitle(relativePath);

  return (
    <SubmodulePageClient
      data={data}
      query={query}
      variables={variables}
      howWorksFirst={howWorksFirst}
      outcomesTitle={outcomesTitle ?? undefined}
    />
  );
}

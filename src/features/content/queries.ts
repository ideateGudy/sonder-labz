import "server-only";
import { eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { contentBlocks } from "@/lib/db/schema";
import { contentSchemas, type SectionKey, type SectionData } from "./schemas";
import { defaults } from "./defaults";

export async function getContent<K extends SectionKey>(key: K): Promise<SectionData<K>> {
  if (!db) {
    return defaults[key];
  }

  try {
    const [row] = await db
      .select()
      .from(contentBlocks)
      .where(eq(contentBlocks.sectionKey, key));

    if (!row || !row.data) {
      return defaults[key];
    }

    const parsed = contentSchemas[key].safeParse(row.data);
    return (parsed.success ? parsed.data : defaults[key]) as SectionData<K>;
  } catch (err) {
    console.error(`Failed to fetch content block [${key}]:`, err);
    return defaults[key];
  }
}

export async function getContents<const K extends readonly SectionKey[]>(
  keys: K
): Promise<{ [P in K[number]]: SectionData<P> }> {
  const result = {} as { [P in K[number]]: SectionData<P> };
  for (const key of keys) {
    result[key as K[number]] = defaults[key] as SectionData<K[number]>;
  }

  if (!db || keys.length === 0) {
    return result;
  }

  try {
    const rows = await db
      .select()
      .from(contentBlocks)
      .where(inArray(contentBlocks.sectionKey, [...keys]));

    for (const row of rows) {
      const key = row.sectionKey as K[number];
      if (!(key in contentSchemas) || !row.data) continue;
      const parsed = contentSchemas[key].safeParse(row.data);
      if (parsed.success) {
        result[key] = parsed.data as SectionData<K[number]>;
      }
    }

    return result;
  } catch (err) {
    console.error("Failed to fetch batched content blocks:", err);
    return result;
  }
}

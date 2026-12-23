"use client";

import { useState } from "react";
import { IntentLink } from "@/components/hive/IntentLink";

type Article = { slug: string; title: string; subtitle: string; date: string };

const words = (s: string) => new Set(s.toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+/g) ?? []);

/** A subtitle that only restates the title adds a second copy of the same line. */
function restatesTitle(title: string, subtitle: string) {
  const t = words(title);
  const s = words(subtitle);
  if (!s.size) return true;
  let shared = 0;
  s.forEach((w) => t.has(w) && shared++);
  return shared / Math.min(t.size, s.size) >= 0.8;
}

export function WritingIndex({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const visible = articles.filter((a) =>
    `${a.title} ${a.subtitle}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <p className="min-search">
        <label className="min-mono">
          Search the archive{" "}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search essays"
          />
        </label>
      </p>
      <p role="status" className="min-status min-mono">
        {visible.length} of {articles.length} essays
      </p>
      {visible.length === 0 ? (
        <>
          <h2 className="min-h2">No writing matches those filters.</h2>
          <button type="button" className="min-btn" onClick={() => setQuery("")}>
            Show all essays
          </button>
        </>
      ) : (
        <ul className="min-rows">
          {visible.map((a) => (
            <li key={a.slug} className="essay-card">
              <span className="min-year">
                {new Date(a.date).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </span>
              <span>
                <strong>{a.title}</strong>
                {restatesTitle(a.title, a.subtitle) ? null : <p>{a.subtitle}</p>}
                <IntentLink href={`/writing/${a.slug}`} className="essay-link">
                  Read                </IntentLink>
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

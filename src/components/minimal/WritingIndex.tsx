"use client";

import { useState } from "react";
import { IntentLink } from "@/components/hive/IntentLink";

type Article = { slug: string; title: string; subtitle: string; date: string };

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
                <p>{a.subtitle}</p>
                <IntentLink href={`/writing/${a.slug}`} className="essay-link">
                  Read ↗
                </IntentLink>
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

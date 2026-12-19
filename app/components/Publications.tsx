"use client";

import { useMemo, useState } from "react";
import { ME, type Pub, type PubKind } from "../data";

const tabs: { key: PubKind | "All"; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Conference", label: "Conference papers" },
  { key: "Book", label: "Books" },
  { key: "Chapter", label: "Book chapter" },
  { key: "Journal", label: "Journal" },
];

function Authors({ text }: { text: string }) {
  const i = text.indexOf(ME);
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <strong>{ME}</strong>
      {text.slice(i + ME.length)}
    </>
  );
}

export default function Publications({ items }: { items: Pub[] }) {
  const [tab, setTab] = useState<PubKind | "All">("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: items.length };
    for (const p of items) c[p.kind] = (c[p.kind] ?? 0) + 1;
    return c;
  }, [items]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((p) => tab === "All" || p.kind === tab)
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.venue.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          String(p.year).includes(q),
      )
      .sort((a, b) => b.year - a.year);
  }, [items, tab, query]);

  return (
    <div>
      <div className="pub-controls">
        <div role="tablist" aria-label="Publication type" className="tabs">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={tab === t.key}
              className="tab"
              onClick={() => setTab(t.key)}
            >
              {t.label} <span className="tab-count">{counts[t.key] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">Search publications</span>
          <input
            type="search"
            placeholder="Search title, venue, author or year"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <p className="pub-status" aria-live="polite">
        {shown.length === 0
          ? "No publications match. Clear the search or pick another type."
          : `Showing ${shown.length} of ${items.length}`}
      </p>

      <ol className="pub-list">
        {shown.map((p) => (
          <li key={p.id} className="pub">
            <span className="pub-year">{p.year}</span>
            <div>
              <h3 className="pub-title">{p.title}</h3>
              <p className="pub-authors">
                <Authors text={p.authors} />
              </p>
              <p className="pub-venue">
                {p.venue}
                {p.detail ? `. ${p.detail}` : ""}
              </p>
              {(p.doi || p.link) && (
                <a
                  className="pub-link"
                  href={p.doi ? `https://doi.org/${p.doi}` : p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.doi ? `DOI ${p.doi}` : "View on publisher site"}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

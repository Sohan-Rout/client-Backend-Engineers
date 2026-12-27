"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";
import { NavArt, type ArtName } from "@/modules/components/common/navbar/block-art";
import TurningArrow from "@/modules/components/common/turning-arrow";

export type SearchEntry = { kind: string; title: string; href: string; words: string };

const OPEN = "be:search";

/** Opens the search box from anywhere on the page. */
export function openSearch() {
  window.dispatchEvent(new Event(OPEN));
}

// The same block art as the navbar menus. Shelf PDFs fall back to the book.
const ART: Record<string, ArtName> = {
  Lesson: "canvas",
  Video: "watch",
  "Deep dive": "deepdive",
  "Case study": "architecture",
  Project: "build",
  Glossary: "concepts",
  Tool: "happened",
  Page: "cloud",
};

const starters: SearchEntry[] = [
  { kind: "Lesson", title: "What is a server, really?", href: "/topics/what-is-a-server", words: "" },
  { kind: "Lesson", title: "Node.js event loop", href: "/topics/nodejs-event-loop", words: "" },
  { kind: "Project", title: "Build a rate limiter", href: "/build/rate-limiter", words: "" },
  { kind: "Tool", title: "What Just Happened", href: "/happened", words: "" },
];

/** Title matches beat keyword matches, and every typed word has to appear. */
function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const typed = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (typed.length === 0) return starters;
  const whole = typed.join(" ");
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const all = `${title} ${entry.kind} ${entry.words}`.toLowerCase();
      if (!typed.every((word) => all.includes(word))) return null;
      const score = title.startsWith(whole)
        ? 4
        : title.includes(whole)
          ? 3
          : typed.every((word) => title.includes(word))
            ? 2
            : 1;
      return { entry, score };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((hit) => hit.entry);
}

/** One search for the whole site. Press / or Ctrl+K anywhere. */
export default function SiteSearch() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(0);
  const loading = useRef(false);

  useEffect(() => {
    function open() {
      if (!dialog.current || dialog.current.open) return;
      dialog.current.showModal();
      input.current?.select();
      if (loading.current) return;
      loading.current = true;
      setFailed(false);
      fetch("/search-index.json")
        .then((response) => (response.ok ? response.json() : Promise.reject(new Error("search index"))))
        .then(setEntries)
        .catch(() => {
          loading.current = false; // Try again the next time it opens.
          setFailed(true);
        });
    }
    function onKey(event: KeyboardEvent) {
      const typing =
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey;
      if (!shortcut && !slash) return;
      event.preventDefault();
      open();
    }
    window.addEventListener(OPEN, open);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN, open);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const results = search(entries ?? [], query);
  const current = Math.min(picked, Math.max(0, results.length - 1));
  const waiting = query.trim() !== "" && entries === null;

  function go(entry: SearchEntry) {
    trackEvent("search_pick", { href: entry.href, query: query.slice(0, 80) });
    dialog.current?.close();
    router.push(entry.href);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Search the site"
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      className="mx-auto mt-[8dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl bg-white p-0 text-black shadow-[0_24px_64px_rgb(0_0_0/0.24)] transition-[opacity,translate] duration-300 ease-out backdrop:bg-black/40 backdrop:backdrop-blur-sm motion-reduce:transition-none sm:mt-[12dvh] starting:open:-translate-y-2 starting:open:opacity-0"
    >
      <div className="p-3 pb-0">
        <div className="flex items-center gap-3.5 rounded-xl bg-background pl-5 pr-2 text-[#ff4d00] [&_svg]:size-5">
          <SearchIcon />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="site-search-results"
            aria-activedescendant={results.length > 0 ? `site-search-${current}` : undefined}
            aria-label="Search lessons, videos and tools"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search lessons, videos, tools"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPicked(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const step = event.key === "ArrowDown" ? 1 : -1;
                if (results.length > 0) {
                  const next = (current + step + results.length) % results.length;
                  setPicked(next);
                  document.getElementById(`site-search-${next}`)?.scrollIntoView({ block: "nearest" });
                }
              } else if (event.key === "Enter" && results[current] && !waiting) {
                event.preventDefault();
                go(results[current]);
              }
            }}
            className="h-16 min-w-0 flex-1 bg-transparent text-lg font-medium text-black caret-[#ff4d00] outline-none placeholder:text-black/60"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close search"
            className="group grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-black text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true" className="transition-transform duration-300 ease-in-out group-hover:rotate-90 motion-reduce:transition-none">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>
      {query.trim() === "" && (
        <p className="px-6 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">Start here</p>
      )}
      <ul id="site-search-results" role="listbox" aria-label="Results" className="max-h-[58dvh] overflow-y-auto overscroll-contain p-3">
        {!waiting &&
          results.map((entry, index) => (
            <li
              key={entry.href}
              id={`site-search-${index}`}
              role="option"
              aria-selected={index === current}
              onMouseMove={() => index !== current && setPicked(index)}
              onClick={() => go(entry)}
              className={`flex cursor-pointer items-center gap-4 rounded-xl p-2 pr-4 transition-colors duration-300 ${
                index === current ? "bg-[#f6f3ef]" : ""
              }`}
            >
              <span aria-hidden="true" className="shrink-0 rounded-lg bg-background p-1.5">
                <NavArt name={ART[entry.kind] ?? "notes"} className="h-10 w-13" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-pretty text-lg font-medium leading-6 tracking-tight">{entry.title}</span>
                <span className="mt-0.5 block text-[15px] leading-5 text-black/65">{entry.kind}</span>
              </span>
              <span
                aria-hidden="true"
                className={`transition-[opacity,rotate] duration-300 motion-reduce:transition-none ${
                  index === current ? "rotate-45 opacity-100" : "opacity-0"
                }`}
              >
                <TurningArrow />
              </span>
            </li>
          ))}
      </ul>
      {(waiting || results.length === 0) && (
        <p className="px-6 pb-8 pt-2 text-base text-black/70" role="status">
          {failed
            ? "Search could not load. Check your connection and open it again."
            : waiting
              ? "Loading..."
              : `Nothing about "${query}" yet. Try a shorter word.`}
        </p>
      )}
      <div aria-hidden="true" className="hidden items-center gap-6 bg-background px-6 py-3.5 text-[15px] font-medium text-black/70 [@media(hover:hover)]:sm:flex">
        {[
          ["↑ ↓", "Move"],
          ["Enter", "Open"],
          ["Esc", "Close"],
        ].map(([keys, label]) => (
          <span key={keys} className="flex items-center gap-2">
            <kbd className="bg-white px-2 py-0.5 font-sans text-sm font-semibold text-black">{keys}</kbd>
            {label}
          </span>
        ))}
      </div>
    </dialog>
  );
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="7" r="4.6" />
      <path d="M10.5 10.5 14 14" />
    </svg>
  );
}

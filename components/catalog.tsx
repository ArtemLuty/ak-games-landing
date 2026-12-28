"use client";
import { useState } from "react";
import { projects } from "@/data/site";
import { Tile } from "./tile";

const filters = {
  Everything: () => true,
  Games: (p) => p.kind === "Game",
  Apps: (p) => p.kind === "App",
  "Out now": (p) => p.state === "live",
} satisfies Record<string, (p: (typeof projects)[number]) => boolean>;

export function Catalog() {
  const [filter, setFilter] = useState<keyof typeof filters>("Everything");
  const list = projects.filter(filters[filter]);
  return (
    <>
      <div className="picks" role="group" aria-label="Show">
        {(Object.keys(filters) as (keyof typeof filters)[]).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
        <span role="status">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="tiles even">
        {list.map((p) => (
          <Tile key={p.slug} p={p} size="half" heading="h2" />
        ))}
      </div>
    </>
  );
}

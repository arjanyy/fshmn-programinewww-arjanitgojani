import React, { useState } from "react";
import ActivityCard from "./components/ActivityCard.jsx";
import FilterBar from "./components/FilterBar.jsx";
import { activities } from "./data.js";

export default function App() {
  const [search, setSearch] = useState("");

  // Lista e filtruar llogaritet gjatë render-it, nuk ruhet në state
  const text = search.trim().toLowerCase();
  const filtered = activities.filter((activity) =>
    activity.title.toLowerCase().includes(text),
  );

  return (
    <>
      <header>
        <h1>Katalogu i aktiviteteve</h1>
      </header>
      <main>
        <FilterBar search={search} onSearchChange={setSearch} />

        <output>Rezultate: {filtered.length}</output>

        {filtered.length === 0 ? (
          <p className="muted">Nuk u gjet asnjë aktivitet.</p>
        ) : (
          <div className="grid">
            {filtered.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

import React, { useState } from "react";
import { activities } from "./data.js";
import ActivityCard from "./ActivityCard.jsx";
import FilterBar from "./FilterBar.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const filtered = activities.filter(activity =>
    activity.title.toLowerCase().includes(term)
  );

  return (
    <>
      <header><h1>Katalogu i aktiviteteve</h1><p>Zbulo aktivitetet dhe gjej atë që të intereson.</p></header>
      <main>
        <FilterBar search={search} onSearchChange={setSearch} />
        <output aria-live="polite">Rezultate: {filtered.length}</output>
        {filtered.length === 0 ? (
          <p className="panel empty">Nuk u gjet asnjë aktivitet.</p>
        ) : (
          <section className="grid" aria-label="Aktivitetet">
            {filtered.map(activity => <ActivityCard key={activity.id} activity={activity} />)}
          </section>
        )}
      </main>
      <footer className="muted">Java XI — Katalogu me React</footer>
    </>
  );
}

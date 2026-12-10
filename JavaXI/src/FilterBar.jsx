import React from "react";

export default function FilterBar({ search, onSearchChange }) {
  return (
    <section className="panel">
      <label htmlFor="search">Kërko sipas titullit</label>
      <div className="controls">
        <input id="search" type="search" value={search}
          onChange={event => onSearchChange(event.target.value)}
          placeholder="P.sh. Poster" />
        <button type="button" onClick={() => onSearchChange("")} disabled={!search}>Pastro</button>
      </div>
    </section>
  );
}

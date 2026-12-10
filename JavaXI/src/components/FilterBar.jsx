import React from "react";

export default function FilterBar({ search, onSearchChange }) {
  return (
    <div className="controls">
      <div>
        <label htmlFor="search">Kërko aktivitet</label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
    </div>
  );
}

import React from "react";

export default function ActivityCard({ activity }) {
  const { title, category, price, places } = activity;

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="muted">{category}</p>
      <p>Çmimi: {price === 0 ? "Falas" : `${price} €`}</p>
      <p>{places === 0 ? "Nuk ka vende të lira" : `Vende të lira: ${places}`}</p>
    </article>
  );
}

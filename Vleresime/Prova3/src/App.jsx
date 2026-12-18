import React, { useState } from "react";
import { items } from "./data.js";
import { selectExpenses, sumExpenses, isOver } from "./logic.js";
const budget = 20;
function Card({ item }) {
  return <article className="card">
    <h2>{item.title}</h2>
    <p>{item.category}</p>
    <p>{item.amount} €</p>
  </article>;
}

export default function App() {
  const [category, setCategory] = useState("Të gjitha");
  const shown = selectExpenses(items, category);
  const total = sumExpenses(shown);
  const overBudget = isOver(total, budget);

  return <main>
    <h1>Menaxhimi i shpenzimeve</h1>
    <label>Kategoria <select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option>Të gjitha</option><option>Ushqim</option><option>Transport</option>
        <option>Studime</option><option>Argëtim</option>
      </select></label>
    <output>
      Totali: {total} € — {overBudget ? "Buxheti u tejkalua" : "Brenda buxhetit"}
    </output>
    {shown.length === 0 && <p>Nuk ka shpenzime</p>}
    <div className="grid">
      {shown.map((item) => <Card key={item.id} item={item} />)}
    </div>
  </main>;
}

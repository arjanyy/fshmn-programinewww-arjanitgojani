import { llogarit } from "./logjika.js";

const forma = document.querySelector("#forma");
const rezultati = document.querySelector("#rezultati");
const euro = new Intl.NumberFormat("sq-AL", { style: "currency", currency: "EUR" });

forma.addEventListener("submit", (ngjarja) => {
  ngjarja.preventDefault();

  // valueAsNumber kthen NaN kur fusha është bosh (Number("") do të ishte 0!)
  const r = llogarit(
    forma.elements.cmimi.valueAsNumber,
    forma.elements.persona.valueAsNumber,
    forma.elements.buxheti.valueAsNumber
  );

  if (!r.ok) {
    rezultati.className = "gabim";
    rezultati.textContent = r.error;
  } else if (r.brenda) {
    rezultati.className = "ok";
    rezultati.textContent = `Futet në buxhet. Totali: ${euro.format(r.total)}, mbeten ${euro.format(r.mbetja)}.`;
  } else {
    rezultati.className = "tejkalim";
    rezultati.textContent = `Tejkalon buxhetin. Totali: ${euro.format(r.total)}, mungojnë ${euro.format(-r.mbetja)}.`;
  }
});

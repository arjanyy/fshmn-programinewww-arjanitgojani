// Logjika e kalkulatorit të buxhetit — pa asnjë varësi nga DOM.
// Kontrata:
//   llogarit(cmimi, persona, buxheti)
//   -> { ok: true, total, mbetja, brenda }   për hyrje valide
//   -> { ok: false, error: "..." }           për hyrje të pavlefshme

// Numër i fundëm = tipi "number" dhe jo NaN/Infinity.
// typeof refuzon "4", null, undefined, true; Number.isFinite refuzon NaN dhe ±Infinity.
function eshteNumerIFundem(x) {
  return typeof x === "number" && Number.isFinite(x);
}

// Euro -> centë të plotë. Math.round heq gabimet e pikës lundruese (p.sh. 0.1 * 100).
function neCente(euro) {
  return Math.round(euro * 100);
}

export function llogarit(cmimi, persona, buxheti) {
  // 1) Validimi i tipit
  if (!eshteNumerIFundem(cmimi)) {
    return { ok: false, error: "Çmimi duhet të jetë numër i fundëm." };
  }
  if (!eshteNumerIFundem(persona)) {
    return { ok: false, error: "Numri i personave duhet të jetë numër i fundëm." };
  }
  if (!eshteNumerIFundem(buxheti)) {
    return { ok: false, error: "Buxheti duhet të jetë numër i fundëm." };
  }

  // 2) Validimi i intervalit
  if (cmimi < 0) {
    return { ok: false, error: "Çmimi nuk mund të jetë negativ." };
  }
  if (buxheti < 0) {
    return { ok: false, error: "Buxheti nuk mund të jetë negativ." };
  }
  if (!Number.isInteger(persona) || persona < 1 || persona > 5) {
    return { ok: false, error: "Personat duhet të jenë numër i plotë nga 1 deri në 5." };
  }

  // 3) Llogaritja me centë (numra të plotë) — pa toFixed si vlerë numerike
  const cmimiCente = neCente(cmimi);
  const buxhetiCente = neCente(buxheti);
  const totalCente = cmimiCente * persona;

  // Mbrojtje nga vlera shumë të mëdha që humbasin saktësinë
  if (!Number.isSafeInteger(totalCente) || !Number.isSafeInteger(buxhetiCente)) {
    return { ok: false, error: "Vlera është shumë e madhe për t'u llogaritur saktë." };
  }

  const mbetjaCente = buxhetiCente - totalCente;

  return {
    ok: true,
    total: totalCente / 100,
    mbetja: mbetjaCente / 100,
    brenda: totalCente <= buxhetiCente, // e vërtetë edhe kur total === buxheti
  };
}

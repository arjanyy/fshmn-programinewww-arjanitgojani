# Java VI — Planifiko një pasdite me 20 euro

## Çfarë mëson

Tipa, kushte, funksione, numra dhe raste kufitare.

Referencë tematike: kap. 8 të librit. Shembulli është i krijuar për këtë kurs.

## Skenari

Ndërto logjikën e një kalkulatori që tregon nëse aktivitetet e një grupi futen në buxhet.

## Kërkesat për studentin

1. Shkruaj funksionin llogarit(cmimi, persona, buxheti), pa varësi nga DOM.
2. Prano vetëm numra të fundëm; cmimi dhe buxheti >=0; persona numër i plotë 1–5. Në hyrje të pavlefshme kthe {ok:false,error:...}.
3. Për hyrje valide kthe {ok:true,total,mbetja,brenda}; brenda është true edhe kur total === buxheti.
4. Shndërro eurot në centë me Math.round para shumëzimit dhe krahasimit; mos përdor toFixed si vlerë numerike.
5. Shkruaj teste për normal, kufi, tejkalim, hyrje negative dhe NaN. UI është opsionale këtë javë.

## Rastet e pranimit

- [ ] llogarit(4,5,20) → total 20, mbetja 0, brenda true.
- [ ] llogarit(4.5,5,20) → total 22.5, mbetja -2.5, brenda false.
- [ ] llogarit(0.1,3,0.3) → total 0.3, mbetja 0; persona=0 ose NaN → ok false.




## Reflektim individual

Çfarë dallimi ka mes 0, "0", null dhe NaN?

**Përgjigje:**

- `0` është numër i vlefshëm (tipi `number`), por falsy në kushte.
- `"0"` është string, jo numër. Duket si numër, por `typeof` jep `"string"`, `"0" === 0` është false, dhe është truthy.
- `null` është mungesë e qëllimshme e vlerës. `typeof null` jep `"object"` (gabim historik), dhe `Number(null)` bëhet 0, prandaj nuk duhet pranuar si çmim.
- `NaN` ka tipin `number`, por do të thotë "jo numër"; `NaN !== NaN`, dhe testohet me `Number.isNaN`.

Prandaj përdor `typeof x === "number" && Number.isFinite(x)` dhe jo `if (!x)`, sepse `0` është çmim ose buxhet i vlefshëm.

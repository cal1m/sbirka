/* Vysvětlení pro režim Pochopit: otázky a příklady se schématem ze skript, kde má smysl ukazovat části obrázku.
   Spojuje se s příkladem přes id = num. Souřadnice částí jsou v % šířky a výšky obrázku. */
(function () {
const R = String.raw;
window.NAI_EX = [

{
  id: "2.4",
  idea: R`Maxwellova funkce je součin paraboly $v^2$ a klesající exponenciály. Je nesymetrická, proto tři „průměrné“ rychlosti vyjdou různě: $v_p\lt\bar v\lt v_{ef}$.`,
  parts: {
    F:    { b: [4, 8, 40, 30], c: "r", t: "f(v)" },
    VP:   { n: [67, 11], c: "b", t: "vp" },
    VS:   { n: [69.5, 12.6], c: "g", t: "v̄" },
    VEF:  { n: [71.3, 14.6], c: "p", t: "vef" },
    TAIL: { b: [80, 26, 17, 10], c: "o", t: "vysoké rychlosti" },
    TEMP: { b: [4, 46, 42, 52], c: "o", t: "vliv teploty" },
    MASS: { b: [54, 46, 44, 52], c: "t", t: "vliv hmotnosti" }
  },
  steps: [
    { t: "Tvar rozdělení", h: ["F"],
      x: R`<p>Pro malé rychlosti je exponenciála ≈ 1 a funkce roste jako parabola $v^2$. Pro velké rychlosti exponenciála klesá rychleji, než parabola roste, a součin jde k nule. Plocha pod křivkou je 1 (každá částice má nějakou rychlost).</p>`,
      g: [R`f(v)=4\pi\left(\frac{1}{2\pi RT}\right)^{3/2}v^2e^{-\frac{v^2}{2RT}}`] },
    { t: "Tři rychlosti", h: ["VP", "VS", "VEF", "TAIL"],
      x: R`<p><b>Pravděpodobná</b> je v maximu ($df/dv=0$). <b>Střední</b> je průměr ($\int vf\,dv$), používá se pro srážky a dopady na stěny. <b>Efektivní</b> je odmocnina ze středního kvadrátu, rychlé částice v ní mají velkou váhu, používá se pro tlak a energii.</p>`,
      g: [R`v_p=\sqrt{2RT},\quad\bar v=\sqrt{\frac{8RT}{\pi}},\quad v_{ef}=\sqrt{3RT}`],
      r: R`$v_p:\bar v:v_{ef}=1:1{,}13:1{,}22$`,
      w: R`Vždy existuje nenulová pravděpodobnost rychlostí mnohonásobně větších než $\bar v$ (ocas vpravo).` },
    { t: "Vliv teploty a hmotnosti", h: ["TEMP", "MASS"],
      x: R`<p>Ve funkci vystupuje jen $RT=R^*T/M$. Vyšší teplota nebo lehčí molekula: maximum se posune doprava a sníží, křivka se roztáhne. Nižší teplota nebo těžší molekula: maximum doleva a výš.</p>`,
      m: R`Rychlosti rostou s $\sqrt{T}$ a klesají s $\sqrt{M}$: H₂ je $\sqrt{14}\approx3{,}7\times$ rychlejší než N₂.` }
  ],
  res: R`$v_p=\sqrt{2RT}$, $\bar v=\sqrt{8RT/\pi}$, $v_{ef}=\sqrt{3RT}$; pro N₂ při 300 K 422, 476 a 517 m/s.`,
  tk: [[R`\bar v=\sqrt{\frac{8R^*T}{\pi M}}`, "T"], [R`v_{ef}=\sqrt{\frac{3kT}{\mu}}`, "T"]]
},

{
  id: "3.5",
  idea: R`Vývěva a potrubí jsou v sérii jako dva odpory: efektivní čerpací rychlost je vždy menší než menší z nich. Mezní tlak = proud plynu / efektivní čerpací rychlost.`,
  parts: {
    CH:   { b: [18, 6, 44, 33], c: "s", t: "čerpaný prostor p1" },
    PIPE: { b: [33, 39, 12, 38], c: "o", t: "potrubí C" },
    Q:    { a: [[49, 50], [49, 63]], c: "r", t: "q" },
    P1:   { n: [57, 44], c: "b", t: "p1 S1" },
    P0:   { n: [56, 72], c: "g", t: "p0 S0" },
    PUMP: { b: [31, 77, 17, 22], c: "g", t: "vývěva S0" }
  },
  steps: [
    { t: "Jmenovitá čerpací rychlost", h: ["PUMP", "P0"],
      x: R`<p>$S_0=V/t$ přímo na vstupu vývěvy. Závisí na konstrukci a na tlaku; když klesne k nule, dosáhla vývěva svého mezního tlaku.</p>`,
      g: [R`S=\frac{V}{t},\qquad q=pS`] },
    { t: "Efektivní čerpací rychlost", h: ["PIPE", "Q", "P1", "P0"],
      x: R`<p>Potrubím teče stejný proud $q$ (rovnice kontinuity), ale na jeho konci je vyšší tlak $p_1>p_0$. Z $C=q/(p_1-p_0)$ a $p_1=q/S_1$, $p_0=q/S_0$ vyjde vztah pro sériové řazení.</p>`,
      g: [R`\frac{1}{S_{ef}}=\frac{1}{S_0}+\frac{1}{C}`],
      eq: [R`S_{ef}=\frac{S_0C}{S_0+C},\qquad C=\frac{S_{ef}S_0}{S_0-S_{ef}}`],
      m: R`Potrubí má mít vodivost aspoň 10× větší než $S_0$.` },
    { t: "Mezní tlak aparatury", h: ["CH", "P1"],
      x: R`<p>Do komory trvale teče plyn z desorpce, netěsností a permeace. Ustálí se tlak, při kterém to vývěva právě stíhá odčerpat.</p>`,
      g: [R`p_\infty=\frac{q}{S_{ef}}`],
      w: R`Nižší tlak se při daném $q$ a $S_{ef}$ dosáhnout nedá; snížit $q$ (těsnost, odplynění) bývá levnější než zvětšit vývěvu.` }
  ],
  res: R`$S_{ef}=\frac{S_0C}{S_0+C}$, $p_\infty=q/S_{ef}$.`,
  tk: [[R`S_{ef}=\frac{S_0C}{S_0+C}`, "T"], [R`p_\infty=\frac{q}{S_{ef}}`, "T"]]
},

{
  id: "4.2",
  idea: R`Dva bezkontaktní rotory bez oleje přenášejí plyn od sání k výtlaku; čerpací rychlost je největší kolem 1–10 Pa, kde volná dráha odpovídá šířce mezer a zpětný tok zmizí.`,
  parts: {
    ROT: { b: [12, 25, 26, 55], c: "b", t: "rotory" },
    IN:  { b: [11, 79, 21, 18], c: "g", t: "sání" },
    OUT: { b: [11, 2, 21, 18], c: "r", t: "výtlak" },
    MAX: { n: [67, 23], c: "p", t: "maximum ~1 Pa" },
    HI:  { b: [76, 25, 20, 25], c: "o", t: "zpětný tok mezerami" },
    LO:  { b: [55, 40, 8, 45], c: "s", t: "pod 10⁻¹ Pa" }
  },
  steps: [
    { t: "Konstrukce a činnost", h: ["ROT", "IN", "OUT"],
      x: R`<p>Dva rotory tvaru osmičky se otáčejí proti sobě a nikde se nedotýkají (mezera desetiny mm). Plyn se uzavře mezi rotor a stator a přenese od sání nahoru k výtlaku. Synchronizační převodovka je mimo čerpaný prostor, takže vakuum je čisté.</p>`,
      m: R`Bez tření není potřeba mazivo, ale výroba je velmi přesná a drahá.` },
    { t: "Čerpací rychlost a tlak", h: ["MAX", "HI", "LO"],
      x: R`<p>Při vysokém tlaku teče plyn mezerami zpět, čerpací rychlost je menší. Kolem 10 Pa je $\bar l$ srovnatelná se šířkou mezer, molekuly už mezerami zpět nepronikají a čerpací rychlost prudce vzroste. Pod ~10⁻¹ Pa nestačí kompresní poměr a čerpací rychlost klesne k nule.</p>` },
    { t: "Použití", h: ["MAX"],
      x: R`<p>Velká čerpací rychlost kolem 1 Pa: mezi rotační olejovou a vysokovakuovou vývěvou (plazmatické technologie, pece, sušení). Vždy s předvývěvou.</p>`,
      w: R`Nesmí trvale čerpat velký proud vzduchu z atmosféry: přehřeje se.` }
  ],
  res: R`Pracuje od atmosféry do ~10⁻¹ Pa, maximum čerpací rychlosti kolem 1–10 Pa, čisté vakuum.`
},

{
  id: "4.3",
  idea: R`Molekuly plynu difundují do nadzvukového proudu olejových par, ten je strhne ke stěně a dolů; plyn se stupeň po stupni stlačí a odčerpá ho předvývěva.`,
  parts: {
    IN:   { b: [15, 0, 17, 10], c: "g", t: "vstup" },
    JET:  { b: [17, 15, 14, 45], c: "b", t: "trysky" },
    WALL: { b: [4, 15, 9, 42], c: "t", t: "chlazená stěna" },
    BOIL: { b: [14, 78, 16, 17], c: "o", t: "varník s olejem" },
    OUT:  { b: [31, 50, 8, 26], c: "r", t: "k předvývěvě" },
    SN2:  { b: [57, 50, 34, 30], c: "r", t: "N₂, vzduch" },
    SH2:  { b: [62, 24, 30, 10], c: "p", t: "H₂" }
  },
  steps: [
    { t: "Princip", h: ["BOIL", "JET", "WALL", "IN"],
      x: R`<p>Olej se ve varníku odpařuje, pára stoupá a z trysek proudí šikmo dolů proti stěně chlazené vodou, kde kondenzuje a stéká zpět. Molekuly plynu, které tepelným pohybem vniknou do proudu par, jsou srážkami strženy dolů a nemohou se vrátit.</p>` },
    { t: "Stlačení a pracovní rozsah", h: ["JET", "OUT", "SN2"],
      x: R`<p>Za každou tryskou se plyn nahromadí a další stupeň ho stlačí víc. První stupeň má velkou plochu (čerpací rychlost), poslední je blízko stěny (kompresní poměr). Výstup odčerpává rotační vývěva. Čerpací rychlost je stálá zhruba 10⁻⁴–10⁻¹ Pa, nad ~1 Pa a pod ~10⁻⁶ Pa klesá.</p>`,
      w: R`Proti atmosféře DOV nečerpá: potřebuje předvakuum.` },
    { t: "Lehké plyny", h: ["SH2", "SN2"],
      x: R`<p>Pro H₂ a He je vodivost vstupu i difúzní koeficient větší, takže <b>čerpací rychlost je vyšší</b>. Málo účinný přenos hybnosti a vysoká tepelná rychlost ale dávají <b>menší kompresní poměr</b> a horší mezní tlak.</p>` },
    { t: "Mezní tlak a jak ho snížit", h: ["IN", "BOIL"],
      x: R`<p>Mezní tlak určuje zpětné proudění plynu a tenze par oleje. Pomáhá lapač par (opticky neprůhledné lamely chlazené vodou nebo LN₂), frakční varník (první stupeň dostává jen složky s nejnižší tenzí), silikonové oleje a dost stupňů.</p>`,
      m: R`Lapač snižuje čerpací rychlost, protože zmenší vodivost vstupu.` }
  ],
  res: R`Pracovní rozsah ~1 až 10⁻⁶ Pa (s LN₂ lapačem níž), potřebuje rotační předvývěvu.`
},

{
  id: "5.2",
  idea: R`Odpor vyhřívaného platinového vlákna závisí na tom, kolik tepla odvede plyn; to se mění s tlakem jen tehdy, když je volná dráha srovnatelná s průměrem vlákna.`,
  parts: {
    L:   { b: [8, 2, 9, 12], c: "r", t: "měrka L" },
    LC:  { b: [22, 2, 10, 12], c: "b", t: "kompenzace L′" },
    G:   { b: [16, 25, 7, 14], c: "g", t: "G" },
    BR:  { b: [8, 45, 24, 12], c: "s", t: "R3, R4" },
    HI:  { b: [52, 15, 18, 25], c: "o", t: "horní mez ~100 Pa" },
    LO:  { b: [78, 30, 20, 35], c: "p", t: "dolní mez ~10⁻¹ Pa" }
  },
  steps: [
    { t: "Princip a můstek", h: ["L", "LC", "G", "BR"],
      x: R`<p>Vlákno měrky L je vyhřívané proudem. Čím nižší tlak, tím méně tepla plyn odvede, vlákno je teplejší a jeho odpor větší. Můstek s kompenzačním vláknem L′ (v zatavené baňce) vyruší vliv teploty okolí. Lepší je měřit příkon nutný pro konstantní teplotu vlákna: omezí se sálání.</p>` },
    { t: "Horní mez", h: ["HI"],
      x: R`<p>Jakmile je $\bar l$ menší než průměr vlákna, tepelná vodivost plynu na tlaku nezávisí. Pro vlákno 0,08 mm: $\bar l$ = 0,08 mm při $p$ = 6,6/0,08 = 82,5 Pa.</p>`,
      eq: [R`p_{max}\approx\frac{6{,}6\ \mathrm{mm}}{d_{vl}}\cdot1\ \mathrm{Pa}`],
      m: R`Tenčí vlákno nebo chlazení prouděním (konvekce) rozšíří rozsah nahoru.` },
    { t: "Dolní mez", h: ["LO"],
      x: R`<p>Pod ~10⁻¹–10⁻² Pa odvádí plyn tak málo tepla, že převládne vedení přívody a držáky a tepelné záření vlákna. Elektronická linearizace pomůže na okrajích rozsahu.</p>`,
      w: R`Údaj závisí na druhu plynu a kalibrace se s časem mění (povrch vlákna).` }
  ],
  res: R`Pirani: asi 100 Pa (s konvekcí až 10⁴ Pa) až 10⁻¹–10⁻² Pa.`
},

{
  id: "5.3",
  idea: R`Magnetické pole kolmé k elektrickému stočí elektrony na spirály, výboj se studenou katodou proto hoří i při 10⁻⁵ Pa; proud výboje je mírou tlaku.`,
  parts: {
    MAG: { b: [13, 5, 22, 20], c: "s", t: "magnet N–S" },
    AN:  { b: [15, 36, 18, 22], c: "r", t: "anoda" },
    CAT: { b: [14, 31, 21, 5], c: "b", t: "katody" },
    HV:  { n: [44, 48], c: "o", t: "+7 kV" },
    AM:  { n: [39, 83], c: "g", t: "proud výboje" },
    NEW: { b: [59, 4, 31, 66], c: "p", t: "nové uspořádání" },
    ROD: { b: [72, 25, 5, 40], c: "t", t: "střední elektroda" }
  },
  steps: [
    { t: "Princip", h: ["MAG", "AN", "CAT", "HV", "AM"],
      x: R`<p>Mezi anodou a katodami je vysoké napětí, permanentní magnet dává pole B kolmé na E. Elektrony se pohybují po spirálách, jejich dráha je velmi dlouhá a ionizují i řídký plyn. Měří se proud výboje (obvod jako proudový zdroj).</p>`,
      w: R`Závislost $I=f(p)$ je nelineární a závisí na plynu: kalibrace v celém rozsahu, přesnost ~10 %.` },
    { t: "Meze rozsahu", h: ["CAT", "AN"],
      x: R`<p><b>Dolní</b>: při velmi nízkém tlaku zdroj nestačí na udržení výboje (Paschen) a výboj zhasne, ~10⁻⁵–10⁻⁶ Pa. <b>Horní</b>: při vyšším tlaku výboj odprašuje katodu, vrstva pohlcuje plyn a pak ho uvolňuje: <b>paměťový efekt</b>, údaj je vyšší než skutečný tlak. Proto zapínat jen na odečet.</p>` },
    { t: "Nové uspořádání", h: ["NEW", "ROD"],
      x: R`<p>B ⊥ E v celém objemu (typ obrácený magnetron), malá plocha katody, stačí ~2 kV, paměťový efekt téměř potlačený, výboj zhasne až pod 10⁻⁵ Pa. Malý proud zpracuje elektronický zesilovač, který upraví i stupnici.</p>` }
  ],
  res: R`Penning: ~10⁻¹ (max ~1) až 10⁻⁵–10⁻⁶ Pa, robustní, bez vlákna, nejpoužívanější.`
},

{
  id: "5.4",
  idea: R`Elektrony ze žhavené katody urychlené na ~100 eV ionizují plyn; iontový proud na záporný kolektor je úměrný tlaku. Dolní mez dělá fotoproud vyvolaný rentgenem z mřížky.`,
  parts: {
    K:   { b: [17, 68, 6, 22], c: "o", t: "žhavená katoda K" },
    KE:  { b: [10, 49, 24, 5], c: "b", t: "kolektor e⁻ +100 V" },
    KI:  { b: [16, 20, 10, 9], c: "r", t: "kolektor iontů −5 V" },
    ION: { a: [[19, 44], [19, 30]], c: "r", t: "ionty" },
    OPT: { n: [65, 21], c: "g", t: "optimum ~100 eV" }
  },
  steps: [
    { t: "Princip", h: ["K", "KE", "KI", "ION"],
      x: R`<p>Elektrony z katody K letí k mřížce (kolektor elektronů, +100 V) a oscilují kolem ní, než dopadnou. Na své dráze ionizují plyn. Ionty se přitáhnou k záporné „anodě“ (kolektor iontů), která zároveň odpuzuje elektrony.</p>`,
      g: [R`I_i\propto I_e\,p`] },
    { t: "Proč 100 eV a proč lineární", h: ["OPT", "KE"],
      x: R`<p>Ionizační účinnost má maximum kolem 100 eV (graf), odtud napětí mřížky. Při stálém emisním proudu je iontový proud úměrný tlaku přes několik řádů: stačí kalibrace v jednom bodě a přepínání rozsahů ×10.</p>`,
      m: R`Emisní proud se stabilizuje regulací teploty vlákna (Richardson-Dushman).` },
    { t: "Meze a úpravy", h: ["KE", "KI", "K"],
      x: R`<p><b>Dolní mez ~10⁻⁶ Pa</b>: elektrony dopadající na mřížku vyvolají měkké rentgenové záření, to vyráží fotoelektrony z kolektoru iontů a jejich stálý proud přehluší iontový. Řešení: <b>Alpert-Bayard</b> (kolektor iontů tenký drát → do 10⁻⁷ Pa), <b>Helmer-Hayward</b> (kolektor mimo dosah rtg → pod 10⁻⁸ Pa).</p>
<p><b>Horní mez ~10⁻¹ Pa</b>: wolframové vlákno oxiduje a „vypaří se“, ztratí se linearita. Rheniová katoda snese kyslík a až ~10 Pa.</p>` }
  ],
  res: R`Trioda ~10⁻¹ až 10⁻⁶ Pa, Bayard-Alpert do 10⁻⁷ Pa, Helmer-Hayward pod 10⁻⁸ Pa.`
},

{
  id: "9.1",
  idea: R`Sonda je malá elektroda v plazmatu, jejímž napětím volíš, které částice k ní doletí. Ionty jsou pomalé, proto je iontový proud malý; elektrony jsou rychlé, proto elektronový proud roste exponenciálně, dokud napětí nedosáhne potenciálu plazmatu.`,
  parts: {
    A:  { b: [3, 82, 34, 14], c: "b", t: "A: iontový proud" },
    VF: { n: [38, 82], c: "r", t: "Vf" },
    B:  { b: [37, 22, 18, 60], c: "o", t: "B: exponenciální růst" },
    VP: { n: [55, 22], c: "p", t: "Vp" },
    C:  { b: [55, 10, 35, 15], c: "g", t: "C: elektronové nasycení" }
  },
  steps: [
    { t: "A: nasycený iontový proud", h: ["A"],
      x: R`<p>Při velkém záporném napětí sonda odpuzuje všechny elektrony a přitahuje ionty. Proud je dán jen počtem iontů, které tepelným pohybem dopadnou na hranici temného prostoru: $I_S=\tfrac14eN_i\bar v_iS$. Větší napětí jen rozšíří temný prostor.</p>`,
      g: [R`N_i=\frac{4I_S}{e\bar v_iS}`] },
    { t: "Plovoucí potenciál a oblast B", h: ["VF", "B"],
      x: R`<p>Se snižováním záporného napětí začnou dopadat nejrychlejší elektrony. V bodě $V_f$ se elektronový a iontový proud vyrovnají, proud je nulový. Za ním elektronový proud roste exponenciálně: $I_e=SI_{e0}e^{eV/kT_e}$, v semilogaritmickém grafu přímka.</p>`,
      g: [R`\frac{kT_e}{e}=\frac{\Delta V}{\Delta\ln I_e}`],
      w: R`Izolovaný substrát v plazmatu se nabije právě na $V_f$, ionty na něj dopadají s energií $e(V_p-V_f)$.` },
    { t: "C: potenciál plazmatu a elektronové nasycení", h: ["VP", "C"],
      x: R`<p>Ve zlomu je sonda na potenciálu plazmatu $V_p$: elektrony už nic nebrzdí a dopadají všechny, které doletí k hranici temného prostoru. Proud se nasytí: $I_e=\tfrac14eN_e\bar v_eS$. Nasycený elektronový proud je o řády větší než iontový (elektrony jsou lehké a horké).</p>`,
      g: [R`N_e=\frac{I_e}{eS}\sqrt{\frac{2\pi m}{kT_e}}`],
      m: R`U válcové sondy není zlom ostrý (temný prostor se rozšiřuje), $V_p$ se hledá z maxima první derivace nebo žhavenou emisní sondou.` }
  ],
  res: R`Z oblasti A koncentrace iontů, ze sklonu ln I v oblasti B teplota elektronů, z oblasti C koncentrace elektronů; $V_f$ při nulovém proudu, $V_p$ ve zlomu.`
}

];
})();

/* Panel „Vzorce a konstanty“ (výsuvná lišta vpravo). U mikrobiologie jsou to hlavně půdy,
   teploty a testy, proto se skupiny píšou jako HTML (g.html = true) a ne jako TeX. */
(function () {
const R = String.raw;
window.VZORCE = [
  { g: "Výpočty", f: [
    ["počet KTJ v ml vzorku", R`c = \frac{N}{V\cdot d}`],
    ["spadová (sedimentační) metoda", R`X = N\cdot\frac{100}{S}\cdot\frac{5}{t}\cdot 100`],
    ["plocha misky", R`S = \pi r^{2}`],
    ["McFarland: stupeň n", R`\approx n\cdot 10^{8}\ \text{buněk/ml}`]
  ] },
  { g: "Tři testy, které roztřídí G− tyčinku", html: true, f: [
    ["Kataláza", "kapka 3–10% H₂O₂ na kolonii → <b>bublinky</b> = pozitivní"],
    ["Oxidáza", "kultura vetřená do činidla na filtračním papírku → <b>modré</b> zbarvení do 1 min"],
    ["O-F test", "dvě zkumavky, jedna s parafinem: (+/+) fermentace, (+/−) oxidace, (−/−) asacharolytická"],
    ["Zlaté pravidlo", "<b>enterobakterie = oxidáza negativní</b>, ostatní G− bývají pozitivní"]
  ] },
  { g: "Půdy: kdo a jak", html: true, f: [
    ["MacConkey (MCA)", "L+ růžové, L− bezbarvé; žlučové soli potlačí G+"],
    ["XLD", "salmonely červené s černým středem"],
    ["BGA", "salmonely červené, koliformy žloutnou"],
    ["Rambach (chromogenní)", "salmonely červené, koliformy modře"],
    ["CIN", "<i>Yersinia enterocolitica</i>"],
    ["Endo", "L+ kovově zelený lesk"],
    ["TCBS", "vibria; <i>V. cholerae</i> žloutne (sacharóza)"],
    ["Čokoládový agar", "<i>Haemophilus</i>, <i>Taylorella</i>, <i>Francisella</i>, <i>Avibacterium</i>, <i>A. pleuropneumoniae</i> biotyp 1"],
    ["Brucella / Columbia agar", "brucely, vyšší CO₂, 6–10 dní"],
    ["Karmali", "kampylobaktery (aktivní uhlí)"],
    ["BBE", "<i>Bacteroides fragilis</i> — eskulin → hnědnutí"],
    ["TYES / Cytophaga / dle Ordala", "flavobakterie, 16–20 °C"],
    ["Cetrimidový agar", "pseudomonády"],
    ["Mueller-Hinton", "testy citlivosti (pro náročné obohacený krví)"],
    ["Baird-Parker, manitolový slaný agar", "stafylokoky (7,5–10 % NaCl)"],
    ["Edwards, CNA", "streptokoky, zejména z mléka"],
    ["Žluč-eskulinový agar", "enterokoky (eskulin → zčernání média)"],
    ["RVS a MKTTn bujón", "selektivní pomnožení salmonel"]
  ] },
  { g: "Barvení", html: true, f: [
    ["Gram", "G+ modrofialové, G− růžové až červené"],
    ["Krystalová violeť / metylenová modř", "tvar a bipolární tinkce (P–Y–T–R)"],
    ["Ziehl-Neelsen", "mykobakterie"],
    ["Modifikovaný Ziehl-Neelsen", "brucely, koxiely, nokardie, chlamydie"],
    ["Giemsa (Romanovského)", "moruly, hemoplazmata, borélie"],
    ["Temné pole (nativní preparát)", "leptospiry a ostatní spirochéty"],
    ["Impregnace stříbrem", "spirochéty a <i>Lawsonia</i> v tkáňových řezech"],
    ["Giménez, Macchiavello", "rickettsie, <i>Coxiella</i>, chlamydie"]
  ] },
  { g: "Teploty a doby", html: true, f: [
    ["4 °C", "chladové pomnožení yersinií"],
    ["16–20 °C", "flavobakterie (rybí patogeny)"],
    ["20–25 °C", "<i>Aeromonas salmonicida</i>, rybí vibria, počáteční izolace yersinií"],
    ["28–30 °C", "leptospiry"],
    ["37 °C", "všechno ostatní, <i>C. fetus</i>"],
    ["41,5–42 °C", "RVS bujón, termotolerantní kampylobaktery, brachyspiry (37 nebo 42 °C)"],
    ["45 °C", "růst enterokoků (odlišení od streptokoků)"],
    ["18–24 h", "enterobakterie, <i>P. multocida</i>"],
    ["48 h", "<i>Moraxella</i>, kampylobaktery, anaeroby"],
    ["2–3 dny", "aktinobacily, hemofily, <i>Ornithobacterium</i>"],
    ["3–7 dní", "<i>Dichelobacter nodosus</i>, <i>Capnocytophaga</i>"],
    ["6–10 dní", "brucely"],
    ["7 dní a víc", "mykoplazmata, <i>Taylorella</i>"],
    ["4 týdny / 6 týdnů / až 6 měsíců", "bartonely / borélie / leptospiry sérovaru Hardjo"]
  ] },
  { g: "Zápachy a vzhledy", html: true, f: [
    ["žampiony", "<i>Pasteurella multocida</i>"],
    ["jasmín, kovový lesk, modrozelený pigment", "<i>Pseudomonas aeruginosa</i>"],
    ["myšina", "<i>Haemophilus</i>, <i>Histophilus</i>"],
    ["fekální zápach + plazivý růst + hnědnutí média", "<i>Proteus</i>"],
    ["nasládlá vůně", "<i>Alcaligenes faecalis</i>"],
    ["mohutný mukózní nárůst", "<i>Klebsiella pneumoniae</i>"],
    ["„volská oka“", "mykoplazmata"],
    ["„kapičky rosy“", "<i>Campylobacter fetus</i>"],
    ["červený pigment", "<i>Serratia marcescens</i>"],
    ["žlutý pigment", "Flavobacteriaceae, <i>Cronobacter</i>, <i>B. cepacia</i>, <i>Micrococcus luteus</i>"]
  ] }
];
})();

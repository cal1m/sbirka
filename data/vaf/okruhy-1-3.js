/* Okruhy VAF_1 až VAF_3: plyn a stavová rovnice, kinetická teorie, proud plynu a čerpací rychlost.
   Zadání: OTÁZKY A PŘÍKLADY _ OKRUH_VAF_1–3 (průběžné hodnocení, 5 bodů za otázku).
   Řešení: Vakuová technika (Boušek 2005) a Vacuum Technology A a B (Boušek 2025).
   Výsledky přepočítané (R* = 8,314·10³ J/(kmol·K), k = 1,381·10⁻²³ J/K). */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- Okruh 1 ---------- */
{
  id: "vaf1-1", num: "1.1", kind: "Otázka", src: "Okruh VAF_1, ot. 1; skripta A, kap. 1.1", page: 7,
  title: "Termodynamická teplota z Charlesova (Gay-Lussacova) zákona",
  task: "Ukažte, jak byla na základě Charlesova (Gay-Lussacova) zákona odvozena termodynamická teplota. (Pozor: v přednášce P1 je na str. 16 v rovnici 2 chyba.)",
  steps: [
    { q: "Co říká Gay-Lussacův (Charlesův) zákon pro izobarický děj?",
      opts: ["V = V_0(1 + α_T θ), objem roste lineárně s teplotou ve °C", "pV = konst.", "p = p_0(1 − α θ)", "V = V_0 / (1 + α θ)"], ans: 0,
      a: R`<p>Při stálém tlaku: $V=V_0(1+\alpha_T\theta)$, kde $V_0$ je objem při 0 °C, $\theta$ teplota ve °C a $\alpha_T$ teplotní součinitel objemové roztažnosti. Pro všechny (ideální) plyny je $\alpha_T$ stejné.</p>` },
    { q: "Kolik je teplotní součinitel α_T?", sym: "α_T|alpha|a", unit: "K⁻¹", ans: 0.003661, alt: [0.00366],
      hint: "Měřením vyšlo, že plyn se při ohřátí o 1 °C roztáhne o 1/273,15 objemu při 0 °C.",
      tex: R`\alpha_T=\frac{1}{273{,}15}=3{,}661\cdot10^{-3}\ \mathrm{K^{-1}}`, why: "" },
    { q: "Při jaké teplotě ve °C by objem plynu klesl na nulu?", sym: "θ|theta|t", unit: "°C", ans: -273.15,
      hint: "Polož V = 0 v rovnici V = V_0(1 + α_T θ).",
      tex: R`0=V_0(1+\alpha_T\theta)\;\Rightarrow\;\theta=-\frac{1}{\alpha_T}=-273{,}15\ ^\circ\mathrm C`, why: "" },
    { q: "Jak z toho vznikla termodynamická (Kelvinova) teplota? Napiš úpravu rovnice.",
      hint: "Vytkni α_T ze závorky.",
      tex: R`V=V_0(1+\alpha_T\theta)=V_0\alpha_T\left(\tfrac{1}{\alpha_T}+\theta\right)=V_0\alpha_T(273{,}15+\theta)=V_0\alpha_T\,T`,
      why: "T = 273,15 + θ [K]. Objem je přímo úměrný termodynamické teplotě: V/T = konst. (Charlesův zákon v tomto tvaru). Počátek stupnice je v bodě, kde by objem ideálního plynu klesl na nulu. Absolutní nuly nelze dosáhnout, stupnice ale platí. Chyba v přednášce: hlídej, aby v závorce bylo 1/α_T + θ (= 273,15 + θ) a před ní V_0 α_T." },
    { q: "Ve kterém tvaru se zákon používá ve stavové rovnici?",
      opts: ["V_1/T_1 = V_2/T_2 (při p = konst.)", "V_1 T_1 = V_2 T_2", "V_1/θ_1 = V_2/θ_2 se °C"], ans: 0,
      a: R`<p>Jen s teplotou v kelvinech je poměr $V/T$ stálý. Spojením s Boyle-Mariottovým zákonem $pV$ = konst. vznikne $\frac{pV}{T}$ = konst., pro 1 kmol $= R^*$.</p>` }
  ],
  tk: [[R`V=V_0\alpha_T T,\ \alpha_T=\frac{1}{273{,}15}`, "d"], [R`T=273{,}15+\theta`, "T"]]
},
{
  id: "vaf1-2", num: "1.2", kind: "Otázka", src: "Okruh VAF_1, ot. 2; skripta A, kap. 3", page: 43,
  title: "Proč se ultravakuové aparatury vypékají na 350 °C",
  task: "Zdůvodněte, proč jsou ultravakuové aparatury při čerpání vypékány na 350 °C.",
  steps: [
    { q: "Co je při nízkém tlaku hlavním zdrojem plynu v aparatuře?",
      opts: ["Desorpce plynů (hlavně vodní páry) z vnitřních povrchů", "Netěsnosti přírub", "Zpětné proudění z vývěvy", "Tenze par oceli"], ans: 0,
      a: R`<p>Pod ~10⁻¹ Pa je střední volná dráha větší než rozměr komory a rozhodují <b>povrchové procesy</b>. Na „technicky čistém“ povrchu je adsorbováno mnoho monovrstev plynu, nejvíc vody. Desorpce z nich je po hodině čerpání řádově 10⁻¹ Pa·l/(s·m²): pro 10⁻⁷ Pa by na malou komoru (300 cm²) byla potřeba čerpací rychlost 3·10⁴ l/s, což nejde.</p>` },
    { q: "Proč ohřev desorpci tak urychlí?",
      kw: ["dob|pobyt|exponenc|teplot"],
      hint: "Jak závisí doba, po kterou molekula zůstane na povrchu, na teplotě?",
      a: R`<p>Doba pobytu adsorbované molekuly na povrchu je $\tau=\tau_0\,e^{E_d/RT}$: klesá <b>exponenciálně</b> s rostoucí teplotou. Za vysoké teploty se plyn z povrchu uvolní za hodiny místo měsíců a vývěva ho odčerpá. Po vychladnutí je povrch téměř prázdný a desorpce klesne o několik řádů.</p>` },
    { q: "Proč zrovna 300–350 °C?",
      a: R`<p>Voda je vázaná kombinovaně (dipól), k jejímu odstranění je potřeba ohřev <b>aspoň na 300 °C</b>. Výš to obvykle nejde kvůli materiálům: kovová těsnění CF (Cu) a průchodky snesou ~450 °C, sklo a zátavy méně, pryž (Viton) jen 150–200 °C. Proto 350 °C jako kompromis, vypéká se desítky hodin za stálého čerpání, magnety iontových vývěv se sundají.</p>` },
    { q: "Co musíš udělat, abys vypékání nemusel opakovat zbytečně dlouho?",
      opts: ["Zavzdušňovat suchým dusíkem (nebo suchým vzduchem)", "Zavzdušňovat okolním vzduchem", "Po vypečení hned otevřít komoru"], ans: 0,
      a: R`<p>Po každém zavzdušnění se povrchy znovu pokryjí vodou a vypékání se musí opakovat. Suchý N₂ se adsorbuje přednostně a omezí adsorpci vody, čerpání pak trvá mnohem kratší dobu.</p>` }
  ]
},
{
  id: "vaf1-3", num: "1.3", kind: "Výpočet", src: "Okruh VAF_1, ot. 3",
  title: "Tlak 451 Pa v Torrech a milibarech",
  task: "Vyjádřete tlak 451 Pa v Torrech a v milibarech.",
  given: ["p = 451 Pa", "1 Torr = 133,3 Pa", "1 mbar = 100 Pa"],
  steps: [
    { q: "Tlak v Torrech", sym: "p", unit: "Torr", ans: 3.383,
      hint: "1 Torr = 101 325/760 = 133,3 Pa.",
      tex: R`p=\frac{451}{133{,}3}=3{,}38\ \mathrm{Torr}`, why: "Torr = 1 mm Hg." },
    { q: "Tlak v milibarech", sym: "p", unit: "mbar", ans: 4.51,
      hint: "1 bar = 10⁵ Pa, tedy 1 mbar = 100 Pa.",
      tex: R`p=\frac{451}{100}=4{,}51\ \mathrm{mbar}`, why: "Kontrola: 1 mbar = 0,75 Torr, 4,51 · 0,75 = 3,38 Torr." }
  ],
  tk: [[R`1\ \mathrm{Torr}=133{,}3\ \mathrm{Pa},\ 1\ \mathrm{mbar}=100\ \mathrm{Pa}`, "T"]]
},
{
  id: "vaf1-4", num: "1.4", kind: "Otázka", src: "Okruh VAF_1, ot. 4; skripta A, kap. 1.1.2", page: 5,
  title: "Vakuové technologie v oblastech tlaku a kritéria proveditelnosti",
  task: "Zdůvodněte použití vakuových technologií v různých oblastech tlaku. Jaká jsou v těchto oblastech kritéria pro posouzení proveditelnosti požadovaného procesu?",
  steps: [
    { q: "Jak se dělí oblasti vakua?",
      opts: ["hrubé 10⁵–10⁻¹ Pa, střední 10⁻¹–10⁻³ Pa, vysoké 10⁻³–10⁻⁶ Pa, ultravakuum pod 10⁻⁶ Pa", "hrubé 10⁵–10³ Pa, vysoké pod 10³ Pa", "hrubé 10⁵–1 Pa, ultravakuum pod 10⁻² Pa"], ans: 0,
      a: R`<p>Hranice se uvádějí různě (často i střední vakuum 10²–10⁻¹ Pa), důležitý je fyzikální rozdíl mezi oblastmi, viz další kroky.</p>` },
    { q: "Které hlavní kritérium rozhoduje o tom, jaké děje v aparatuře převládají?",
      kw: ["voln|drah"],
      hint: "Délka, kterou porovnáš s rozměrem aparatury.",
      a: R`<p><b>Střední volná dráha</b> $\bar l$ proti rozměru aparatury $a$ (vzduch: $\bar l\approx6{,}6\cdot10^{-3}/p$ [m; Pa]):</p>
<ul><li>$\bar l\ll a$: převládají srážky molekul mezi sebou, <b>objemové procesy</b>, viskózní proudění, plyn se čerpá jako celek</li>
<li>$\bar l\gg a$: molekuly narážejí hlavně na stěny, rozhodují <b>povrchové procesy</b> (desorpce), molekulární proudění, čerpají se jednotlivé částice</li></ul>` },
    { q: "Jaká další kritéria se používají? Vyber všechna.",
      opts: ["Doba vytvoření monomolekulární vrstvy (čistota povrchu)", "Koncentrace částic, tedy množství zbytkového plynu (čistota procesu)", "Počet dopadů molekul na plochu za sekundu", "Barva stěn aparatury"], ans: [0, 1, 2],
      a: R`<p><b>Monovrstva</b>: $t\approx3{,}2\cdot10^{-4}/p$ [s; Pa], při 10⁻⁴ Pa za ~3 s, pro hodinový experiment na čistém povrchu je potřeba pod 10⁻⁷ Pa. <b>Koncentrace</b> $N_V=p/kT$: kolik molekul zbytkového plynu se zabuduje do vrstvy nebo zreaguje. <b>Částicový déšť</b> $N_{St}=\tfrac14N_V\bar v$. Dále tepelná vodivost (izolace) a možnost výboje (Paschenův zákon).</p>` },
    { q: "Přiřaď typické technologie k oblastem tlaku.",
      a: R`<ul>
<li><b>Hrubé vakuum</b> (10⁵–10⁻¹ Pa): odstranění vzduchu a vlhkosti, sušení, lyofilizace, impregnace, vakuové balení, tvarování, odplynění tavenin, destilace; tepelná izolace (Dewarovy nádoby).</li>
<li><b>Střední vakuum</b> (10⁻¹–10⁻³ Pa): plazmatické procesy, <b>naprašování</b> (10⁻²–1 Pa Ar), suché leptání, PECVD, vakuové pece.</li>
<li><b>Vysoké vakuum</b> (10⁻³–10⁻⁶ Pa): <b>napařování</b> (volná dráha ≫ vzdálenost zdroj–substrát), elektronky, iontové a elektronové svazky, svařování elektronovým svazkem, hmotnostní spektrometry.</li>
<li><b>Ultravakuum</b> (pod 10⁻⁶ Pa): čisté povrchy, povrchová analýza (AES, XPS), elektronové mikroskopy, urychlovače, MBE, simulace kosmu.</li></ul>
<p>Při posouzení procesu se ptáš: musí částice doletět bez srážky? Jak čistý musí být povrch a jak dlouho? Kolik zbytkového plynu snese vrstva? Podle toho vybereš tlak, a tím vývěvy a vakuoměry.</p>` }
  ]
},
{
  id: "vaf1-5", num: "1.5", kind: "Výpočet", src: "Okruh VAF_1, ot. 5; skripta A, kap. 1.2", page: 9,
  title: "Číselná hodnota univerzální plynové konstanty",
  task: "Ze stavové rovnice odvoďte číselnou velikost univerzální plynové konstanty.",
  given: ["p_0 = 101 325 Pa", "T_0 = 273,15 K", "V_m = 22,414 m³/kmol (objem 1 kmol za normálních podmínek)"],
  steps: [
    { q: "Ze kterého tvaru stavové rovnice vyjdeš?",
      opts: ["pV = nR*T pro n = 1 kmol za normálních podmínek", "p = N_V kT", "pV = mRT pro m = 1 kg"], ans: 0,
      a: R`<p>Avogadrův zákon: 1 kmol libovolného plynu zaujímá za normálních podmínek stejný objem $V_m=22{,}414$ m³. Proto je $R^*=p_0V_m/T_0$ stejná pro všechny plyny.</p>` },
    { q: "Univerzální plynová konstanta R*", sym: "R*|R", unit: "J/(kmol·K)", ans: 8314, alt: [8310],
      hint: "R* = p_0 V_m / T_0.",
      tex: R`R^*=\frac{p_0V_m}{T_0}=\frac{101\,325\cdot22{,}414}{273{,}15}=8{,}314\cdot10^{3}\ \mathrm{J\,kmol^{-1}K^{-1}}`,
      why: "Rozměr: Pa·m³·kmol⁻¹·K⁻¹ = N·m·kmol⁻¹·K⁻¹ = J·kmol⁻¹·K⁻¹. V jednotkách mol: 8,314 J/(mol·K)." }
  ],
  tk: [[R`R^*=\frac{p_0V_m}{T_0}`, "d"]]
},
{
  id: "vaf1-6", num: "1.6", kind: "Výpočet", src: "Okruh VAF_1, ot. 6; skripta A, kap. 1.2", page: 9,
  title: "Číselná hodnota Boltzmannovy konstanty",
  task: "Ze stavové rovnice odvoďte číselnou velikost Boltzmannovy konstanty.",
  given: ["R* = 8,314·10³ J/(kmol·K)", "N_A = 6,022·10²⁶ kmol⁻¹"],
  steps: [
    { q: "Jak přejdeš od pV = nR*T k tvaru pro částice?",
      hint: "Látkové množství n = N/N_A, kde N je počet částic.",
      tex: R`pV=\frac{N}{N_A}R^*T\;\Rightarrow\;p=\frac{N}{V}\cdot\frac{R^*}{N_A}T=N_VkT,\qquad k=\frac{R^*}{N_A}`,
      why: "k je plynová konstanta připadající na jednu částici." },
    { q: "Boltzmannova konstanta k", sym: "k", unit: "×10⁻²³ J/K", ans: 1.381, alt: [1.38],
      hint: "k = R*/N_A.",
      tex: R`k=\frac{8{,}314\cdot10^{3}}{6{,}022\cdot10^{26}}=1{,}38\cdot10^{-23}\ \mathrm{J\,K^{-1}}`,
      why: "kT je tepelná energie jedné částice; při 300 K je kT = 4,14·10⁻²¹ J = 0,026 eV." },
    { q: "Kontrola: kolik molekul je v 1 m³ za normálních podmínek (Loschmidtovo číslo)?", sym: "N_L|N_V", unit: "×10²⁵ m⁻³", ans: 2.687,
      hint: "N_V = p_0/(k T_0).",
      tex: R`N_L=\frac{101\,325}{1{,}381\cdot10^{-23}\cdot273{,}15}=2{,}69\cdot10^{25}\ \mathrm{m^{-3}}`, why: "" }
  ],
  tk: [[R`k=\frac{R^*}{N_A}`, "T"], [R`p=N_VkT`, "T"]]
},

/* ---------- Okruh 2 ---------- */
{
  id: "vaf2-1", num: "2.1", kind: "Otázka", src: "Okruh VAF_2, ot. 1; skripta A, kap. 1.5", page: 22,
  title: "Střední volná dráha: definice, význam, vzorce",
  task: "a) Definujte parametr „střední volná dráha“ a vysvětlete jeho význam pro vakuovou techniku. Uveďte vzorec pro jeho výpočet b) z koncentrace částic, c) z tlaku (využijte p = N_V kT). d) Jaká bude střední volná dráha ve vzduchu (= v dusíku) při tlaku 1 Pa? (Použijte přibližný vzorec.)",
  steps: [
    { q: "a) Co je střední volná dráha?",
      kw: ["sraz"],
      hint: "Vzdálenost mezi čím?",
      a: R`<p>Průměrná vzdálenost, kterou molekula urazí mezi dvěma po sobě jdoucími <b>srážkami</b> s jinými molekulami: $\bar l=\bar v/z$, kde $z$ je počet srážek za sekundu. Molekula o průměru $d$ za 1 s „vymete“ válec o průřezu $\pi d^2$ a délce $\bar v$; srazí se se všemi molekulami, jejichž střed v něm leží: $z=\pi d^2\bar vN_V$.</p>` },
    { q: "b) Střední volná dráha z koncentrace:",
      opts: ["l = 1 / (√2 π d² N_V)", "l = √2 π d² N_V", "l = N_V / (π d²)", "l = kT / N_V"], ans: 0,
      a: R`<p>\[\bar l=\frac{1}{\sqrt2\,\pi d^2N_V}\] Faktor $\sqrt2$: srážejí se dva pohybující se terče (Maxwellovo rozdělení, relativní rychlost je $\sqrt2\,\bar v$).</p>` },
    { q: "c) Střední volná dráha z tlaku:",
      opts: ["l = kT / (√2 π d² p)", "l = p / (√2 π d² kT)", "l = √2 π d² p / (kT)"], ans: 0,
      a: R`<p>Dosazením $N_V=p/kT$: \[\bar l=\frac{kT}{\sqrt2\,\pi d^2p}\] Při stálé teplotě je $\bar l\cdot p$ = konst.: desetkrát nižší tlak, desetkrát delší dráha.</p>` },
    { q: "d) Střední volná dráha ve vzduchu při 1 Pa (přibližný vzorec)", sym: "l", unit: "mm", ans: 6.6, alt: [6.67, 8.4],
      hint: "Přibližný vzorec pro vzduch při pokojové teplotě: l [m] ≈ 6,6·10⁻³ / p [Pa].",
      tex: R`\bar l\approx\frac{6{,}6\cdot10^{-3}}{p}=\frac{6{,}6\cdot10^{-3}}{1}=6{,}6\cdot10^{-3}\ \mathrm m=6{,}6\ \mathrm{mm}`,
      why: "Přesně pro vzduch (d = 3,74·10⁻¹⁰ m, 300 K) vyjde 6,67 mm, pro dusík (d = 3,3·10⁻¹⁰ m) asi 8,4 mm." },
    { q: "a) Jaký má střední volná dráha význam pro vakuovou techniku?",
      a: R`<p>Je to <b>hlavní kritérium</b> pro chování plynu v aparatuře s rozměrem $a$:</p>
<ul><li>$\bar l\ll a$: převládají vzájemné srážky, objemové procesy, viskózní proudění, plyn se čerpá jako celek (rotační vývěvy)</li>
<li>$\bar l\approx a$: přechodová oblast</li>
<li>$\bar l\gg a$: srážky se stěnou, rozhodují povrchové procesy, molekulární a efúzní proudění, čerpají se jednotlivé částice (difúzní, turbomolekulární, sorpční vývěvy)</li></ul>
<p>Podle ní se určuje druh proudění v potrubí, horní mez tepelných vakuoměrů, pracovní tlak napařování (bezsrážkový let) a naprašování, minimum Paschenovy křivky.</p>` }
  ],
  tk: [[R`\bar l=\frac{kT}{\sqrt2\pi d^2p}`, "T"], [R`\bar l_{vz}\approx\frac{6{,}6\cdot10^{-3}}{p}\ \mathrm{[m;\,Pa]}`, "T"]]
},
{
  id: "vaf2-2", num: "2.2", kind: "Výpočet", src: "Okruh VAF_2, ot. 2; skripta A, kap. 1.4 (str. 23)", page: 21,
  title: "Kolik částic dopadne při 1 Pa na 1 mm²",
  task: "Kolik částic dopadne při tlaku 1 Pa na plochu 1 mm² za sekundu? (Využijte p = N_V kT.)",
  given: ["p = 1 Pa", "T = 300 K", "vzduch M = 29", "A = 1 mm² = 10⁻⁶ m²"],
  steps: [
    { q: "Koncentrace molekul", sym: "N_V", unit: "×10²⁰ m⁻³", ans: 2.414,
      hint: "N_V = p/(kT).", tex: R`N_V=\frac{p}{kT}=\frac{1}{1{,}381\cdot10^{-23}\cdot300}=2{,}41\cdot10^{20}\ \mathrm{m^{-3}}`, why: "" },
    { q: "Střední rychlost molekul vzduchu", sym: "v", unit: "m/s", ans: 468, alt: [476],
      hint: "v̄ = √(8R*T/(πM)).", tex: R`\bar v=\sqrt{\frac{8\cdot8{,}314\cdot10^{3}\cdot300}{\pi\cdot29}}=468\ \mathrm{m/s}`,
      why: "Pro dusík (M = 28) 476 m/s." },
    { q: "Počet dopadů na 1 m² za 1 s (částicový déšť)", sym: "N_St", unit: "×10²² m⁻²s⁻¹", ans: 2.824, alt: [2.874],
      hint: "N_St = ¼ N_V v̄. Čtvrtina: jen část molekul letí ke stěně a jen složka rychlosti kolmá ke stěně.",
      tex: R`N_{St}=\tfrac14N_V\bar v=\tfrac14\cdot2{,}41\cdot10^{20}\cdot468=2{,}82\cdot10^{22}\ \mathrm{m^{-2}s^{-1}}`, why: "" },
    { q: "Počet dopadů na 1 mm² za 1 s", sym: "N", unit: "×10¹⁶ s⁻¹", ans: 2.824, alt: [2.874],
      hint: "Vynásob plochou 10⁻⁶ m².", tex: R`N=N_{St}A=2{,}82\cdot10^{22}\cdot10^{-6}=2{,}8\cdot10^{16}\ \mathrm{s^{-1}}`,
      why: "S dusíkem 2,9·10¹⁶ s⁻¹. Povrch má ~10¹³ míst na mm², pokryje se tedy za ~10⁻³ s (při 1 Pa)." }
  ],
  tk: [[R`N_{St}=\tfrac14N_V\bar v`, "T"], [R`N_V=\frac{p}{kT}`, "T"]]
},
{
  id: "vaf2-3", num: "2.3", kind: "Výpočet", src: "Okruh VAF_2, ot. 3; skripta A, kap. 1.3", page: 13,
  title: "Poměr pravděpodobné, střední a efektivní rychlosti",
  task: "Vypočtěte vzájemný poměr rychlostí částic v plynu: pravděpodobná : střední : efektivní. (Efektivní = střední kvadratická; dosaďte rovnice do poměru x : y : z, proměnné se vykrátí a zbudou jen čísla.)",
  steps: [
    { q: "Napiš vztahy pro tři rychlosti.",
      opts: ["v_p = √(2RT), v̄ = √(8RT/π), v_ef = √(3RT)", "v_p = √(3RT), v̄ = √(2RT), v_ef = √(8RT/π)", "všechny = √(kT/μ)"], ans: 0,
      a: R`<p>$R=R^*/M$, tedy $RT=kT/\mu$. Pravděpodobná je v maximu Maxwellovy funkce, střední je průměr, efektivní je odmocnina ze středního kvadrátu.</p>` },
    { q: "Dosaď do poměru a vykrať.",
      tex: R`v_p:\bar v:v_{ef}=\sqrt{2RT}:\sqrt{\tfrac{8RT}{\pi}}:\sqrt{3RT}=\sqrt2:\sqrt{\tfrac8\pi}:\sqrt3`,
      hint: "Vytkni √(RT) a vyděl celý poměr √2.", why: "" },
    { q: "Střední ku pravděpodobné", sym: "v/vp", unit: "", ans: 1.128,
      hint: "√(8/π) / √2 = √(4/π).", tex: R`\frac{\bar v}{v_p}=\sqrt{\frac4\pi}=1{,}128`, why: "" },
    { q: "Efektivní ku pravděpodobné", sym: "vef/vp", unit: "", ans: 1.225,
      hint: "√3 / √2.", tex: R`\frac{v_{ef}}{v_p}=\sqrt{\frac32}=1{,}225`,
      why: "Výsledek: v_p : v̄ : v_ef = 1 : 1,13 : 1,22. Pro N₂ při 300 K: 422 : 476 : 517 m/s." }
  ],
  tk: [[R`v_p:\bar v:v_{ef}=1:1{,}13:1{,}22`, "T"]]
},
{
  id: "vaf2-4", num: "2.4", kind: "Otázka", src: "Okruh VAF_2, ot. 4; skripta A, př. 1.2", page: 16,
  img: "img/maxwell.png", w: 1100, h: 948,
  title: "Maxwellovo rozdělení: vliv teploty a hmotnosti",
  task: "Nakreslete, jak se změní průběh Maxwellova rozložení rychlosti částic v plynu: a) při snížení a zvýšení teploty, b) při zvětšení a zmenšení hmotnosti částic.",
  steps: [
    { q: "Jaký tvar má Maxwellova funkce?",
      a: R`<p>\[f(v)=4\pi\left(\frac{1}{2\pi RT}\right)^{3/2}v^2\,e^{-\frac{v^2}{2RT}},\qquad RT=\frac{R^*T}{M}=\frac{kT}{\mu}\]</p>
<p>Součin paraboly $v^2$ a klesající exponenciály: z nuly roste, má maximum (v_p) a dlouhý „ocas“ k vysokým rychlostem. Plocha pod křivkou je vždy 1.</p>` },
    { q: "a) Co se stane s křivkou při zvýšení teploty?",
      opts: ["Maximum se posune doprava a sníží se, křivka se rozšíří", "Maximum se posune doleva a zvýší se", "Křivka se jen posune nahoru"], ans: 0,
      a: R`<p>Rychlosti rostou s $\sqrt T$, takže maximum jde doprava. Plocha musí zůstat 1, proto je křivka nižší a širší. <b>Při snížení teploty</b> naopak: maximum doleva a výš, křivka užší.</p>` },
    { q: "b) Co se stane při zvětšení hmotnosti částic?",
      opts: ["Maximum se posune doleva a zvýší se (jako při snížení teploty)", "Maximum se posune doprava a sníží se", "Hmotnost tvar nemění"], ans: 0,
      a: R`<p>Ve funkci vystupuje jen poměr $T/M$. Těžší molekuly jsou pomalejší ($v\propto1/\sqrt M$): maximum doleva a výš. <b>Lehčí částice</b> (H₂, He): maximum doprava a níž, jako vyšší teplota.</p>`,
      why: "Na zkoušce nakresli tři křivky do jednoho grafu (osa v, osa f(v)) a popiš, která je vyšší T nebo menší M." }
  ],
  tk: [[R`v\propto\sqrt{\frac TM}`, "T"]]
},
{
  id: "vaf2-5", num: "2.5", kind: "Otázka", src: "Okruh VAF_2, ot. 5; skripta A, kap. 1.4 (str. 23–24)", page: 19,
  title: "Tlakové působení plynu",
  task: "Vysvětlete tlakové působení plynu (viz skripta str. 23, 24).",
  steps: [
    { q: "Jakou hybnost předá stěně jedna molekula při pružném odrazu (kolmý dopad rychlostí v)?",
      opts: ["2μv", "μv", "μv²/2", "0"], ans: 0,
      a: R`<p>Před dopadem má hybnost $\mu v$, po odrazu $-\mu v$. Změna hybnosti molekuly je $2\mu v$ a stejnou hybnost přijme stěna. Tlak je síla na plochu = hybnost předaná jednotkové ploše za jednotku času.</p>` },
    { q: "Kolik molekul narazí na jednotku plochy za sekundu ve zjednodušeném modelu (třetina molekul letí v každém ze tří směrů)?",
      opts: ["⅙ N_V v", "N_V v", "½ N_V v", "¼ N_V v²"], ans: 0,
      a: R`<p>Třetina molekul se pohybuje ve směru kolmém ke stěně, z ní polovina směrem ke stěně: $\tfrac16N_Vv$. (Přesný výpočet přes Maxwellovo rozdělení a úhly dá částicový déšť $\tfrac14N_V\bar v$.)</p>` },
    { q: "Odvoď tlak plynu.",
      hint: "p = (počet dopadů za 1 s na 1 m²) · (hybnost předaná jedním dopadem); místo v² použij střední kvadrát v_ef².",
      tex: R`p=\tfrac16N_Vv\cdot2\mu v=\tfrac13N_V\mu v_{ef}^2=\tfrac23N_V\cdot\tfrac12\mu v_{ef}^2`,
      why: "Tlak je ⅔ hustoty kinetické energie molekul. Nezávisí na druhu plynu, jen na koncentraci a energii částic." },
    { q: "Co dostaneš porovnáním s p = N_V kT?",
      a: R`<p>$\tfrac13N_V\mu v_{ef}^2=N_VkT\;\Rightarrow\;v_{ef}=\sqrt{\frac{3kT}{\mu}}=\sqrt{3RT}$ a $\tfrac12\mu v_{ef}^2=\tfrac32kT$: <b>teplota je mírou střední kinetické energie molekul</b>. Tlak plynu tedy vzniká nárazy molekul na stěnu; při nízkém tlaku jich je málo, ale každá předá stejnou hybnost. Na tomto silovém působení jsou založené absolutní vakuoměry (U-trubice, membránové).</p>` }
  ],
  tk: [[R`p=\tfrac13N_V\mu v_{ef}^2`, "d"]]
},
{
  id: "vaf2-6", num: "2.6", kind: "Výpočet", src: "Okruh VAF_2, ot. 6; skripta A, kap. 1.2 (str. 15–16)", page: 33,
  title: "Měrná hmotnost plynu γ a γ₁ při jednotkovém tlaku",
  task: "a) Vyjádřete měrnou hmotnost plynu γ a měrnou hmotnost plynu γ₁ při jednotkovém tlaku. b) Jaká bude měrná hmotnost vzduchu při tlaku 1 Pa?",
  given: ["M_vzduch = 29 kg/kmol", "T = 300 K", "p = 1 Pa"],
  steps: [
    { q: "a) Odvoď γ a γ₁ ze stavové rovnice.",
      hint: "γ = m/V; z pV = (m/M) R* T vyjádři m/V, pak vyděl tlakem.",
      tex: R`pV=\frac{m}{M}R^*T\;\Rightarrow\;\gamma=\frac{m}{V}=\frac{pM}{R^*T},\qquad\gamma_1=\frac{\gamma}{p}=\frac{M}{R^*T}\ \ \mathrm{[kg\,m^{-3}Pa^{-1}]}`,
      why: "γ₁ je hustota plynu při tlaku 1 Pa; hustota při jiném tlaku je γ = γ₁ p. Proto se jím snadno přepočítá tlak (objemový proud) na hmotnost: m = γ₁ pV, q_m = γ₁ q." },
    { q: "b) Měrná hmotnost vzduchu při 1 Pa", sym: "γ|γ_1|gamma", unit: "×10⁻⁵ kg/m³", ans: 1.163, alt: [1.19],
      hint: "γ₁ = M / (R* T), při p = 1 Pa je γ = γ₁.",
      tex: R`\gamma_1=\frac{29}{8{,}314\cdot10^{3}\cdot300}=1{,}16\cdot10^{-5}\ \mathrm{kg\,m^{-3}}\ \text{při 1 Pa}`,
      why: "Při 293 K vyjde 1,19·10⁻⁵. Za atmosférického tlaku je to ~1,2 kg/m³, tedy 10⁵× víc." }
  ],
  tk: [[R`\gamma_1=\frac{M}{R^*T}`, "T"], [R`\gamma=\gamma_1p`, "T"]]
},

/* ---------- Okruh 3 ---------- */
{
  id: "vaf3-1", num: "3.1", kind: "Otázka", src: "Okruh VAF_3, ot. 1; skripta B, kap. 5.1.3", page: 5,
  title: "Objemový proud plynu, čerpací rychlost a tlak",
  task: "a) Definujte objemový proud plynu. Jaké jsou obvyklé jednotky? b) Definujte čerpací rychlost vývěvy. Jaké jsou obvyklé jednotky? c) Jak spolu navzájem souvisí objemový proud plynu, čerpací rychlost vývěvy a tlak v aparatuře?",
  steps: [
    { q: "a) Objemový proud plynu je:",
      opts: ["q = pV/t", "q = V/t", "q = m/t", "q = p/t"], ans: 0,
      a: R`<p>Množství plynu vyjádřené součinem $pV$ za čas: $q=\frac{pV}{t}$. Jednotky: <b>Pa·m³/s, Pa·l/s</b>, mbar·l/s, Torr·l/s, sccm (1 sccm ≈ 1,67 Pa·l/s). Součin pV je úměrný počtu molekul (při dané teplotě).</p>` },
    { q: "b) Čerpací rychlost vývěvy je:",
      opts: ["S = V/t, objem odčerpaný za jednotku času při tlaku na vstupu", "S = pV/t", "S = p/t", "S = m/t"], ans: 0,
      a: R`<p>$S=\frac{V}{t}$: objem plynu (měřený při tlaku na vstupu vývěvy), který vývěva odčerpá za jednotku času. Jednotky: <b>l/s, m³/s, m³/h</b> (1 l/s = 3,6 m³/h).</p>` },
    { q: "c) Jak spolu souvisí q, S a p?",
      opts: ["q = p·S", "q = S/p", "q = p/S", "q = p + S"], ans: 0,
      a: R`<p>\[q=\frac{pV}{t}=p\,S\] Při daném proudu plynu do aparatury (desorpce, netěsnosti, proces) se ustálí tlak $p=q/S$. Nejnižší dosažitelný tlak je <b>mezní tlak</b> $p_\infty=q/S_{ef}$.</p>` },
    { q: "Vývěva 100 l/s udržuje tlak 10⁻² Pa. Jaký proud plynu čerpá?", sym: "q", unit: "Pa·l/s", ans: 1,
      hint: "q = p S.", tex: R`q=pS=10^{-2}\cdot100=1\ \mathrm{Pa\,l/s}`, why: "" }
  ],
  tk: [[R`q=\frac{pV}{t}=pS`, "T"]]
},
{
  id: "vaf3-2", num: "3.2", kind: "Výpočet", src: "Okruh VAF_3, ot. 2; skripta A, kap. 2.1", page: 33,
  title: "Přepočet objemového a hmotnostního proudu",
  task: "a) Jak přepočítáme objemový proud plynu na hmotnostní? b) Jak přepočítáme hmotnostní proud plynu na objemový? Spočítej hmotnostní proud vzduchu pro q = 10 Pa·l/s.",
  given: ["M_vzduch = 29", "T = 300 K", "q = 10 Pa·l/s"],
  steps: [
    { q: "a) Odvoď přepočet objemového proudu na hmotnostní.",
      hint: "q_m = m/t a ze stavové rovnice m = γ₁ pV.",
      tex: R`q_m=\frac{m}{t}=\frac{\gamma_1\,pV}{t}=\gamma_1\,q,\qquad\gamma_1=\frac{M}{R^*T}`,
      why: "q musí být v Pa·m³/s, aby q_m vyšel v kg/s." },
    { q: "b) Hmotnostní proud na objemový:",
      opts: ["q = q_m/γ₁ = q_m R*T/M", "q = q_m γ₁", "q = q_m M/(R*T)"], ans: 0,
      a: R`<p>\[q=\frac{q_m}{\gamma_1}=q_m\frac{R^*T}{M}\] Používá se třeba, když technologie uvolňuje známou hmotnost plynu (tavení kovu s vodíkem) a potřebuješ čerpací rychlost $S=q/p$.</p>` },
    { q: "γ₁ pro vzduch", sym: "γ_1|gamma", unit: "×10⁻⁵ kg·m⁻³·Pa⁻¹", ans: 1.163,
      hint: "γ₁ = M/(R*T).", tex: R`\gamma_1=\frac{29}{8{,}314\cdot10^{3}\cdot300}=1{,}163\cdot10^{-5}`, why: "" },
    { q: "Hmotnostní proud vzduchu pro q = 10 Pa·l/s", sym: "q_m", unit: "×10⁻⁷ kg/s", ans: 1.163,
      hint: "Převeď 10 Pa·l/s = 10⁻² Pa·m³/s a vynásob γ₁.",
      tex: R`q_m=\gamma_1q=1{,}163\cdot10^{-5}\cdot10^{-2}=1{,}16\cdot10^{-7}\ \mathrm{kg/s}`, why: "Asi 10 g vzduchu za den." }
  ],
  tk: [[R`q_m=\gamma_1q`, "T"], [R`q=q_m\frac{R^*T}{M}`, "T"]]
},
{
  id: "vaf3-3", num: "3.3", kind: "Otázka", src: "Okruh VAF_3, ot. 3; skripta A, kap. 2.2", page: 34,
  title: "Vakuová vodivost potrubí",
  task: "a) Jak je definována vakuová vodivost potrubí? b) Jaké jsou její jednotky?",
  steps: [
    { q: "a) Definice vakuové vodivosti:",
      opts: ["C = q / (p₁ − p₂), proud plynu dělený rozdílem tlaků na koncích", "C = (p₁ − p₂) / q", "C = p₁ S", "C = V/t"], ans: 0,
      a: R`<p>Obdoba Ohmova zákona ($I=U/R$): proud plynu odpovídá proudu, rozdíl tlaků napětí. Odpor potrubí $Z=\frac{p_1-p_2}{q}$, vodivost $C=\frac1Z=\frac{q}{p_1-p_2}$.</p>` },
    { q: "b) Jednotka vodivosti:",
      opts: ["l/s (m³/s), stejná jako čerpací rychlost", "Pa·l/s", "Pa/s", "S (siemens)"], ans: 0,
      a: R`<p>$\frac{\mathrm{Pa\,l/s}}{\mathrm{Pa}}=\mathrm{l/s}$. Proto lze vodivost a čerpací rychlost přímo skládat: $\frac1{S_{ef}}=\frac1{S_0}+\frac1C$.</p>` },
    { q: "Jak se skládají vodivosti?",
      opts: ["sériově 1/C = Σ 1/C_i, paralelně C = Σ C_i", "sériově C = Σ C_i, paralelně 1/C = Σ 1/C_i", "vždy se sčítají"], ans: 0,
      a: R`<p>Jako elektrické vodivosti. Výsledná vodivost série je menší než nejmenší z nich. Vodivost závisí na druhu proudění: viskózní $\propto D^4p/L$, molekulární $\propto D^3/L$, efúzní (otvor) $\propto D^2$.</p>` }
  ],
  tk: [[R`C=\frac{q}{p_1-p_2}`, "T"]]
},
{
  id: "vaf3-4", num: "3.4", kind: "Otázka", src: "Okruh VAF_3, ot. 4; skripta B, kap. 5.1.2", page: 5,
  title: "Rovnice kontinuity",
  task: "a) Vysvětlete fyzikální význam rovnice kontinuity. b) Jaký je význam rovnice kontinuity ve vakuové technice?",
  steps: [
    { q: "a) Co rovnice kontinuity vyjadřuje?",
      opts: ["Zákon zachování hmoty: v ustáleném stavu prochází každým průřezem sériově zapojených částí stejný proud plynu", "Tlak je všude v aparatuře stejný", "Čerpací rychlost je všude stejná"], ans: 0,
      a: R`<p>Plyn se nikde nehromadí ani neztrácí, takže $q_1=q_2=\dots$, tedy \[p_1S_1=p_2S_2=q\] Kde je tlak nízký, musí být čerpací rychlost (objemový tok) velká, a naopak.</p>` },
    { q: "b) K čemu se ve vakuové technice používá?",
      a: R`<p>Ke <b>dimenzování sériově řazených vývěv</b> (vysokovakuová vývěva + předvývěva) a potrubí. Vysokovakuová vývěva při malém tlaku potřebuje velkou čerpací rychlost, předvývěva pracující při vyšším tlaku může mít čerpací rychlost mnohem menší. Spolu s definicí vodivosti z ní plyne vztah pro efektivní čerpací rychlost $S_{ef}=\frac{S_0C}{S_0+C}$.</p>` },
    { q: "Difúzní vývěva 1000 l/s pracuje při 10⁻² Pa a předvývěva má udržet 5 Pa. Jakou čerpací rychlost potřebuje předvývěva?", sym: "S_2", unit: "l/s", ans: 2,
      hint: "Stejný proud: S₂ = p₁ S₁ / p₂.",
      tex: R`S_2=\frac{p_1S_1}{p_2}=\frac{10^{-2}\cdot1000}{5}=2\ \mathrm{l/s}=7{,}2\ \mathrm{m^3/h}`,
      why: "Předvývěva má 500× menší čerpací rychlost, protože pracuje při 500× vyšším tlaku." }
  ],
  tk: [[R`p_1S_1=p_2S_2=q`, "T"]]
},
{
  id: "vaf3-5", num: "3.5", kind: "Otázka", src: "Okruh VAF_3, ot. 5; skripta B, kap. 5.1.3", page: 6,
  img: "img/sef.png", w: 405, h: 470,
  title: "Jmenovitá a efektivní čerpací rychlost",
  task: "a) Jak je definována jmenovitá čerpací rychlost vývěvy? b) Jak je definována efektivní čerpací rychlost vývěvy?",
  steps: [
    { q: "a) Jmenovitá čerpací rychlost S₀ je:",
      opts: ["čerpací rychlost měřená přímo na vstupu (sacím hrdle) vývěvy", "čerpací rychlost v místě čerpaného prostoru za potrubím", "největší čerpací rychlost při atmosférickém tlaku"], ans: 0,
      a: R`<p>Udává ji výrobce, $S_0=V/t$ na vstupní přírubě vývěvy. Závisí na tlaku: v pracovním rozsahu je přibližně stálá, u mezního tlaku vývěvy klesne k nule.</p>` },
    { q: "b) Efektivní čerpací rychlost S_ef je:",
      opts: ["čerpací rychlost v místě čerpaného prostoru, zmenšená vodivostí potrubí", "S₀ + C", "čerpací rychlost předvývěvy"], ans: 0,
      a: R`<p>Čerpací rychlost, kterou „vidí“ čerpaný prostor, když vývěvu připojíme potrubím o vodivosti $C$: \[\frac1{S_{ef}}=\frac1{S_0}+\frac1C\;\Rightarrow\;S_{ef}=\frac{S_0C}{S_0+C}\] Je vždy menší než menší z hodnot $S_0$ a $C$. Vodivost potrubí má být aspoň 10× větší než $S_0$.</p>` },
    { q: "Vývěva 600 l/s, potrubí 2000 l/s. Efektivní čerpací rychlost?", sym: "S_ef", unit: "l/s", ans: 461.5,
      hint: "S_ef = S₀C/(S₀ + C).", tex: R`S_{ef}=\frac{600\cdot2000}{2600}=461{,}5\ \mathrm{l/s}`, why: "I trojnásobně vodivější potrubí sebere čtvrtinu čerpací rychlosti." }
  ],
  tk: [[R`S_{ef}=\frac{S_0C}{S_0+C}`, "T"]]
},
{
  id: "vaf3-6", num: "3.6", kind: "Výpočet", src: "Okruh VAF_3, ot. 6; Vakuová technika, př. 7.1 (str. 53)", page: 53,
  img: "img/sef.png", w: 405, h: 470,
  title: "Příklad 7.1: vodivost potrubí pro 30 % čerpací rychlosti",
  task: "a) Při čerpání vakuového výrobku vývěvou s čerpací rychlostí S₀ = 30 l/s chceme využít tuto čerpací rychlost alespoň na 30 %. Jak musíme volit vodivost potrubí? Potřebné vztahy podrobně odvoďte. b) Ukažte, jak se z výsledku odvodí vztahy pro vzájemný přepočet S₀ a S_ef při znalosti vodivosti potrubí C.",
  given: ["S₀ = 30 l/s", "S_ef ≥ 0,3 S₀"],
  steps: [
    { q: "Požadovaná efektivní čerpací rychlost", sym: "S_ef|S_1", unit: "l/s", ans: 9,
      hint: "30 % z 30 l/s.", tex: R`S_1=S_{ef}=0{,}3\cdot30=9\ \mathrm{l/s}`, why: "" },
    { q: "a) Odvoď vztah pro vodivost potrubí z definice vodivosti a rovnice kontinuity.",
      hint: "C = q/(p₁ − p₀), q = p₁S₁ = p₀S₀, dosaď p₁ = q/S₁ a p₀ = q/S₀.",
      tex: R`C=\frac{q}{p_1-p_0}=\frac{q}{\frac{q}{S_1}-\frac{q}{S_0}}=\frac{1}{\frac1{S_1}-\frac1{S_0}}=\frac{S_0S_{ef}}{S_0-S_{ef}}`,
      why: "Index 1 je čerpaný výrobek (na vstupu potrubí), index 0 vstup vývěvy." },
    { q: "a) Potřebná vodivost potrubí", sym: "C", unit: "l/s", ans: 12.86,
      hint: "Dosaď S₀ = 30 a S_ef = 9.",
      tex: R`C=\frac{30\cdot9}{30-9}=\frac{270}{21}=12{,}86\ \mathrm{l/s}`,
      why: "Potrubí musí mít aspoň 12,9 l/s. Pro 90 % by bylo potřeba 9 S₀ = 270 l/s." },
    { q: "b) Odvoď S_ef ze znalosti S₀ a C.",
      hint: "Vyjdi z 1/C = 1/S_ef − 1/S₀.",
      tex: R`\frac1{S_{ef}}=\frac1{S_0}+\frac1C\;\Rightarrow\;S_{ef}=\frac{S_0C}{S_0+C}`, why: "Kontrola: 30·12,86/42,86 = 9 l/s." },
    { q: "b) Odvoď potřebné S₀ ze zadaného S_ef a C.",
      hint: "Z téhož vztahu vyjádři S₀.",
      tex: R`\frac1{S_0}=\frac1{S_{ef}}-\frac1C\;\Rightarrow\;S_0=\frac{S_{ef}C}{C-S_{ef}}`,
      why: "Je-li C ≤ S_ef, vyjde S₀ nekonečná nebo záporná: s takovým potrubím požadovanou efektivní čerpací rychlost nedosáhneš žádnou vývěvou." }
  ],
  tk: [[R`C=\frac{S_{ef}S_0}{S_0-S_{ef}}`, "T"], [R`S_0=\frac{S_{ef}C}{C-S_{ef}}`, "T"]]
}

]);
})();

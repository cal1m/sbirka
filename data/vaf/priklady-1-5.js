/* Kapitoly 1–5: plyn v rovnováze, kinetická teorie, transportní jevy, proud plynu a čerpání, proudění a vodivost.
   Podklady: Vacuum Technology A a B (Boušek 2025), Vakuová technika (Boušek 2005, dodatek s řešeními),
   staré zkoušky MVAF-A, MPA-VAF_B, MVAF-D. Výsledky jsou přepočítané (R* = 8,314·10³ J/(kmol·K), k = 1,381·10⁻²³ J/K). */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- 1. Zákony ideálního plynu, stavová rovnice ---------- */
{
  id: "vaf1-1", num: "1.1", kind: "Otázka", src: "Zkouška MVAF-D, ot. 2; skripta A", page: 5,
  title: "Jednotky tlaku a jejich přepočet",
  task: "a) Uveď alespoň tři jednotky tlaku. b) Jak jsou definované? c) Jaký je jejich vzájemný přepočet?",
  steps: [
    { q: "Jak je definován tlak a jednotka 1 Pa?",
      kw: ["sil|newton|n/m", "ploch|m2|metr"],
      hint: "Síla na plochu: napiš, co dělíš čím a jaká je jednotka.",
      a: R`<p>Tlak je síla rovnoměrně rozložená na rovinné ploše, kolmá k ní: $p = F/S$. <b>1 Pa = 1 N·m⁻²</b>. Plyn tlačí na stěnu tím, že do ní narážejí molekuly a předávají jí hybnost.</p>` },
    { q: "Kolik Pa je 1 Torr (1 mm Hg)?", sym: "p", unit: "Pa", ans: 133.3,
      hint: "1 atm = 760 Torr = 101 325 Pa.",
      tex: R`1\ \mathrm{Torr} = \frac{101\,325}{760} = 133{,}3\ \mathrm{Pa}`,
      why: "Torr = výška rtuťového sloupce v mm. 1 mikron (1 µ) = 1 mTorr." },
    { q: "Kolik Pa je 1 mbar?", sym: "p", unit: "Pa", ans: 100,
      hint: "1 bar = 10⁵ Pa.", tex: R`1\ \mathrm{mbar} = 10^{-3}\cdot10^{5} = 100\ \mathrm{Pa} = 0{,}75\ \mathrm{Torr}`, why: "" },
    { q: "Kolik Torr je 1 Pa?", sym: "p", unit: "Torr", ans: 0.0075,
      hint: "Obrácená hodnota 133,3.", tex: R`1\ \mathrm{Pa} = \frac{1}{133{,}3} = 7{,}5\cdot10^{-3}\ \mathrm{Torr}`, why: "" },
    { q: "Shrň jednotky a přepočty, které na zkoušce chtějí.",
      a: R`<ul>
<li><b>Pa</b> = N·m⁻² (SI)</li>
<li><b>Torr</b> = 1 mm Hg = 133,3 Pa; 1 Pa = 7,5·10⁻³ Torr; 1 mTorr = 1 µ (mikron Hg)</li>
<li><b>mbar</b> = 100 Pa = 0,75 Torr; 1 bar = 10⁵ Pa</li>
<li><b>atm</b> = 760 Torr = 1,0133 bar = 1,0133·10⁵ Pa</li>
<li><b>psi</b> = 6895 Pa = 51,7 Torr (ve vakuu se nepoužívá)</li>
</ul><p>Oblasti tlaku: hrubé vakuum 10⁵–10⁻¹ Pa, střední 10⁻¹–10⁻³ Pa, vysoké 10⁻³–10⁻⁶ Pa, ultravakuum pod 10⁻⁶ Pa.</p>` }
  ]
},
{
  id: "vaf1-2", num: "1.2", kind: "Otázka", src: "Skripta A, kap. 1.1", page: 7,
  title: "Zákony ideálního plynu: Boyle-Mariotte, Gay-Lussac, Dalton",
  task: "Vysvětli zákony ideálního plynu a jak z Gay-Lussacova zákona vznikla Kelvinova stupnice.",
  steps: [
    { q: "Co platí při izotermickém ději s plynem o stálé hmotnosti (Boyle-Mariottův zákon)?",
      opts: ["pV = konst.", "V/T = konst.", "p/T = konst.", "p = konst."], ans: 0,
      a: R`<p>$p_1V_1 = p_2V_2 = \text{konst.}$ při $T$ = konst. Izoterma v diagramu $p$–$V$ je větev hyperboly. U reálného plynu platí jen přibližně (velký tlak, nízká teplota).</p>` },
    { q: "Co platí při izobarickém ději (Gay-Lussacův zákon, v angličtině Charlesův)?",
      opts: ["V = V_0(1 + α θ), tedy V ∝ T", "pV = konst.", "p ∝ 1/T", "V nezávisí na teplotě"], ans: 0,
      a: R`<p>$V = V_0(1+\alpha_T\theta)$, kde $\theta$ je teplota ve °C a $\alpha_T = 1/273{,}15\ \mathrm{K^{-1}}$ je stejné pro všechny plyny. Úpravou $V = V_0\alpha_T(273{,}15+\theta) = V_0\alpha_T T$: objem je přímo úměrný <b>termodynamické teplotě</b>.</p>` },
    { q: "Jak z Gay-Lussacova zákona vyplývá Kelvinova stupnice? Napiš, kde leží její počátek.",
      kw: ["273"],
      hint: "Kdy by podle V = V_0(1 + θ/273,15) byl objem nulový?",
      a: R`<p>Objem by klesl na nulu při $\theta = -1/\alpha_T = -273{,}15\ ^\circ\mathrm{C}$. Lord Kelvin tam položil počátek nové stupnice: $T = 273{,}15 + \theta$. Teploty 0 K nelze dosáhnout, stupnice ale platí.</p>` },
    { q: "Co říká Daltonův zákon?",
      kw: ["parcial|soucet|souctem"],
      hint: "Jak se sčítají tlaky jednotlivých složek směsi?",
      a: R`<p>Celkový tlak směsi plynů je <b>součet parciálních tlaků</b> složek: $p = p_1 + p_2 + \dots$ Každá složka se chová, jako by v objemu byla sama ($p_i = N_{Vi}kT$). Ve vakuové technice: každý plyn se čerpá „sám za sebe“ (např. helium a vodík se čerpají hůř než dusík).</p>` },
    { q: "Spojením kterých zákonů vznikla stavová rovnice?",
      opts: ["Boyle-Mariottova a Gay-Lussacova (Clapeyron)", "Daltonova a Henryho", "Paschenova a Townsendova"], ans: 0,
      a: R`<p>B. Clapeyron spojil oba zákony: $\frac{pV}{T} = p_0V_0\alpha_T = $ konst. Pro 1 kmol je to univerzální plynová konstanta $R^*$.</p>` }
  ]
},
{
  id: "vaf1-3", num: "1.3", kind: "Otázka", src: "Zkouška MPA-VAF_B, ot. 6; skripta A, kap. 1.2", page: 9,
  title: "Tvary stavové rovnice a konstanty",
  task: "Ze stavové rovnice vyjádři tlak plynu a) pomocí hmotnosti plynu, b) pomocí koncentrace, c) pomocí látkového množství v kilomolech. Ke všemu uveď hodnoty a rozměry konstant.",
  steps: [
    { q: "a) Tlak pomocí hmotnosti plynu m:",
      opts: ["p = m R* T / (M V)", "p = m k T / V", "p = M R* T / (m V)", "p = m V / (R* T)"], ans: 0,
      a: R`<p>$pV = \frac{m}{M}R^*T = mRT$, kde $R = R^*/M$ je měrná plynová konstanta daného plynu [J·kg⁻¹·K⁻¹] a $M$ hmotnost kilomolu [kg·kmol⁻¹].</p>` },
    { q: "b) Tlak pomocí koncentrace částic N_V:",
      kw: ["nvkt|nkt|kt"],
      hint: "Napiš rovnici ve tvaru p = …",
      a: R`<p>$p = N_V k T$, $N_V = N/V$ [m⁻³]. Tlak závisí jen na koncentraci a teplotě, <b>ne na druhu plynu</b>. Tento tvar popisuje chování jednotlivých částic, hodí se pro nízké tlaky. $kT$ je energie připadající na jednu částici.</p>` },
    { q: "c) Tlak pomocí látkového množství n [kmol]:",
      opts: ["p = n R* T / V", "p = n k T / V", "p = n R T", "p = n M / V"], ans: 0,
      a: R`<p>$pV = nR^*T$. Tento tvar (a tvar s hmotností) popisuje makroskopické chování plynu.</p>` },
    { q: "Uveď konstanty se stavovou rovnicí související, jejich hodnoty a rozměry.",
      a: R`<ul>
<li>$R^* = 8{,}314\cdot10^{3}$ J·kmol⁻¹·K⁻¹ — univerzální plynová konstanta</li>
<li>$k = 1{,}38\cdot10^{-23}$ J·K⁻¹ — Boltzmannova konstanta, $k = R^*/N_A$ („plynová konstanta jedné částice“)</li>
<li>$N_A = 6{,}022\cdot10^{26}$ kmol⁻¹ — Avogadrova konstanta</li>
<li>$V_m = 22{,}4$ m³·kmol⁻¹ — objem kilomolu za normálních podmínek</li>
<li>Loschmidtovo číslo $N_L \approx 2{,}7\cdot10^{25}$ m⁻³ — koncentrace molekul za normálních podmínek</li>
<li>normální podmínky: $p_0 = 101\,325$ Pa, $T_0 = 273{,}15$ K</li>
<li>$\mu = M/N_A$ [kg] hmotnost molekuly, $R = R^*/M$ [J·kg⁻¹·K⁻¹]</li>
</ul>` }
  ]
},
{
  id: "vaf1-4", num: "1.4", kind: "Výpočet", src: "Zkouška MVAF-D, př. 1; skripta A, kap. 1.2", page: 9,
  title: "Číselná hodnota R* a k ze stavové rovnice",
  task: "Odvoď ze stavové rovnice a) číselnou hodnotu univerzální plynové konstanty, b) číselnou hodnotu Boltzmannovy konstanty.",
  given: ["p_0 = 101 325 Pa", "T_0 = 273,15 K", "V_m = 22,414 m³/kmol", "N_A = 6,022·10²⁶ kmol⁻¹"],
  steps: [
    { q: "Univerzální plynová konstanta R*", sym: "R*|R", unit: "J/(kmol·K)", ans: 8314, alt: [8310],
      hint: "Za normálních podmínek zaujímá 1 kmol objem V_m: R* = p_0 V_m / T_0.",
      tex: R`R^* = \frac{p_0V_m}{T_0} = \frac{1{,}013\cdot10^{5}\cdot22{,}41}{273{,}15} = 8{,}31\cdot10^{3}\ \mathrm{J\,kmol^{-1}K^{-1}}`,
      why: "Rozměr: Pa·m³·kmol⁻¹·K⁻¹ = N·m·kmol⁻¹·K⁻¹ = J·kmol⁻¹·K⁻¹. Součin pV je tepelná energie plynu." },
    { q: "Boltzmannova konstanta k", sym: "k", unit: "×10⁻²³ J/K", ans: 1.381, alt: [1.38],
      hint: "k je R* připadající na jednu částici: k = R*/N_A.",
      tex: R`k = \frac{R^*}{N_A} = \frac{8{,}314\cdot10^{3}}{6{,}022\cdot10^{26}} = 1{,}38\cdot10^{-23}\ \mathrm{J\,K^{-1}}`,
      why: "Dosazením do pV = (N/N_A)R*T vznikne tvar p = N_V kT." }
  ],
  tk: [[R`R^*=\frac{p_0V_m}{T_0}`, "d"], [R`k=\frac{R^*}{N_A}`, "T"]]
},
{
  id: "vaf1-5", num: "1.5", kind: "Výpočet", src: "Zkouška MVAF-A, př. 1; skripta A, kap. 2.1", page: 33,
  title: "Hustota plynu při jednotkovém tlaku, přepočet proudů",
  task: "a) Ze stavové rovnice odvoď hustotu plynu při jednotkovém tlaku γ_1. b) Odvoď vztahy pro vzájemný přepočet hmotnostního a objemového proudu plynu. Spočítej γ_1 pro vzduch a vodík při 300 K a hmotnostní proud vzduchu odpovídající q = 10 Pa·l/s.",
  given: ["M_vzduch = 29 kg/kmol", "M_H2 = 2 kg/kmol", "T = 300 K", "q = 10 Pa·l/s"],
  steps: [
    { q: "Odvoď γ_1 ze stavové rovnice",
      hint: "Hustota je γ = m/V; ze stavové rovnice vyjádři m/V a vyděl tlakem.",
      tex: R`pV=\frac{m}{M}R^*T \;\Rightarrow\; \gamma=\frac{m}{V}=\frac{pM}{R^*T} \;\Rightarrow\; \gamma_1=\frac{\gamma}{p}=\frac{M}{R^*T}\ \ [\mathrm{kg\,m^{-3}Pa^{-1}}]`,
      why: "γ_1 je hustota, kterou by plyn měl při tlaku 1 Pa." },
    { q: "γ_1 pro vzduch", sym: "γ_1|gamma_1|g1", unit: "×10⁻⁵ kg·m⁻³·Pa⁻¹", ans: 1.163,
      hint: "γ_1 = M / (R* T).",
      tex: R`\gamma_1=\frac{29}{8{,}314\cdot10^{3}\cdot300}=1{,}16\cdot10^{-5}\ \mathrm{kg\,m^{-3}Pa^{-1}}`, why: "" },
    { q: "γ_1 pro vodík", sym: "γ_1H2|gamma_H2", unit: "×10⁻⁷ kg·m⁻³·Pa⁻¹", ans: 8.02,
      hint: "Stejný vzorec, M = 2.",
      tex: R`\gamma_1=\frac{2}{8{,}314\cdot10^{3}\cdot300}=8{,}0\cdot10^{-7}\ \mathrm{kg\,m^{-3}Pa^{-1}}`, why: "" },
    { q: "Odvoď přepočet mezi hmotnostním a objemovým proudem",
      hint: "q = pV/t, q_m = m/t a m = γ_1 pV.",
      tex: R`q_m=\frac{m}{t}=\frac{\gamma_1\,pV}{t}=\gamma_1\,q \qquad q=\frac{q_m}{\gamma_1}=q_m\frac{R^*T}{M}`,
      why: "Objemový proud musí být v Pa·m³/s, aby q_m vyšel v kg/s." },
    { q: "Hmotnostní proud vzduchu pro q = 10 Pa·l/s", sym: "q_m", unit: "×10⁻⁷ kg/s", ans: 1.163,
      hint: "Převeď na Pa·m³/s (10 Pa·l/s = 10⁻² Pa·m³/s) a vynásob γ_1.",
      tex: R`q_m=\gamma_1 q = 1{,}163\cdot10^{-5}\cdot10^{-2}=1{,}16\cdot10^{-7}\ \mathrm{kg/s}`, why: "" }
  ],
  tk: [[R`\gamma_1=\frac{M}{R^*T}`, "T"], [R`q_m=\gamma_1 q`, "T"]]
},
{
  id: "vaf1-6", num: "1.6", kind: "Výpočet", src: "Zkouška MPA-VAF_B, př. 1",
  title: "Netěsnost do komory 1 m³ po dobu 24 h",
  task: "Vakuová komora má objem 1 m³. Netěsností do ní trvale proudí vzduch 1 Pa·l/s. a) Jaká hmotnost vzduchu (M = 29) nateče za 24 h? b) O kolik za tu dobu vzroste tlak v komoře?",
  given: ["V = 1 m³", "q = 1 Pa·l/s", "t = 24 h", "M = 29", "T = 300 K (není zadaná, bereme pokojovou)"],
  steps: [
    { q: "Celkové množství plynu pV za 24 h", sym: "Q|pV", unit: "Pa·m³", ans: 86.4,
      hint: "Q = q·t; 24 h = 86 400 s a 1 Pa·l = 10⁻³ Pa·m³.",
      tex: R`Q=q\,t=1\cdot86\,400=86\,400\ \mathrm{Pa\,l}=86{,}4\ \mathrm{Pa\,m^3}`, why: "" },
    { q: "a) Hmotnost natečeného vzduchu", sym: "m", unit: "g", ans: 1.005, alt: [1.03],
      hint: "m = γ_1·Q = Q·M/(R*T).",
      tex: R`m=\frac{QM}{R^*T}=\frac{86{,}4\cdot29}{8{,}314\cdot10^{3}\cdot300}=1{,}0\cdot10^{-3}\ \mathrm{kg}=1{,}0\ \mathrm{g}`,
      why: "Při 293 K vyjde 1,03 g; uznává se obojí." },
    { q: "b) Nárůst tlaku v komoře", sym: "Δp|dp", unit: "Pa", ans: 86.4,
      hint: "Δp = Q/V.",
      tex: R`\Delta p=\frac{Q}{V}=\frac{86{,}4\ \mathrm{Pa\,m^3}}{1\ \mathrm{m^3}}=86{,}4\ \mathrm{Pa}`,
      why: "Tak malá netěsnost za den zvedne tlak z vakua skoro na 100 Pa: komora bez čerpání vakuum neudrží." }
  ],
  tk: [[R`Q=q\,t,\ \Delta p=\frac{Q}{V}`, "d"], [R`m=\gamma_1 Q`, "T"]]
},

/* ---------- 2. Kinetická teorie plynů ---------- */
{
  id: "vaf2-1", num: "2.1", kind: "Otázka", src: "Zkouška MVAF-A, ot. 7; MPA-VAF_B, ot. 7; skripta A, kap. 1.3", page: 11,
  img: "img/maxwell.png", w: 1100, h: 948,
  title: "Maxwellovo rozdělení rychlostí, střední, pravděpodobná a efektivní rychlost",
  task: "a) Jak je definováno Maxwellovo rozdělení rychlostí molekul? Nakresli jeho tvar. b) Vyznač v grafu střední, pravděpodobnou a efektivní (střední kvadratickou) rychlost a uveď vztahy pro jejich výpočet.",
  steps: [
    { q: "Napiš Maxwellovu rozdělovací funkci f(v) a řekni, co vyjadřuje.",
      a: R`<p>\[f(v)=4\pi\left(\frac{1}{2\pi RT}\right)^{3/2}v^2\,e^{-\frac{v^2}{2RT}},\qquad \frac{1}{RT}=\frac{M}{R^*T}=\frac{\mu}{kT}\]</p>
<p>Udává pravděpodobnost, že molekula má rychlost $v$. Je to součin paraboly $v^2$ a exponenciály: u malých rychlostí roste parabolicky, u velkých převládne exponenciální pokles. Integrál přes všechny rychlosti je 1; počet molekul v intervalu $v_1$–$v_2$ je $N\int_{v_1}^{v_2}f(v)\,dv$.</p>` },
    { q: "Která rychlost je největší?",
      opts: ["efektivní (střední kvadratická) √(3RT)", "střední √(8RT/π)", "pravděpodobná √(2RT)", "všechny jsou stejné"], ans: 0,
      a: R`<p>Funkce je nesymetrická (dlouhý „ocas“ k vysokým rychlostem), proto $v_p\lt\bar v\lt v_{ef}$, v poměru <b>1 : 1,13 : 1,22</b>.</p>
<ul><li>pravděpodobná $v_p=\sqrt{2RT}$ — maximum funkce ($df/dv=0$), má ji nejvíc částic</li>
<li>střední $\bar v=\sqrt{8RT/\pi}=\sqrt{8kT/\pi\mu}$ — průměr; pro srážky a dopady částic (částicový déšť, efúze)</li>
<li>efektivní $v_{ef}=\sqrt{3RT}=\sqrt{3kT/\mu}$ — odmocnina ze středního kvadrátu; pro energii a tlak ($p=\frac13N_V\mu v_{ef}^2$)</li></ul>` },
    { q: "Poměr střední a pravděpodobné rychlosti v̄/v_p", sym: "v/vp", unit: "", ans: 1.128,
      hint: "Poděl √(8/π) a √2.",
      tex: R`\frac{\bar v}{v_p}=\sqrt{\frac{8/\pi}{2}}=\sqrt{\frac{4}{\pi}}=1{,}128`, why: "" },
    { q: "Co se stane s křivkou, když zvýšíš teplotu (nebo vezmeš lehčí plyn)?",
      opts: ["Maximum se posune doprava a sníží se, křivka se rozšíří", "Maximum se posune doleva a zvýší se", "Křivka se nezmění, mění se jen plocha pod ní"], ans: 0,
      a: R`<p>Vyšší $T$ nebo menší $M$ = maximum doprava a níž (plocha pod křivkou zůstává 1). Nižší teplota nebo těžší molekula = maximum doleva a výš. Rychlosti rostou s $\sqrt{T}$ a klesají s $\sqrt{M}$.</p>`,
      why: "I při nízké teplotě existuje nenulová pravděpodobnost částic s mnohonásobně vyšší rychlostí." }
  ]
},
{
  id: "vaf2-2", num: "2.2", kind: "Výpočet", src: "Skripta A, př. 1.2 a kontrolní ot. 1.3.5", page: 16,
  title: "Rychlosti molekul H₂, N₂ a Ar při 300 K",
  task: "Spočítej střední rychlost molekul vodíku, dusíku a argonu při 300 K a pro dusík i pravděpodobnou a efektivní rychlost.",
  given: ["T = 300 K", "M_H2 = 2, M_N2 = 28, M_Ar = 40", "R* = 8,314·10³ J/(kmol·K)"],
  steps: [
    { q: "Střední rychlost vodíku", sym: "v_H2", unit: "m/s", ans: 1782,
      hint: "v̄ = √(8R*T/(πM)); tvar s R* je výhodný, nemusíš znát μ.",
      tex: R`\bar v_{H_2}=\sqrt{\frac{8\cdot8{,}314\cdot10^{3}\cdot300}{\pi\cdot2}}=1782\ \mathrm{m/s}`, why: "" },
    { q: "Střední rychlost dusíku", sym: "v_N2", unit: "m/s", ans: 476.3,
      hint: "Stačí přepočet: v̄ ∝ 1/√M, tedy v̄_N2 = v̄_H2 √(2/28).",
      tex: R`\bar v_{N_2}=\bar v_{H_2}\sqrt{\frac{M_{H_2}}{M_{N_2}}}=1782\sqrt{\frac{2}{28}}=476\ \mathrm{m/s}`,
      why: "476 m/s si pamatuj: vychází z ní spousta dalších odhadů (turbomolekulární vývěva, efúzní proud)." },
    { q: "Střední rychlost argonu", sym: "v_Ar", unit: "m/s", ans: 398.5,
      hint: "v̄_Ar = v̄_H2 √(2/40).", tex: R`\bar v_{Ar}=1782\sqrt{\frac{2}{40}}=398\ \mathrm{m/s}`, why: "" },
    { q: "Pravděpodobná rychlost dusíku", sym: "v_p", unit: "m/s", ans: 422.1,
      hint: "v_p = √(2R*T/M).", tex: R`v_p=\sqrt{\frac{2\cdot8{,}314\cdot10^{3}\cdot300}{28}}=422\ \mathrm{m/s}`, why: "" },
    { q: "Efektivní rychlost dusíku", sym: "v_ef", unit: "m/s", ans: 516.9,
      hint: "v_ef = √(3R*T/M).", tex: R`v_{ef}=\sqrt{\frac{3\cdot8{,}314\cdot10^{3}\cdot300}{28}}=517\ \mathrm{m/s}`, why: "Kontrola: 422 : 476 : 517 = 1 : 1,13 : 1,22." }
  ],
  tk: [[R`\bar v=\sqrt{\frac{8R^*T}{\pi M}}`, "T"], [R`v_p=\sqrt{\frac{2R^*T}{M}},\ v_{ef}=\sqrt{\frac{3R^*T}{M}}`, "T"]]
},
{
  id: "vaf2-3", num: "2.3", kind: "Otázka", src: "Zkouška MPA-VAF_B, ot. 3; skripta A, kap. 1.5", page: 22,
  title: "Střední volná dráha",
  task: "Uveď vztah pro střední volnou dráhu molekul a) jako funkci tlaku, b) jako funkci koncentrace částic. c) Jak je střední volná dráha definována?",
  steps: [
    { q: "c) Co je střední volná dráha?",
      kw: ["sraz"],
      hint: "Vzdálenost mezi čím?",
      a: R`<p>Průměrná vzdálenost, kterou molekula urazí mezi dvěma po sobě jdoucími <b>srážkami</b> s jinými molekulami: $\bar l = \bar v / z$, kde $z$ je počet srážek za sekundu. Srážka nastane, když se středy molekul přiblíží na průměr $d$: molekula za 1 s „vymete“ válec $\pi d^2\bar v$ a $z = \pi d^2\bar v N_V$.</p>` },
    { q: "b) Střední volná dráha jako funkce koncentrace:",
      opts: ["l = 1 / (√2 π d² N_V)", "l = √2 π d² N_V", "l = N_V / (π d²)", "l = kT / N_V"], ans: 0,
      a: R`<p>Hrubý model dá $\bar l = 1/(\pi d^2N_V)$. Když se započítá Maxwellovo rozdělení a úhly mezi rychlostmi (srážka dvou pohybujících se terčů), přibude $\sqrt2$:</p><p>\[\bar l=\frac{1}{\sqrt2\,\pi d^2N_V}\]</p><p>Přesněji ještě se Sutherlandovou korekcí $\times\frac{1}{1+C/T}$ (C: H₂ 85, N₂ 110, O₂ 125, Ar 145, H₂O 650).</p>` },
    { q: "a) Střední volná dráha jako funkce tlaku:",
      opts: ["l = kT / (√2 π d² p)", "l = p / (√2 π d² kT)", "l = √2 π d² p / (kT)"], ans: 0,
      a: R`<p>Dosazením $N_V = p/kT$: \[\bar l=\frac{kT}{\sqrt2\,\pi d^2p}\] Při stálé teplotě je $\bar l\cdot p$ = konst.</p>` },
    { q: "Jak velká je střední volná dráha ve vzduchu při 1 Pa a 300 K? (číslo s jednotkou)",
      kw: ["6,6|6.6|6,7|6.7|7mm"],
      hint: "Údaj, ze kterého se počítá všechno ostatní: vzduch, 1 Pa, řádově milimetry.",
      a: R`<p>$\bar l \approx 6{,}6$ mm při 1 Pa, tedy <b>$\bar l\,[\mathrm m] \approx 6{,}6\cdot10^{-3}/p\,[\mathrm{Pa}]$</b>. Pro dusík ($d = 3{,}3\cdot10^{-10}$ m) asi 8,4 mm.</p>` },
    { q: "K čemu se střední volná dráha ve vakuové technice používá?",
      a: R`<p>Je to hlavní kritérium, které rozhoduje o mechanismu dějů v aparatuře (rozměr $a$):</p>
<ul><li>$\bar l \ll a$ — převládají vzájemné srážky, objemové procesy, viskózní proudění, plyn čerpáme „jako celek“</li>
<li>$\bar l \approx a$ — uplatní se obojí (přechodová oblast)</li>
<li>$\bar l \gg a$ — srážky se stěnou, rozhodují povrchové procesy, molekulární a efúzní proudění</li></ul>
<p>Podle ní se určuje horní hranice tepelných vakuoměrů, pracovní tlak sublimační vývěvy, napařování (bezsrážkový let ze zdroje na substrát) atd.</p>` }
  ]
},
{
  id: "vaf2-4", num: "2.4", kind: "Výpočet", src: "Skripta A, př. 1.3 a 1.4", page: 24,
  title: "Střední volná dráha ve vzduchu a kritérium srážek v kouli",
  task: "a) Spočítej střední volnou dráhu ve vzduchu (d = 3,74·10⁻¹⁰ m) a v dusíku (d = 3,3·10⁻¹⁰ m) při 1 Pa a 300 K. b) V duté kouli o poloměru 1 m je dusík. Při jakém tlaku je počet srážek molekul se stěnou stejný jako počet srážek molekul mezi sebou?",
  given: ["T = 300 K", "d_vzduch = 3,74·10⁻¹⁰ m", "d_N2 = 3,3·10⁻¹⁰ m", "r = 1 m"],
  steps: [
    { q: "Střední volná dráha ve vzduchu při 1 Pa", sym: "l_vz|l", unit: "mm", ans: 6.67, alt: [6.6],
      hint: "l = kT / (√2 π d² p).",
      tex: R`\bar l=\frac{1{,}381\cdot10^{-23}\cdot300}{\sqrt2\,\pi\,(3{,}74\cdot10^{-10})^2\cdot1}=6{,}6\cdot10^{-3}\ \mathrm m`, why: "" },
    { q: "Střední volná dráha v dusíku při 1 Pa", sym: "l_N2", unit: "mm", ans: 8.56, alt: [8.4],
      hint: "Stačí přepočet: l ∝ 1/d², tedy l_N2 = l_vz (3,74/3,3)².",
      tex: R`\bar l_{N_2}=\bar l_{vz}\frac{d_{vz}^2}{d_{N_2}^2}=6{,}67\cdot1{,}28=8{,}5\ \mathrm{mm}`, why: "Skripta uvádějí zaokrouhleně 8,4 mm." },
    { q: "b) Jaká musí být střední volná dráha v kouli?", sym: "l", unit: "m", ans: 1.333,
      hint: "Dopady na stěnu: ¼ N_V v̄ · 4πr². Srážky v objemu: (v̄/l) N_V · (4/3)πr³. Polož je sobě rovny.",
      tex: R`\tfrac14N_V\bar v\,4\pi r^2=\frac{\bar v}{\bar l}N_V\,\tfrac43\pi r^3\;\Rightarrow\;\bar l=\tfrac43r=1{,}33\ \mathrm m`,
      why: "Obecné kritérium, zda v nádobě převládají objemové nebo povrchové děje." },
    { q: "b) Požadovaný tlak dusíku", sym: "p", unit: "×10⁻³ Pa", ans: 6.42, alt: [6.31],
      hint: "p = kT / (√2 π d² l), nebo rychle: p = l(1 Pa)/l.",
      tex: R`p=\frac{kT}{\sqrt2\,\pi d^2\bar l}=\frac{4{,}14\cdot10^{-21}}{\sqrt2\,\pi(3{,}3\cdot10^{-10})^2\cdot1{,}33}=6{,}4\cdot10^{-3}\ \mathrm{Pa}`,
      why: "Kontrola odhadem: 8,4 mm / 1,33 m ≈ 6,3·10⁻³ Pa." }
  ],
  tk: [[R`\bar l=\frac{kT}{\sqrt2\pi d^2p}`, "T"], [R`\bar l_{vz}\approx\frac{6{,}6\cdot10^{-3}}{p}\ \mathrm{[m;\,Pa]}`, "T"]]
},
{
  id: "vaf2-5", num: "2.5", kind: "Výpočet", src: "Skripta A, kontrolní ot. 1.4.4", page: 21,
  title: "Částicový déšť: kolik molekul dopadne na 1 cm²",
  task: "Kolik molekul dusíku dopadne za 1 s na plochu 1 cm² při tlaku 10⁻¹ Pa a teplotě 300 K?",
  given: ["p = 0,1 Pa", "T = 300 K", "M = 28 (v̄ = 476 m/s)", "A = 1 cm²"],
  steps: [
    { q: "Koncentrace molekul", sym: "N_V", unit: "×10¹⁹ m⁻³", ans: 2.414,
      hint: "N_V = p/(kT).", tex: R`N_V=\frac{p}{kT}=\frac{0{,}1}{1{,}381\cdot10^{-23}\cdot300}=2{,}41\cdot10^{19}\ \mathrm{m^{-3}}`, why: "" },
    { q: "Počet dopadů na 1 m² za 1 s (efúzní vztah)", sym: "N_St", unit: "×10²¹ m⁻²s⁻¹", ans: 2.874,
      hint: "N_St = ¼ N_V v̄.", tex: R`N_{St}=\tfrac14N_V\bar v=\tfrac14\cdot2{,}41\cdot10^{19}\cdot476=2{,}87\cdot10^{21}\ \mathrm{m^{-2}s^{-1}}`,
      why: "Jeden z nejdůležitějších vztahů vakuové techniky; platí i pro elektrony v plazmatu." },
    { q: "Počet dopadů na 1 cm² za 1 s", sym: "N", unit: "×10¹⁷ s⁻¹", ans: 2.874,
      hint: "Vynásob plochou 10⁻⁴ m².", tex: R`N=N_{St}A=2{,}87\cdot10^{21}\cdot10^{-4}=2{,}9\cdot10^{17}\ \mathrm{s^{-1}}`, why: "" }
  ],
  tk: [[R`N_{St}=\tfrac14N_V\bar v`, "T"], [R`N_V=\frac{p}{kT}`, "T"]]
},

/* ---------- 3. Transportní jevy ---------- */
{
  id: "vaf3-1", num: "3.1", kind: "Otázka", src: "Zkouška MVAF-A, ot. 6; MVAF-D, ot. 5; skripta A, kap. 1.6", page: 27,
  title: "Viskozita, tepelná vodivost a difúze: závislost na tlaku",
  task: "a) Jak závisí tepelná vodivost plynu na tlaku? b) Uveď alespoň dva příklady využití této závislosti. Přidej viskozitu a difúzi, ptají se na ně stejně.",
  steps: [
    { q: "Jak závisí viskozita a tepelná vodivost na tlaku při běžných tlacích (l̄ ≪ rozměr)?",
      opts: ["Nezávisí na tlaku", "Rostou lineárně s tlakem", "Klesají s tlakem", "Rostou s druhou mocninou tlaku"], ans: 0,
      a: R`<p>$\eta=\tfrac13N_V\mu\bar v\bar l$. Koncentrace $N_V\propto p$, ale volná dráha $\bar l\propto1/p$, takže se tlak vykrátí: \[\eta=\frac{\mu\bar v}{3\sqrt2\,\pi d^2}\] Molekul je víc, ale každá přenese hybnost (teplo) na kratší vzdálenost. Totéž platí pro tepelnou vodivost $\lambda\approx2{,}5\,\eta\,\tfrac32R$.</p>` },
    { q: "Kdy se tepelná vodivost začne s tlakem měnit?",
      kw: ["voln|drah|rozmer|srovnateln"],
      hint: "Porovnej s rozměrem zařízení.",
      a: R`<p>Až když je <b>střední volná dráha srovnatelná s rozměrem zařízení</b> (průměrem vlákna, vzdáleností stěn). Pak ubývá vzájemných srážek a tepelná vodivost klesá úměrně tlaku, při dalším snižování tlaku o několik řádů. Pro vlákno 0,1 mm to je pod asi 100 Pa.</p>` },
    { q: "Vyber všechna využití závislosti tepelné vodivosti na tlaku.",
      opts: ["Piraniho (odporový) vakuoměr", "Termočlánkový vakuoměr", "Vakuová tepelná izolace (Dewarova nádoba, termoska)", "Penningův vakuoměr", "Hledání netěsností plynem s jinou tepelnou vodivostí"], ans: [0, 1, 2, 4],
      a: R`<p>Tepelné vakuoměry (Pirani, termočlánkový) měří tlak podle ochlazování vyhřívaného vlákna. Vakuová izolace (Dewarova nádoba, kryostaty, izolační dvojskla) využívá, že při $\bar l$ větší než mezera teplo plyn téměř nevede. Ofukováním netěsnosti plynem s jinou vodivostí (H₂, He, líh) se změní údaj tepelného vakuoměru. Penning je ionizační.</p>` },
    { q: "Jak závisí difúzní koeficient na tlaku?",
      opts: ["Roste s klesajícím tlakem (D ∝ 1/p)", "Klesá s klesajícím tlakem", "Nezávisí na tlaku"], ans: 0,
      a: R`<p>$D=\tfrac13\bar l\bar v$, a protože $\bar l\propto1/p$, je $D\propto1/p$. Při nízkém tlaku se koncentrace vyrovnávají téměř okamžitě (Fickův zákon $J=-D\,\mathrm{grad}\,c$).</p>` },
    { q: "Jak závisí viskozita na teplotě a na druhu plynu?",
      a: R`<p>$\eta\propto\frac{\sqrt{MT}}{d^2}$: roste s odmocninou teploty a odmocninou molekulové hmotnosti, klesá se čtvercem průměru molekuly. (Sutherlandova korekce přidá $1/(1+C/T)$.) Tepelná vodivost $\lambda\propto\eta/M\propto\frac{\sqrt{T/M}}{d^2}$: lehké plyny (H₂, He) vedou teplo mnohem lépe. Viskozita vzduchu za normálních podmínek $\eta\approx1{,}7\cdot10^{-5}$ Pa·s.</p>` }
  ]
},
{
  id: "vaf3-2", num: "3.2", kind: "Výpočet", src: "Podklady Koeficienty přenosu; skripta B, kontrolní ot. 6.3.2",
  title: "Odhad viskozity a tepelné vodivosti z jiného plynu",
  task: "Ze známé viskozity dusíku odhadni viskozitu kyslíku a vodíku. Ze známé tepelné vodivosti dusíku odhadni tepelnou vodivost vodíku.",
  given: ["η_N2 = 17,07 µPa·s", "d_N2 = 0,38 nm, d_O2 = 0,36 nm, d_H2 = 0,25 nm", "λ_N2 = 0,026 W/(m·K)", "η_H2 (tabulka) = 8,35 µPa·s"],
  steps: [
    { q: "Odhad viskozity kyslíku", sym: "η_O2|eta_O2", unit: "µPa·s", ans: 20.33,
      hint: "η ∝ √M / d²: η_O2 = η_N2 · √(32/28) · (0,38/0,36)².",
      tex: R`\eta_{O_2}=17{,}07\cdot\sqrt{\tfrac{32}{28}}\cdot\left(\tfrac{0{,}38}{0{,}36}\right)^2=17{,}07\cdot1{,}069\cdot1{,}114=20{,}3\ \mu\mathrm{Pa\,s}`,
      why: "Tabulková hodnota je 18,9 µPa·s. Model tuhých koulí dává jen odhad (v podkladech vyšlo 19,1 kvůli zaokrouhlení poměrů)." },
    { q: "Odhad viskozity vodíku", sym: "η_H2|eta_H2", unit: "µPa·s", ans: 10.54,
      hint: "η_H2 = η_N2 · √(2/28) · (0,38/0,25)².",
      tex: R`\eta_{H_2}=17{,}07\cdot0{,}267\cdot2{,}31=10{,}5\ \mu\mathrm{Pa\,s}`,
      why: "Tabulka: 8,35 µPa·s. Lehká molekula má malou hybnost, malý průměr ale prodlouží volnou dráhu." },
    { q: "Odhad tepelné vodivosti vodíku z tabulkových viskozit", sym: "λ_H2|lambda_H2", unit: "W/(m·K)", ans: 0.178, alt: [0.182],
      hint: "λ ≈ 2,5·η·(3/2)R a R = R*/M, tedy λ ∝ η/M: λ_H2 = λ_N2 · (η_H2/η_N2) · (M_N2/M_H2).",
      tex: R`\lambda_{H_2}=0{,}026\cdot\frac{8{,}35}{17{,}07}\cdot\frac{28}{2}=0{,}026\cdot0{,}489\cdot14=0{,}178\ \mathrm{W/(m\,K)}`,
      why: "Tabulka 0,182 W/(m·K), sedí. Vodík vede teplo 7× lépe než dusík, proto tepelné vakuoměry ukazují pro H₂ úplně jiný údaj." }
  ],
  tk: [[R`\eta\propto\frac{\sqrt{MT}}{d^2}`, "d"], [R`\lambda\approx2{,}5\,\eta\,\tfrac32R,\ R=\frac{R^*}{M}`, "T"]]
},
{
  id: "vaf3-3", num: "3.3", kind: "Výpočet", src: "Podklady Koeficienty přenosu (úloha s heliem)",
  title: "Difúzní koeficient helia za normálních podmínek",
  task: "Průměr atomu helia je 0,2 nm. Stanov součinitel difúze helia za normálních podmínek.",
  given: ["d = 0,2 nm", "p = 101 325 Pa", "T = 273,15 K", "M = 4"],
  steps: [
    { q: "Střední volná dráha atomů He", sym: "l", unit: "×10⁻⁷ m", ans: 2.095,
      hint: "l = kT / (√2 π d² p).",
      tex: R`\bar l=\frac{1{,}381\cdot10^{-23}\cdot273{,}15}{\sqrt2\,\pi(0{,}2\cdot10^{-9})^2\cdot101\,325}=2{,}1\cdot10^{-7}\ \mathrm m`, why: "" },
    { q: "Střední rychlost atomů He", sym: "v", unit: "m/s", ans: 1202,
      hint: "v̄ = √(8R*T/(πM)).", tex: R`\bar v=\sqrt{\frac{8\cdot8{,}314\cdot10^{3}\cdot273{,}15}{\pi\cdot4}}=1202\ \mathrm{m/s}`, why: "" },
    { q: "Součinitel difúze", sym: "D", unit: "×10⁻⁵ m²/s", ans: 8.4,
      hint: "D = l̄ v̄ / 3.", tex: R`D=\frac{\bar l\bar v}{3}=\frac{2{,}1\cdot10^{-7}\cdot1202}{3}=8{,}4\cdot10^{-5}\ \mathrm{m^2/s}`,
      why: "Při 1 Pa by byl D asi 10⁵× větší (D ∝ 1/p)." }
  ],
  tk: [[R`D=\tfrac13\bar l\bar v`, "T"]]
},

/* ---------- 4. Proud plynu, čerpací rychlost, mezní tlak ---------- */
{
  id: "vaf4-1", num: "4.1", kind: "Otázka", src: "Zkouška MVAF-A, ot. 5; skripta B, kap. 5.1.3", page: 5,
  img: "img/sef.png", w: 405, h: 470,
  title: "Jmenovitá a efektivní čerpací rychlost, mezní tlak",
  task: "a) Co je jmenovitá a efektivní čerpací rychlost vývěvy? b) Jak je definován mezní tlak aparatury při čerpání vývěvou?",
  steps: [
    { q: "Co je jmenovitá čerpací rychlost S_0?",
      a: R`<p>Objem plynu, který vývěva sama odčerpá za jednotku času, $S=V/t$ [l/s, m³/h], měřený přímo na jejím vstupu. Závisí na konstrukci vývěvy a na tlaku: v určitém rozsahu tlaků je maximální, od jistého tlaku se uplatní zpětné proudění a čerpací rychlost klesá. Tlak, při kterém klesne k nule, je <b>mezní tlak vývěvy</b>.</p>` },
    { q: "Čerpáme-li přes potrubí s vodivostí C, efektivní čerpací rychlost je:",
      opts: ["S_ef = S_0 C / (S_0 + C)", "S_ef = S_0 + C", "S_ef = S_0 − C", "S_ef = √(S_0 C)"], ans: 0,
      a: R`<p>Vývěva a potrubí jsou v sérii: $\frac{1}{S_{ef}}=\frac{1}{S_0}+\frac{1}{C}$, tedy \[S_{ef}=\frac{S_0C}{S_0+C}\] Efektivní rychlost je vždy menší než menší z obou hodnot. Vodivost potrubí má být aspoň 10× větší než $S_0$, aby čerpání výrazně neomezila.</p>` },
    { q: "Jak je definován mezní tlak aparatury?",
      opts: ["p∞ = q / S_ef — trvale čerpaný proud plynu dělený efektivní čerpací rychlostí", "Tlak, při kterém se vývěva zastaví", "Tlak nasycených par oleje ve vývěvě", "p∞ = S_ef / q"], ans: 0,
      a: R`<p>Do aparatury trvale proudí plyn (desorpce, netěsnosti, permeace, technologický proces) $q$ [Pa·l/s]. Vývěva při tlaku $p$ odčerpá $q=pS$. Nižší tlak než \[p_\infty=\frac{q}{S_{ef}}\] při daném proudu a čerpací rychlosti dosáhnout nelze. Mezní tlak aparatury je navíc vždy vyšší než mezní tlak samotné vývěvy.</p>` },
    { q: "Odvoď vztah pro S_ef z definice vodivosti a rovnice kontinuity.",
      a: R`<p>Definice vodivosti: $C=\frac{q}{p_1-p_0}$. Rovnice kontinuity: $q=p_1S_1=p_0S_0$, takže $p_1=q/S_1$, $p_0=q/S_0$:</p>
<p>\[C=\frac{q}{\frac{q}{S_1}-\frac{q}{S_0}}=\frac{S_1S_0}{S_0-S_1}\;\Rightarrow\;S_1=S_{ef}=\frac{S_0C}{S_0+C},\quad S_0=\frac{S_{ef}C}{C-S_{ef}}\]</p>
<p>Je-li požadovaná $S_{ef}\ge C$, vyjde $S_0$ nekonečná nebo záporná: s takovým potrubím to nejde.</p>` }
  ]
},
{
  id: "vaf4-2", num: "4.2", kind: "Otázka", src: "Zkouška MVAF-D, ot. 6; skripta A, kap. 2.1; skripta B, kap. 7", page: 46,
  title: "Objemový proud plynu: definice, jednotky, měření",
  task: "a) Jak je definován objemový proud plynu a v jakých jednotkách se vyjadřuje? b) K čemu ho ve vakuové technice používáme? c) Uveď a vysvětli alespoň jednu metodu měření objemového proudu plynu.",
  steps: [
    { q: "a) Definice objemového proudu plynu:",
      opts: ["q = pV/t", "q = V/t", "q = m/t", "q = p/t"], ans: 0,
      a: R`<p>$q=\frac{pV}{t}$ [Pa·m³/s, Pa·l/s, mbar·l/s, Torr·l/s, sccm]. Pozor: $V/t$ je čerpací rychlost $S$ [l/s], ne proud. Hmotnostní proud $q_m=m/t$ [kg/s] se přepočte $q_m=\gamma_1q$.</p>` },
    { q: "Kolik Pa·l/s je 1 sccm (p = 10⁵ Pa)?", sym: "q", unit: "Pa·l/s", ans: 1.667, alt: [1.689],
      hint: "1 cm³ = 10⁻³ l při normálním tlaku za 60 s.",
      tex: R`1\ \mathrm{sccm}=\frac{10^{5}\ \mathrm{Pa}\cdot10^{-3}\ \mathrm l}{60\ \mathrm s}=1{,}67\ \mathrm{Pa\,l/s}`,
      why: "sccm = standard cubic centimetre per minute; skripta berou p = 10⁵ Pa a T = 293 K. S 101 325 Pa vyjde 1,69." },
    { q: "b) Proč je ve vakuové technice výhodnější objemový proud než hmotnostní?",
      a: R`<p>Objemový proud respektuje změnu tlaku proudícího plynu, snadno se měří, a hlavně: v sériově zapojených vývěvách a potrubí <b>je všude stejný</b> (rovnice kontinuity $p_1S_1=p_2S_2$). Proto s ním počítáme mezní tlaky ($p_\infty=q/S$), vodivosti ($C=q/\Delta p$) a dimenzujeme vývěvy. Hmotnostní proud se používá u technologických aparatur, kde je zadaná hmotnost (např. uvolněný plyn při tavení).</p>` },
    { q: "c) Plynoměr naměřil 1,33 m³ plynu za atmosférického tlaku za 10 min. Jaký byl objemový proud?", sym: "q", unit: "×10⁵ Pa·l/s", ans: 2.246, alt: [2.217],
      hint: "q = pV/t s p = 101 325 Pa, V v litrech, t v sekundách.",
      tex: R`q=\frac{101\,325\cdot1330}{600}=2{,}25\cdot10^{5}\ \mathrm{Pa\,l/s}`, why: "S p = 10⁵ Pa vyjde 2,22·10⁵." },
    { q: "c) Popiš metody měření proudu plynu.",
      a: R`<ul>
<li><b>Hmotnostní průtokoměr (MFC)</b> — tenká nerezová kapilára se dvěma vyhřívanými odporovými snímači. Proudící plyn odnáší teplo od vstupního ke výstupnímu, rozdíl teplot (můstek) je úměrný hmotnostnímu průtoku a tepelné kapacitě plynu → kalibrace pro daný plyn, v sccm. Větší průtoky se dělí laminárním obtokem (jako bočník). Ventil s PID regulací z něj dělá regulátor průtoku.</li>
<li><b>Plynoměr</b> (suchý nebo olejový) — měří celkové prošlé množství, ne okamžitý průtok; přesný od 10 % jmenovité hodnoty, vhodný pro kalibraci.</li>
<li><b>Rotametr</b> — svislá kónická skleněná trubice, plyn nadnáší plovák; okamžitý průtok, musí se kalibrovat, údaj závisí na plynu a tlaku.</li>
<li><b>Diferenční metoda</b> — tlakový spád na potrubí (cloně, trysce) známé vodivosti: $q=C(p_1-p_2)$.</li>
<li>Pro čerpací rychlost: metoda konstantního tlaku (připouštíme známý proud $q$, měříme $p$: $S=q/p$) a metoda konstantního objemu (měříme dobu čerpání objemu $V$: $S=\frac{V}{t}\ln\frac{p_1}{p_2}$).</li></ul>` }
  ]
},
{
  id: "vaf4-3", num: "4.3", kind: "Výpočet", src: "Zkouška MVAF-A, př. 2; skripta B, př. 5.1", page: 7,
  img: "img/sef.png", w: 405, h: 470,
  title: "Jakou vodivost musí mít potrubí, aby zůstalo 75 % čerpací rychlosti",
  task: "Vakuový výrobek čerpáme vývěvou s čerpací rychlostí 150 l/s a chceme ji využít aspoň ze 75 %. Jakou vakuovou vodivost musí mít připojovací potrubí? Odvoď potřebné vztahy ze základních rovnic.",
  given: ["S_0 = 150 l/s", "S_ef ≥ 0,75 S_0"],
  steps: [
    { q: "Požadovaná efektivní čerpací rychlost", sym: "S_ef|S_1", unit: "l/s", ans: 112.5,
      hint: "75 % z 150 l/s.", tex: R`S_{ef}=0{,}75\cdot150=112{,}5\ \mathrm{l/s}`, why: "" },
    { q: "Odvoď vztah pro vodivost potrubí",
      hint: "C = q/(p_1 − p_0) a rovnice kontinuity q = p_1 S_1 = p_0 S_0.",
      tex: R`C=\frac{q}{p_1-p_0}=\frac{q}{\frac{q}{S_1}-\frac{q}{S_0}}=\frac{S_1S_0}{S_0-S_1}`,
      why: "Ekvivalentně 1/S_ef = 1/S_0 + 1/C." },
    { q: "Potřebná vodivost potrubí", sym: "C", unit: "l/s", ans: 450,
      hint: "Dosaď S_1 = 112,5 a S_0 = 150.",
      tex: R`C=\frac{112{,}5\cdot150}{150-112{,}5}=\frac{16\,875}{37{,}5}=450\ \mathrm{l/s}`,
      why: "Na 75 % potřebuješ C = 3 S_0. Pro 90 % by to bylo 9 S_0, odtud pravidlo „vodivost aspoň 10× větší“." }
  ],
  tk: [[R`C=\frac{S_{ef}S_0}{S_0-S_{ef}}`, "T"], [R`S_{ef}=\frac{S_0C}{S_0+C}`, "T"]]
},
{
  id: "vaf4-4", num: "4.4", kind: "Výpočet", src: "Zkouška MPA-VAF_B, př. 2",
  title: "Mezní tlak, volná dráha a dopady na substrát",
  task: "Efektivní čerpací rychlost vakuového systému je 1500 l/s. Čerpáme jen desorpci, které odpovídá proud Q_D = 11,5 Pa·l/s. a) Jaký bude mezní tlak? b) Jaká je střední volná dráha při tomto tlaku (d = 3,3·10⁻¹⁰ m, nebo přibližný vztah)? c) Kolik molekul za sekundu dopadne při tomto tlaku na substrát 5 × 5 cm?",
  given: ["S_ef = 1500 l/s", "Q_D = 11,5 Pa·l/s", "d = 3,3·10⁻¹⁰ m", "T = 300 K, vzduch M = 29"],
  steps: [
    { q: "a) Mezní tlak", sym: "p∞|p_inf|p", unit: "×10⁻³ Pa", ans: 7.667,
      hint: "p∞ = Q/S_ef.", tex: R`p_\infty=\frac{Q_D}{S_{ef}}=\frac{11{,}5}{1500}=7{,}67\cdot10^{-3}\ \mathrm{Pa}`, why: "" },
    { q: "b) Střední volná dráha", sym: "l", unit: "m", ans: 1.117, alt: [0.861, 1.096],
      hint: "l = kT / (√2 π d² p), nebo odhad l ≈ 6,6·10⁻³/p.",
      tex: R`\bar l=\frac{4{,}14\cdot10^{-21}}{\sqrt2\,\pi(3{,}3\cdot10^{-10})^2\cdot7{,}67\cdot10^{-3}}=1{,}12\ \mathrm m`,
      why: "Odhadem pro vzduch 6,6·10⁻³/7,67·10⁻³ = 0,86 m; uznává se obojí. Volná dráha je delší než rozměr komory, převládají povrchové děje." },
    { q: "Střední rychlost molekul vzduchu", sym: "v", unit: "m/s", ans: 467.9,
      hint: "v̄ = √(8R*T/(πM)) s M = 29.", tex: R`\bar v=\sqrt{\frac{8\cdot8{,}314\cdot10^{3}\cdot300}{\pi\cdot29}}=468\ \mathrm{m/s}`, why: "" },
    { q: "c) Počet dopadů na substrát 25 cm² za 1 s", sym: "N", unit: "×10¹⁷ s⁻¹", ans: 5.41, alt: [5.51],
      hint: "N = ¼ (p/kT) v̄ A, A = 25·10⁻⁴ m².",
      tex: R`N=\tfrac14\frac{p}{kT}\bar v A=\tfrac14\cdot\frac{7{,}67\cdot10^{-3}}{4{,}14\cdot10^{-21}}\cdot468\cdot25\cdot10^{-4}=5{,}4\cdot10^{17}\ \mathrm{s^{-1}}`,
      why: "S dusíkem (476 m/s) vyjde 5,5·10¹⁷ s⁻¹." }
  ],
  tk: [[R`p_\infty=\frac{Q}{S_{ef}}`, "T"], [R`N=\tfrac14N_V\bar vA`, "T"]]
},
{
  id: "vaf4-5", num: "4.5", kind: "Výpočet", src: "Skripta B, př. 5.4", page: 8,
  title: "Kotel 800 l: mezní tlak a doba čerpání",
  task: "Vakuový kotel o objemu 800 l čerpáme přes potrubí s vodivostí 2000 l/s difúzní vývěvou s čerpací rychlostí 600 l/s. Uvažuj jen desorpci z vnitřních ploch Q_d = 0,6 Pa·l/s. a) Jaký je mezní tlak aparatury? b) Jak dlouho bude trvat vyčerpání z 1 Pa na 10⁻² Pa?",
  given: ["V = 800 l", "C = 2000 l/s", "S_0 = 600 l/s", "Q_d = 0,6 Pa·l/s", "p_1 = 1 Pa, p_2 = 10⁻² Pa"],
  steps: [
    { q: "Efektivní čerpací rychlost", sym: "S_ef", unit: "l/s", ans: 461.5,
      hint: "S_ef = S_0 C/(S_0 + C).", tex: R`S_{ef}=\frac{600\cdot2000}{600+2000}=461{,}5\ \mathrm{l/s}`, why: "" },
    { q: "a) Mezní tlak", sym: "p∞|p_inf", unit: "×10⁻³ Pa", ans: 1.3,
      hint: "p∞ = Q_d/S_ef.", tex: R`p_\infty=\frac{0{,}6}{461{,}5}=1{,}3\cdot10^{-3}\ \mathrm{Pa}`, why: "" },
    { q: "b) Doba čerpání z 1 Pa na 10⁻² Pa", sym: "t", unit: "s", ans: 7.98, alt: [8.22],
      hint: "t = (V/S) ln(p_1/p_2); p∞ je o řád menší než p_2, takže stačí zjednodušený vztah.",
      tex: R`t=\frac{V}{S_{ef}}\ln\frac{p_1}{p_2}=\frac{800}{461{,}5}\ln100=1{,}733\cdot4{,}605=8{,}0\ \mathrm s`,
      why: "Přesně t = (V/S) ln((p_1 − p∞)/(p_2 − p∞)) = 8,2 s. Skripta uvádějí 8,15 s kvůli překlepu 451,5 místo 461,5." }
  ],
  tk: [[R`t=\frac{V}{S}\ln\frac{p_1-p_\infty}{p_2-p_\infty}`, "T"], [R`t\approx\frac{V}{S}\ln\frac{p_1}{p_2}\ \ (p_\infty\ll p_2)`, "T"]]
},
{
  id: "vaf4-6", num: "4.6", kind: "Výpočet", src: "Skripta B, př. 5.5", page: 9,
  title: "Tavení oceli s vodíkem: potřebná čerpací rychlost",
  task: "Ocel obsahující 50·10⁻⁶ (hmotnostně) vodíku se ve vakuu taví rychlostí 2·10⁻² kg/min. Veškerý vodík se při tavení uvolní. Jakou čerpací rychlost musí mít vývěva, aby se dosáhlo tlaku 10⁻² Pa?",
  given: ["w_H2 = 50·10⁻⁶", "rychlost tavení 2·10⁻² kg/min", "p = 10⁻² Pa", "T = 300 K", "M = 2"],
  steps: [
    { q: "Hmotnostní proud uvolněného vodíku", sym: "q_m", unit: "×10⁻⁸ kg/s", ans: 1.667,
      hint: "q_m = 2·10⁻² · 50·10⁻⁶ / 60.", tex: R`q_m=\frac{2\cdot10^{-2}\cdot50\cdot10^{-6}}{60}=1{,}67\cdot10^{-8}\ \mathrm{kg/s}`, why: "" },
    { q: "Objemový proud vodíku", sym: "q", unit: "×10⁻² Pa·m³/s", ans: 2.079,
      hint: "q = q_m/γ_1 = q_m R* T / M.", tex: R`q=\frac{q_mR^*T}{M}=\frac{1{,}67\cdot10^{-8}\cdot8{,}314\cdot10^{3}\cdot300}{2}=2{,}08\cdot10^{-2}\ \mathrm{Pa\,m^3/s}`, why: "" },
    { q: "Potřebná čerpací rychlost", sym: "S", unit: "m³/s", ans: 2.079,
      hint: "S = q/p.", tex: R`S=\frac{q}{p}=\frac{2{,}08\cdot10^{-2}}{10^{-2}}=2{,}08\ \mathrm{m^3/s}=2080\ \mathrm{l/s}`,
      why: "Pár miligramů vodíku za minutu vyžaduje velkou difúzní nebo turbomolekulární vývěvu." }
  ],
  tk: [[R`q=\frac{q_m}{\gamma_1}=q_m\frac{R^*T}{M}`, "T"], [R`S=\frac{q}{p}`, "T"]]
},

/* ---------- 5. Proudění plynu a vodivost potrubí ---------- */
{
  id: "vaf5-1", num: "5.1", kind: "Otázka", src: "Zkouška MVAF-A, ot. 1; MPA-VAF_B, ot. 1; MVAF-D, ot. 1; skripta A, kap. 2.2", page: 34,
  title: "Typy proudění a na čem závisí vodivost trubice",
  task: "Definuj podmínky pro vakuovou vodivost trubic v oblasti viskózního, molekulárního a efúzního proudění. Jak vodivost závisí na délce L, průměru D a tlaku p? Uveď vztahy.",
  steps: [
    { q: "Ohmův zákon pro vakuovou techniku: jak je definován odpor a vodivost potrubí?",
      kw: ["p1|delta|rozdil|tlak", "q|proud"],
      hint: "Analogie U = RI: co je „napětí“ a co „proud“?",
      a: R`<p>$Z=\frac{p_1-p_2}{q}$, $C=\frac1Z=\frac{q}{p_1-p_2}$ [l/s]. Řazení jako u odporů: <b>sériově</b> se sčítají odpory $\frac1C=\frac1{C_1}+\frac1{C_2}$, <b>paralelně</b> vodivosti $C=C_1+C_2$.</p>` },
    { q: "Kdy nastává turbulentní proudění?",
      opts: ["Re > 2200, v praxi na začátku čerpání nad asi 10–20 kPa", "Když je volná dráha větší než průměr trubice", "Re < 1100 při nízkém tlaku", "Jen v efúzní oblasti"], ans: 0,
      a: R`<p>Kritérium je Reynoldsovo číslo $Re=\frac{d\,v_p\,\rho}{\eta}=\frac{4\mu}{\pi kT\eta}\cdot\frac{pS}{d}$. Vznikají víry a zpětné proudy, vodivost klesá. Ve vakuové aparatuře jen na začátku čerpání z atmosféry.</p>` },
    { q: "Viskózní (hydrodynamické, laminární) proudění: podmínka a závislost vodivosti",
      opts: ["l̄ ≪ D; C_H = π r⁴ p_m / (8 η L) — roste s D⁴ a s tlakem, klesá s L", "l̄ > D; C ∝ D³/L, nezávisí na tlaku", "l̄ ≫ D, L ≪ D; C ∝ D²"], ans: 0,
      a: R`<p>Plyn se pohybuje ve vrstvách rovnoběžných s osou, u stěny nejpomaleji, v ose nejrychleji. Podmínky: <b>není turbulence a $\bar l\ll D$</b>, pro běžné trubice od desítek kPa do asi 10⁻¹ Pa.</p>
<p>\[C_H=\frac{\pi}{8}\cdot\frac{r^4}{\eta L}\,p_m,\qquad p_m=\frac{p_1+p_2}{2}\]</p><p>Úměrná $D^4$, $p_m$, nepřímo $L$ a viskozitě.</p>` },
    { q: "Molekulární proudění: podmínka a závislost vodivosti",
      opts: ["D < l̄, L > D; C_M ∝ D³/L · √(T/M), nezávisí na tlaku", "l̄ ≪ D; C ∝ D⁴ p/L", "C_M roste s tlakem lineárně"], ans: 0,
      a: R`<p>Molekuly se srážejí jen se stěnou, ne mezi sebou. Podmínka $D\lt\bar l$ a trubice delší než průměr; pro běžné trubice tlak pod asi 1 Pa.</p>
<p>\[C_M=\frac{4\sqrt{2\pi}}{3}\sqrt{\frac{kT}{\mu}}\,\frac{r^3}{L}=\frac{4\sqrt{2\pi}}{3}\sqrt{RT}\,\frac{r^3}{L}\]</p><p>Pro vzduch 20 °C prakticky $C_M\approx12{,}1\,D^3/L$ [l/s; cm]. <b>Nezávisí na tlaku</b>, jen na rozměrech a druhu plynu (∝ $\sqrt{T/M}$).</p>` },
    { q: "Efúzní proudění: podmínka a závislost vodivosti",
      opts: ["l̄ ≫ D a l̄ ≫ L (otvor, velmi krátká trubice); C_E = ¼ A v̄ ∝ D², nezávisí na tlaku ani délce", "l̄ ≪ D; C_E ∝ p", "C_E ∝ D³/L"], ans: 0,
      a: R`<p>Vodivost otvoru: většina molekul proletí bez srážky se stěnou. \[C_E=\tfrac14A\bar v\] Pro vzduch 300 K asi 11,7 l/s na každý cm² otvoru. Lineárně s plochou ($D^2$), s $\sqrt{T/M}$. Pro otvor 10 cm platí pod asi 10⁻² Pa. U delší trubice je výsledná vodivost sériová kombinace $\frac1C=\frac1{C_E}+\frac1{C_M}$.</p>`,
      why: "Shrnutí: viskózní ∝ r⁴ (a p), molekulární ∝ r³/L, efúzní ∝ r². V přechodové oblasti (D ≈ l̄) se C_H a C_M sčítají." }
  ],
  tk: [[R`C_H=\frac{\pi r^4}{8\eta L}p_m`, "T"], [R`C_M\approx12{,}1\frac{D^3}{L}\ \mathrm{[l/s;\,cm]}`, "T"], [R`C_E=\tfrac14A\bar v`, "T"]]
},
{
  id: "vaf5-2", num: "5.2", kind: "Otázka", src: "Zkouška MVAF-A, ot. 2; MVAF-D, ot. 1c; skripta A, kap. 2.2.5", page: 38,
  title: "Efúzní paradox",
  task: "a) Vysvětli tzv. efúzní paradox. b) Uveď vztah pro výpočet. c) Kdy se uplatňuje? Spočítej skutečný tlak v peci a v kryostatu.",
  steps: [
    { q: "a) V čem spočívá efúzní paradox?",
      a: R`<p>Dvě části aparatury s různou teplotou spojuje otvor a je v nich efúzní režim ($\bar l\gg D$). V rovnováze musí oběma směry projít stejný počet částic: $\tfrac14N_{V1}\bar v_1=\tfrac14N_{V2}\bar v_2$. Teplejší molekuly jsou rychlejší, takže tam musí být <b>menší koncentrace, ale vyšší tlak</b>. Tlak tedy v rovnováze není všude stejný, je vyšší tam, kde je vyšší teplota.</p>` },
    { q: "b) Vztah mezi tlaky a teplotami:",
      opts: ["p_1/p_2 = √(T_1/T_2)", "p_1/p_2 = T_1/T_2", "p_1 = p_2", "p_1/p_2 = √(T_2/T_1)"], ans: 0,
      a: R`<p>\[\frac{p_1}{kT_1}\sqrt{\frac{8kT_1}{\pi\mu}}=\frac{p_2}{kT_2}\sqrt{\frac{8kT_2}{\pi\mu}}\;\Rightarrow\;\frac{p_1}{p_2}=\sqrt{\frac{T_1}{T_2}}\]</p>` },
    { q: "c) Vakuoměr při 20 °C ukazuje p_1, žíháme v peci při 2000 °C. Kolikrát je tlak v peci vyšší?", sym: "p2/p1", unit: "", ans: 2.785,
      hint: "p_2/p_1 = √(T_2/T_1) s teplotami v kelvinech.",
      tex: R`\frac{p_2}{p_1}=\sqrt{\frac{2273}{293}}=2{,}79`, why: "" },
    { q: "c) Kryostat s kapalným heliem 4,2 K, vakuoměr při 20 °C: poměr skutečného a změřeného tlaku", sym: "p2/p1", unit: "", ans: 0.1197,
      hint: "Stejný vztah, T_2 = 4,2 K.", tex: R`\frac{p_2}{p_1}=\sqrt{\frac{4{,}2}{293}}=0{,}12`,
      why: "Skutečný tlak v kryostatu je asi 8,4× menší, než ukazuje vakuoměr." },
    { q: "c) Kdy se efúzní paradox uplatňuje?",
      kw: ["teplot", "efuz|volna|nizk"],
      hint: "Dvě podmínky: co se liší mezi částmi aparatury a jaký je režim proudění.",
      a: R`<p>Když jsou části aparatury na <b>různé teplotě</b> (vysokoteplotní pece, kryostaty, kryovývěvy, vakuoměr mimo měřený prostor) a tlak je tak nízký, že nastává <b>efúzní režim</b> (volná dráha větší než otvor). Při viskózním proudění se tlak vyrovná normálně.</p>` }
  ],
  tk: [[R`\frac{p_1}{p_2}=\sqrt{\frac{T_1}{T_2}}`, "T"]]
},
{
  id: "vaf5-3", num: "5.3", kind: "Výpočet", src: "Skripta A, kap. 2.2 (vztahy 2.12–2.17)",
  title: "Vodivost trubice D = 10 cm, L = 1 m pro vzduch",
  task: "Trubice o průměru 10 cm a délce 1 m vede vzduch o teplotě 300 K. Spočítej a) efúzní vodivost samotného otvoru, b) molekulární vodivost trubice, c) výslednou vodivost při velmi nízkém tlaku (otvor + trubice v sérii), d) viskózní vodivost při středním tlaku 10 Pa.",
  given: ["D = 10 cm (r = 0,05 m)", "L = 1 m", "T = 300 K, M = 29 (v̄ = 468 m/s)", "η = 1,73·10⁻⁵ Pa·s", "p_m = 10 Pa"],
  steps: [
    { q: "Efúzní vodivost 1 cm² otvoru", sym: "C_E1", unit: "l/s", ans: 11.7,
      hint: "C = ¼ A v̄ s A = 10⁻⁴ m².", tex: R`C_E=\tfrac14\cdot10^{-4}\cdot468=1{,}17\cdot10^{-2}\ \mathrm{m^3/s}=11{,}7\ \mathrm{l/s}`, why: "Číslo na zapamatování: otvor 1 cm² ≈ 11,7 l/s pro vzduch." },
    { q: "a) Efúzní vodivost otvoru D = 10 cm", sym: "C_E", unit: "l/s", ans: 918.9,
      hint: "A = π r² = 78,5 cm².", tex: R`C_E=78{,}5\cdot11{,}7=919\ \mathrm{l/s}`, why: "" },
    { q: "b) Molekulární vodivost trubice", sym: "C_M", unit: "l/s", ans: 122.5, alt: [121],
      hint: "C_M = (4√(2π)/3)·√(R*T/M)·r³/L, nebo prakticky 12,1 D³/L.",
      tex: R`C_M=3{,}342\cdot\sqrt{\frac{8314\cdot300}{29}}\cdot\frac{0{,}05^3}{1}=3{,}342\cdot293\cdot1{,}25\cdot10^{-4}=0{,}1225\ \mathrm{m^3/s}`,
      why: "Prakticky: 12,1·10³/100 = 121 l/s." },
    { q: "c) Výsledná vodivost (otvor a trubice v sérii)", sym: "C", unit: "l/s", ans: 108.1,
      hint: "1/C = 1/C_E + 1/C_M.", tex: R`C=\frac{C_EC_M}{C_E+C_M}=\frac{919\cdot122{,}5}{1041}=108\ \mathrm{l/s}`, why: "Výsledná vodivost je menší než každá ze složek." },
    { q: "d) Viskózní vodivost při p_m = 10 Pa", sym: "C_H", unit: "l/s", ans: 1419,
      hint: "C_H = π r⁴ p_m / (8 η L).",
      tex: R`C_H=\frac{\pi\cdot0{,}05^4\cdot10}{8\cdot1{,}73\cdot10^{-5}\cdot1}=1{,}42\ \mathrm{m^3/s}=1419\ \mathrm{l/s}`,
      why: "Při 10 Pa je trubice vodivější víc než 10× než v molekulární oblasti; při 0,1 Pa by C_H byla jen 14 l/s a převládne C_M." }
  ],
  tk: [[R`\frac1C=\frac1{C_1}+\frac1{C_2}`, "T", "sériově"], [R`C=C_1+C_2`, "T", "paralelně"]]
}

]);
})();

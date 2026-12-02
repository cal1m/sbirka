/* Okruhy VAF_7 až VAF_10: proudění a povrchové procesy, plazma a naprašování, diagnostika plazmatu a iontové zdroje,
   hmotnostní spektrometrie a měření čerpací rychlosti a vodivosti.
   Zadání: OTÁZKY A PŘÍKLADY _ OKRUH_VAF_7–10 (průběžné hodnocení, 5 bodů za otázku).
   Řešení: Vacuum Technology A, B a C (Boušek 2025), přednášky KAUF, magn, ECR (Boušek), laboratorní úlohy 1–3 (vlastní protokol). */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- Okruh 7 ---------- */
{
  id: "vaf7-1", num: "7.1", kind: "Otázka", src: "Okruh VAF_7, ot. 1; skripta A, kap. 2.2.5", page: 38,
  title: "Efúzní paradox",
  task: "a) Vysvětlete pojem „efúzní paradox“. b) Uveďte alespoň dva příklady.",
  steps: [
    { q: "a) V čem spočívá efúzní paradox?",
      a: R`<p>Dvě části aparatury s různou teplotou spojuje otvor a tlak je tak nízký, že nastává <b>efúzní režim</b> ($\bar l\gg$ průměr otvoru). V rovnováze projde otvorem oběma směry stejný počet částic: $\tfrac14N_{V1}\bar v_1=\tfrac14N_{V2}\bar v_2$. Teplejší molekuly jsou rychlejší, proto tam musí být menší koncentrace, ale <b>vyšší tlak</b>. Tlak v propojených částech tedy není stejný („paradox“).</p>` },
    { q: "Vztah mezi tlaky a teplotami:",
      opts: ["p₁/p₂ = √(T₁/T₂)", "p₁/p₂ = T₁/T₂", "p₁ = p₂", "p₁/p₂ = √(T₂/T₁)"], ans: 0,
      a: R`<p>Dosazením $N_V=p/kT$ a $\bar v\propto\sqrt T$: \[\frac{p_1}{\sqrt{T_1}}=\frac{p_2}{\sqrt{T_2}}\;\Rightarrow\;\frac{p_1}{p_2}=\sqrt{\frac{T_1}{T_2}}\]</p>` },
    { q: "b) Vakuoměr při 20 °C, pec při 2000 °C: kolikrát je tlak v peci vyšší?", sym: "p2/p1", unit: "", ans: 2.785,
      hint: "√(T₂/T₁), teploty v K.", tex: R`\frac{p_2}{p_1}=\sqrt{\frac{2273}{293}}=2{,}79`, why: "" },
    { q: "b) Kryostat s kapalným heliem (4,2 K), vakuoměr při 20 °C: poměr skutečného a změřeného tlaku", sym: "p2/p1", unit: "", ans: 0.1197,
      hint: "Stejný vztah s T₂ = 4,2 K.", tex: R`\frac{p_2}{p_1}=\sqrt{\frac{4{,}2}{293}}=0{,}12`, why: "Skutečný tlak v kryostatu je asi 8,4× menší, než ukazuje vakuoměr." },
    { q: "b) Uveď další příklady, kde se efúzní paradox uplatní.",
      a: R`<ul><li>vysokoteplotní vakuové pece, žíhání, odplyňování</li><li>kryostaty, kryovývěvy, kryopanely</li><li>vakuoměr připojený tenkou trubkou k místu s jinou teplotou (měření tlaku nad výparníkem při napařování)</li><li>Knudsenova cela (efúzní zdroj pro MBE)</li></ul><p>Při viskózním proudění ($\bar l\ll D$) se tlaky vyrovnají normálně.</p>` }
  ],
  tk: [[R`\frac{p_1}{p_2}=\sqrt{\frac{T_1}{T_2}}`, "T"]]
},
{
  id: "vaf7-2", num: "7.2", kind: "Otázka", src: "Okruh VAF_7, ot. 2; skripta A, kap. 2.2.3", page: 35,
  title: "Molekulární proudění: kritéria, tlak pro trubici 3 cm, vodivost",
  task: "a) Jaká jsou kritéria pro molekulární proudění? b) Jaké rozmezí tlaků tomu odpovídá pro trubici o průměru 3 cm? c) Uveďte výraz pro výpočet molekulární vodivosti trubice délky L a průměru d.",
  given: ["d = 3 cm", "vzduch: l̄ ≈ 6,6·10⁻³/p [m; Pa]"],
  steps: [
    { q: "a) Kritérium molekulárního proudění:",
      opts: ["d < l̄ < L: volná dráha větší než průměr, trubice delší než průměr", "l̄ ≪ d", "l̄ ≫ d i L (otvor)", "Re > 2200"], ans: 0,
      a: R`<p>Molekuly se srážejí jen se stěnami, ne mezi sebou; každá se po dopadu odrazí do náhodného směru (difúzní odraz). Pro běžné trubice to odpovídá tlaku pod ~1 Pa. Pro $\bar l\gg L$ (otvor, krátká trubice) jde o efúzi.</p>` },
    { q: "b) Pod jakým tlakem je proudění v trubici 3 cm molekulární?", sym: "p", unit: "Pa", ans: 0.22,
      hint: "Podmínka l̄ > d: 6,6·10⁻³/p > 0,03 m.",
      tex: R`\bar l>d\;\Rightarrow\;p<\frac{6{,}6\cdot10^{-3}}{0{,}03}=0{,}22\ \mathrm{Pa}`,
      why: "Molekulární proudění pod ~0,2 Pa (vzduch, pokojová teplota). Mezi touto hranicí a hranicí viskózního proudění je přechodová oblast." },
    { q: "c) Molekulární vodivost trubice:",
      opts: ["C_M = (4√(2π)/3)·√(RT)·r³/L ≈ 12,1·d³/L [l/s; cm]", "C_M = π r⁴ p_m/(8ηL)", "C_M = ¼ A v̄"], ans: 0,
      a: R`<p>\[C_M=\frac{4\sqrt{2\pi}}{3}\sqrt{\frac{R^*T}{M}}\,\frac{r^3}{L}=\frac{d^3}{6L}\sqrt{\frac{2\pi R^*T}{M}}\] Pro vzduch 20 °C: $C_M\approx12{,}1\,d^3/L$ [l/s; cm]. <b>Nezávisí na tlaku</b>, roste s $d^3$, klesá s $L$, roste s $\sqrt{T/M}$ (vodík ~3,8× víc než vzduch).</p>` },
    { q: "Molekulární vodivost trubice d = 3 cm, L = 1 m pro vzduch", sym: "C_M", unit: "l/s", ans: 3.267,
      hint: "C_M ≈ 12,1 d³/L s d a L v cm.", tex: R`C_M=12{,}1\cdot\frac{3^3}{100}=3{,}27\ \mathrm{l/s}`, why: "" }
  ],
  tk: [[R`C_M\approx12{,}1\frac{d^3}{L}\ \mathrm{[l/s;\,cm]}`, "T"]]
},
{
  id: "vaf7-3", num: "7.3", kind: "Otázka", src: "Okruh VAF_7, ot. 3; skripta A, kap. 2.2.2", page: 35,
  title: "Viskózní proudění: kritéria, tlak pro trubici 3 cm, vodivost",
  task: "a) Jaká jsou kritéria pro viskózní proudění? b) Jaké rozmezí tlaků tomu odpovídá pro trubici o průměru 3 cm? c) Uveďte výraz pro výpočet viskózní (hydrodynamické) vodivosti trubice délky L a průměru d.",
  given: ["d = 3 cm", "vzduch: l̄ ≈ 6,6·10⁻³/p [m; Pa]", "„≪“ bereme jako aspoň 10× menší"],
  steps: [
    { q: "a) Kritéria viskózního (laminárního) proudění:",
      opts: ["Není turbulence (Re < 2200) a l̄ ≪ d", "l̄ > d", "Re > 2200", "l̄ ≫ L"], ans: 0,
      a: R`<p>Plyn se pohybuje ve vrstvách rovnoběžných s osou, u stěny nejpomaleji, v ose nejrychleji; rozhoduje viskozita. Molekuly se srážejí hlavně mezi sebou. Pro běžné trubice od desítek kPa do ~10⁻¹ Pa. Nad tím (začátek čerpání z atmosféry) hrozí turbulence.</p>` },
    { q: "b) Nad jakým tlakem je v trubici 3 cm proudění viskózní (l̄ ≤ d/10)?", sym: "p", unit: "Pa", ans: 2.2, alt: [22],
      hint: "l̄ ≤ 3 mm: p ≥ 6,6·10⁻³ / 0,003.",
      tex: R`\bar l\le\frac{d}{10}\;\Rightarrow\;p\ge\frac{6{,}6\cdot10^{-3}}{0{,}003}=2{,}2\ \mathrm{Pa}`,
      why: "Číslo závisí na tom, jak přísně bereš „≪“: s l̄ ≤ d/100 vyjde 22 Pa (uznává se obojí). Horní hranice je turbulence, při běžných průtocích nad ~10 kPa. Mezi 0,22 Pa a ~2 Pa je přechodové proudění." },
    { q: "c) Viskózní (hydrodynamická) vodivost trubice:",
      opts: ["C_H = π r⁴ p_m / (8 η L) = π d⁴ p_m / (128 η L)", "C_H = 12,1 d³/L", "C_H = ¼ A v̄"], ans: 0,
      a: R`<p>\[C_H=\frac{\pi}{8}\cdot\frac{r^4}{\eta L}\,p_m=\frac{\pi d^4}{128\,\eta L}\,p_m,\qquad p_m=\frac{p_1+p_2}{2}\] Roste se <b>čtvrtou mocninou průměru</b> a lineárně se středním tlakem, klesá s délkou a viskozitou.</p>` },
    { q: "Viskózní vodivost trubice d = 3 cm, L = 1 m při p_m = 10 Pa (η = 1,8·10⁻⁵ Pa·s)", sym: "C_H", unit: "l/s", ans: 11.04,
      hint: "C_H = π d⁴ p_m / (128 η L), d v m, výsledek v m³/s.",
      tex: R`C_H=\frac{\pi\cdot0{,}03^4\cdot10}{128\cdot1{,}8\cdot10^{-5}\cdot1}=0{,}0110\ \mathrm{m^3/s}=11{,}0\ \mathrm{l/s}`,
      why: "Při 10 Pa je trubice 3,4× vodivější než v molekulární oblasti (3,3 l/s), při 100 Pa už 34×." }
  ],
  tk: [[R`C_H=\frac{\pi d^4}{128\eta L}p_m`, "T"]]
},
{
  id: "vaf7-4", num: "7.4", kind: "Otázka", src: "Okruh VAF_7, ot. 4; skripta A, kap. 3.1", page: 40,
  title: "Henryho a Langmuirova izoterma",
  task: "a) Jakou situaci popisují Henryho izoterma a Langmuirova izoterma? b) Vysvětlete jejich význam pro vakuovou techniku.",
  steps: [
    { q: "Co obecně popisuje adsorpční izoterma?",
      opts: ["Množství plynu adsorbovaného na povrchu v závislosti na tlaku při stálé teplotě", "Závislost tlaku na teplotě při stálém objemu", "Rychlost čerpání v závislosti na čase"], ans: 0,
      a: R`<p>Na povrchu mají atomy nenasycené vazby a zachycují molekuly plynu. Rovnováha mezi adsorpcí a desorpcí určuje pokrytí povrchu. Langmuirův model: $\frac{M_1}{M_{max}}=\frac{p\beta}{1+p\beta}$, $\beta$ závisí na střední době pobytu molekuly na povrchu (a ta exponenciálně na teplotě).</p>` },
    { q: "a) Henryho izoterma popisuje:",
      opts: ["Malé pokrytí (vysoká teplota, malý tlak): adsorbované množství roste lineárně s tlakem, M₁ = M_max pβ", "Nasycený povrch pokrytý monovrstvou už při velmi malém tlaku", "Kondenzaci mnoha vrstev u tlaku nasycených par"], ans: 0,
      a: R`<p>Limita $p\beta\ll1$ (vysoká teplota, $\beta\to0$): povrch je obsazen jen zčásti, množství adsorbovaného plynu je přímo úměrné tlaku. Analogie Henryho zákona pro rozpustnost plynu v kapalině.</p>` },
    { q: "a) Langmuirova izoterma (limitní případ) popisuje:",
      opts: ["Nízkou teplotu nebo silnou vazbu: povrch je nasycen monovrstvou i při velmi malém tlaku, M₁ ≈ M_max", "Lineární růst s tlakem", "Multivrstvy"], ans: 0,
      a: R`<p>Pro $p\beta\gg1$ přechází izoterma v nasycení: zachytí se nejvýš jedna monomolekulární vrstva a pokrytí na tlaku téměř nezávisí. Mnoho vrstev u tlaku nasycených par popisuje až izoterma BET.</p>` },
    { q: "b) Jaký mají izotermy význam pro vakuovou techniku?",
      a: R`<ul><li>Určují, kolik plynu je na vnitřních površích aparatury, a tedy <b>desorpci</b>, která při nízkém tlaku limituje mezní tlak a dobu čerpání.</li>
<li>Langmuirův případ: i ve vysokém vakuu zůstává povrch pokrytý monovrstvou (voda), stačí ji odstranit jen <b>ohřevem</b> (vypékání 300–350 °C) – snížením teploty přejdeme k Henryho oblasti.</li>
<li>Jsou základem <b>sorpčních vývěv</b>: zeolit chlazený LN₂ (velké β, nasycení) pohltí mnoho plynu, při ohřátí ho uvolní (regenerace); kryoadsorpce na aktivním uhlí.</li>
<li>Odhad doby vytvoření monovrstvy a čistoty povrchu v ultravakuu.</li></ul>` }
  ]
},
{
  id: "vaf7-5", num: "7.5", kind: "Otázka", src: "Okruh VAF_7, ot. 5; skripta A, kap. 4", page: 45,
  title: "Tlak nasycené páry a Augustova rovnice",
  task: "a) Definujte tlak nasycené páry. b) Vysvětlete význam Augustovy rovnice.",
  steps: [
    { q: "a) Tlak nasycené páry je:",
      opts: ["Tlak páry v rovnováze s kapalnou (pevnou) fází při dané teplotě, kdy se počet odpařených a kondenzujících molekul rovná", "Tlak, při kterém se kapalina začne ohřívat", "Atmosférický tlak nad kapalinou"], ans: 0,
      a: R`<p>V uzavřeném prostoru se ustaví dynamická rovnováha: kolik molekul se za čas vypaří, tolik jich zkondenzuje. Tlak nasycené páry (tenze par) <b>závisí jen na teplotě</b> a druhu látky, ne na objemu. Je-li parciální tlak menší, látka se odpařuje; je-li větší, kondenzuje.</p>` },
    { q: "b) Odvoď Augustovu rovnici z Clausius-Clapeyronovy.",
      hint: "dp/dT = Q_výp / (T ΔV); zanedbej objem kapaliny a dosaď V = R*T/p pro 1 kmol páry.",
      tex: R`\frac{dp}{dT}=\frac{Q_{v}}{TV}=\frac{Q_{v}\,p}{R^*T^2}\;\Rightarrow\;\int\frac{dp}{p}=\frac{Q_{v}}{R^*}\int\frac{dT}{T^2}\;\Rightarrow\;\ln p=A-\frac{B}{T}`,
      why: "B = Q_v/R* (výparné teplo), A je konstanta látky. V grafu ln p proti 1/T je to přímka." },
    { q: "b) Jaký má Augustova rovnice význam pro vakuovou techniku?",
      a: R`<p>Tenze par roste s teplotou <b>exponenciálně</b>: malé ohřátí ji zvýší o řády. Proto:</p>
<ul><li>určuje, které materiály smí být ve vakuu (kovy s vysokou tenzí: Zn, Cd, Pb, mosaz; plasty a maziva), a do jaké teploty (vypékání, žhavená vlákna)</li>
<li>mezní tlak vývěv s pracovní kapalinou (olej DOV, ROV) a nutnost <b>lapačů chlazených LN₂</b> (ochlazením klesne tenze par o řády)</li>
<li>volbu teploty při <b>napařování</b> (potřebná tenze řádu 1 Pa) a kryovývěvy (kondenzace na studeném panelu)</li>
<li>kondenzaci vody na chlazených plochách (rosný bod) a gasbalast</li></ul>` }
  ],
  tk: [[R`\ln p=A-\frac BT`, "T", "Augustova rovnice"]]
},
{
  id: "vaf7-6", num: "7.6", kind: "Otázka", src: "Okruh VAF_7, ot. 6; skripta A, kap. 1.6", page: 27,
  title: "Na čem závisí viskozita plynu",
  task: "Jak závisí viskozita plynu a) na druhu plynu, b) na teplotě, c) na tlaku?",
  steps: [
    { q: "Vztah pro viskozitu z kinetické teorie:",
      opts: ["η = ⅓ N_V μ v̄ l̄ = μ v̄ / (3√2 π d²)", "η = N_V k T", "η = ¼ N_V v̄"], ans: 0,
      a: R`<p>Viskozita je přenos hybnosti mezi vrstvami plynu: molekula přenese hybnost $\mu v$ na vzdálenost $\bar l$. Dosazením $\bar l=1/(\sqrt2\pi d^2N_V)$ se koncentrace vykrátí.</p>` },
    { q: "a) Jak závisí viskozita na druhu plynu?",
      opts: ["η ∝ √M / d²: roste s odmocninou molekulové hmotnosti, klesá se čtvercem průměru molekuly", "Nezávisí na druhu plynu", "η ∝ 1/M"], ans: 0,
      a: R`<p>$\mu\bar v\propto M\sqrt{T/M}=\sqrt{MT}$, tedy $\eta\propto\frac{\sqrt{MT}}{d^2}$. Vodík (lehký, ale malý): 8,4 µPa·s, dusík 17 µPa·s, vzduch ~18 µPa·s, argon 22 µPa·s.</p>` },
    { q: "b) Jak závisí viskozita na teplotě?",
      opts: ["Roste s √T (přesněji se Sutherlandovou korekcí 1/(1 + C/T) rychleji)", "Klesá s teplotou jako u kapalin", "Nezávisí na teplotě"], ans: 0,
      a: R`<p>Teplejší molekuly jsou rychlejší a přenesou víc hybnosti. Pozor: u <b>kapalin</b> viskozita s teplotou klesá, u plynů roste.</p>` },
    { q: "c) Jak závisí viskozita na tlaku?",
      opts: ["Nezávisí, dokud l̄ ≪ rozměr; když l̄ dosáhne rozměru zařízení, klesá úměrně tlaku", "Roste s tlakem lineárně vždy", "Klesá s tlakem vždy"], ans: 0,
      a: R`<p>Molekul je úměrně tlaku víc, ale každá přenese hybnost na úměrně kratší vzdálenost ($N_V\bar l$ = konst.). Až když $\bar l$ je srovnatelná s rozměrem (mezera, kulička), přenos hybnosti klesá s tlakem: na tom stojí <b>viskózní vakuoměr</b> (rotující kulička, ~10² až 10⁻¹ Pa) a tlumení vibrací plynem.</p>` }
  ],
  tk: [[R`\eta=\frac{\mu\bar v}{3\sqrt2\pi d^2}\propto\frac{\sqrt{MT}}{d^2}`, "T"]]
},

/* ---------- Okruh 8 ---------- */
{
  id: "vaf8-1", num: "8.1", kind: "Otázka", src: "Okruh VAF_8, ot. 1; skripta C, kap. 9.2.2; přednáška magn", page: 34,
  title: "Nerovnovážné plazma",
  task: "a) Definujte nerovnovážné plazma. b) Jaké jsou výhody použití nerovnovážného plazmatu v technologii? c) Proč jsou v nerovnovážném plazmatu hlavním nositelem energie elektrony?",
  steps: [
    { q: "a) Nerovnovážné (nízkoteplotní) plazma je:",
      opts: ["Ionizovaný plyn, ve kterém mají elektrony mnohem vyšší energii (jednotky eV) než těžké částice (teplota max. stovky K)", "Plazma, ve kterém mají všechny částice stejnou teplotu tisíců K", "Neionizovaný plyn při nízkém tlaku"], ans: 0,
      a: R`<p>Elektrony, ionty a neutrální částice nejsou v tepelné rovnováze: $T_e\gg T_i\approx T_n$. Vzniká v elektrických výbojích při nízkém tlaku (od ~10⁻² Pa až po stovky kPa u speciálních výbojů): DC, RF (13,56 MHz), mikrovlnné (2,45 GHz). Stupeň ionizace je malý (často pod 1 %).</p>` },
    { q: "b) Výhody nerovnovážného plazmatu v technologii:",
      a: R`<ul><li>Energetické elektrony disociují, excitují a ionizují molekuly → <b>radikály a ionty</b> zahájí chemické reakce s aktivační energií řádu eV, které by jinak vyžadovaly tisíce K.</li>
<li>Těžké částice i substrát zůstávají <b>studené</b>: lze zpracovat polymery, hotové polovodičové struktury, textil.</li>
<li>Ionty urychlené v temném prostoru dodají směrovost: anizotropní suché leptání, naprašování, hustší vrstvy.</li>
<li>Použití: mikroelektronika (leptání, PECVD, naprašování), povlaky, čištění a aktivace povrchů, nanotechnologie, likvidace odpadů.</li></ul>` },
    { q: "c) Proč energii z elektrického pole získávají hlavně elektrony? Vyber všechny důvody.",
      opts: ["Elektron má malý srážkový průřez, a tedy delší volnou dráhu, na které nabere víc energie", "Při pružné srážce s těžkou částicí ztratí jen nepatrnou část energie (~0,2 % pro H)", "Elektron má větší náboj než iont", "Pro ionizaci elektronem stačí W₁ > W, těžká částice potřebuje až 2W"], ans: [0, 1, 3],
      a: R`<p>Elektron vidí atom jako terč $\pi r^2$, dvě molekuly se srazí na ploše $\pi(2r)^2$ (4× větší), a elektron naráží na prakticky stojící terč (u molekul další faktor $\sqrt2$). Malá hmotnost: v pružné srážce předá jen poměr ~$2m_e/M$ energie, takže ji z pole hromadí. Podmínka ionizace $W_1>W(1+m_1/m_2)$: pro $m_1\ll m_2$ stačí $W_1>W$. Náboj má elektron stejný (opačný) jako jednou nabitý iont.</p>` }
  ]
},
{
  id: "vaf8-2", num: "8.2", kind: "Otázka", src: "Okruh VAF_8, ot. 2; skripta C, kap. 8.1 a 8.3; podklady Detekce nabitých částic", page: 3,
  img: "img/faraday.png", w: 802, h: 422,
  title: "Sekundární emise elektronů a Faradayova sonda",
  task: "a) Charakterizujte proces sekundární emise elektronů. b) Uveďte alespoň tři příklady, kdy se sekundární emise využívá nebo kdy způsobuje komplikace. c) Nakreslete Faradayovu sondu pro měření proudu nabitých částic a vysvětlete její funkci.",
  steps: [
    { q: "a) Co je sekundární emise a jaké skupiny elektronů se při ní uvolňují?",
      a: R`<p>Uvolnění elektronů z povrchu po dopadu primárních částic (elektronů, iontů, excitovaných atomů). Po dopadu elektronů vznikají tři skupiny:</p>
<ul><li><b>pružně odražené</b> elektrony se stejnou energií jako primární,</li>
<li>nepružně odražené (zpětně difundované) se spojitě rozloženou energií,</li>
<li><b>vlastní sekundární</b> elektrony s malou energií (pod ~20 eV).</li></ul>
<p>Dopadající iont předá nejen kinetickou, ale i ionizační a excitační energii, proto emise nastane i při malé rychlosti iontu. Výtěžek (koeficient sekundární emise) závisí na materiálu, úhlu a energii dopadu.</p>` },
    { q: "b) Kde se sekundární emise využívá nebo kde škodí? Vyber všechny správné příklady.",
      opts: ["Elektronový násobič (detektor v hmotnostních spektrometrech)", "Udržení doutnavého výboje: ionty vyrážejí z katody elektrony (γ-proces)", "Zkreslení měření proudu iontů nebo elektronů na kolektoru", "Rastrovací elektronový mikroskop (obraz ze sekundárních elektronů)", "Self-bias RF elektrody klesá při velkém koeficientu sekundární emise"], ans: [0, 1, 2, 3, 4],
      a: R`<p>Další: Penningův vakuoměr a iontová vývěva (udržení výboje), nabíjení izolantů, multipaktorový výboj v RF systémech. Při měření proudu svazku sekundární elektrony odcházející z kolektoru zdánlivě zvětší iontový proud: proto Faradayova sonda.</p>` },
    { q: "c) Jak je Faradayova sonda uspořádána a proč?",
      kw: ["dut|valec|pohar|cup", "sekundar|zachyt|potlac|zpet"],
      hint: "Jaký tvar má kolektor a co se stane se sekundárními elektrony vyraženými uvnitř?",
      a: R`<p>Kolektor je <b>dutý válec (pohárek)</b> se vstupním otvorem, před ním <b>stínicí (potlačovací) elektroda</b> se souosým otvorem stejné velikosti, na záporném potenciálu. Sekundární elektrony vyražené uvnitř dopadnou po odrazu na stěny válce a nemohou uniknout; potlačovací elektroda je odpudí zpět. Změřený proud (převodník proud–napětí s operačním zesilovačem, R a C ve zpětné vazbě) je tedy skutečný proud nabitých částic. Užití: měření proudové hustoty a profilu iontových svazků (Kaufmanův zdroj), kolektor v hmotnostních spektrometrech.</p>` }
  ]
},
{
  id: "vaf8-3", num: "8.3", kind: "Otázka", src: "Okruh VAF_8, ot. 3; přednáška KAUF; Vakuová technika 2 (Penning)",
  title: "Ambipolární difúze",
  task: "a) Vysvětlete pojem ambipolární difúze. b) Jaký má ambipolární difúze praktický význam?",
  steps: [
    { q: "Které částice by z plazmatu ke stěnám difundovaly rychleji, kdyby byly samy?",
      opts: ["Elektrony (lehké a horké, mnohem vyšší rychlost)", "Kladné ionty", "Obě stejně"], ans: 0,
      a: R`<p>Difúzní koeficient $D=\tfrac13\bar l\bar v$; elektrony mají o řády vyšší tepelnou rychlost (malá hmotnost, vysoká $T_e$) i delší volnou dráhu.</p>` },
    { q: "a) Co je ambipolární difúze?",
      kw: ["spolec|spolu|stejn|ambipol", "nabo|pole|potencial"],
      hint: "Co vznikne, když elektrony utečou dřív, a jak to působí na obě složky?",
      a: R`<p>Elektrony začnou utíkat rychleji, plazma se nabije kladně proti okolí a vznikne <b>elektrické pole prostorového náboje</b>, které elektrony brzdí a ionty urychluje. Ustálí se stav, kdy obě složky difundují <b>společně stejnou rychlostí</b> a plazma zůstává kvazineutrální. Ambipolární difúzní koeficient leží mezi iontovým a elektronovým: $D_a\approx D_i\left(1+\frac{T_e}{T_i}\right)$, tedy řádově jako iontový (o něco větší), mnohem menší než elektronový.</p>` },
    { q: "b) Jaký má ambipolární difúze praktický význam?",
      a: R`<ul><li>Určuje <b>ztráty nabitých částic ke stěnám</b> a rozpad (rekombinaci na stěnách) plazmatu, tedy hustotu plazmatu dosažitelnou při daném výkonu.</li>
<li>Vysvětluje, proč je <b>potenciál plazmatu kladný</b> proti stěnám a elektrodám, proč se izolované plochy nabíjejí na plovoucí potenciál a proč ionty dopadají na stěny urychlené v temném prostoru.</li>
<li><b>Magnetické pole</b> ztěžuje pohyb elektronů napříč siločarami a ambipolární difúzi potlačí: soustředění plazmatu v magnetronu, Penningově vakuoměru, iontové vývěvě, Kaufmanově a ECR zdroji.</li>
<li>Při nízkém tlaku (dlouhá volná dráha) jsou ztráty větší, proto výboje při nízkém tlaku potřebují magnetické pole nebo rezonanční buzení.</li></ul>` }
  ],
  tk: [[R`D_a\approx D_i\left(1+\frac{T_e}{T_i}\right)`, "d"]]
},
{
  id: "vaf8-4", num: "8.4", kind: "Otázka", src: "Okruh VAF_8, ot. 4; skripta C, kap. 9.2.1 a 9.3.1", page: 37,
  img: "img/paschen.png", w: 951, h: 555,
  title: "Katodové naprašování: princip, tlak, argon",
  task: "a) Vysvětlete princip technologie katodového naprašování. b) Jaké je rozmezí pracovních tlaků při naprašování? Zdůvodněte. c) Proč se jako pracovní plyn používá argon?",
  steps: [
    { q: "a) Princip katodového naprašování:",
      a: R`<p>V pracovním plynu hoří doutnavý výboj. Kladné ionty z plazmatu jsou urychleny v temném prostoru před katodou a dopadají na <b>katodu = terč</b> z nanášeného materiálu s energií <b>stovek eV</b>. Předají hybnost atomům mřížky a vyrazí (odpráší) povrchové atomy, které letí k substrátu s energií <b>jednotek eV</b> a kondenzují v tenkou vrstvu. Většina energie iontů se mění v teplo, terč se chladí vodou. Výboj se napájí zdrojem s charakterem proudového zdroje.</p>` },
    { q: "b) Pracovní tlak při naprašování:",
      opts: ["10⁻² až 1 Pa", "10⁻⁶ až 10⁻⁴ Pa", "10² až 10⁴ Pa", "pod 10⁻⁸ Pa"], ans: 0,
      a: R`<p>Magnetron typicky 10⁻¹–1 Pa, RF naprašování umožní i nižší tlak.</p>` },
    { q: "b) Proč ne nižší a proč ne vyšší tlak?",
      a: R`<p><b>Dolní mez</b>: výboj musí hořet. Při nízkém tlaku má elektron mezi elektrodami málo srážek, zápalné napětí podle <b>Paschenova zákona</b> (vlevo od minima) prudce roste a výboj nelze udržet; je málo iontů, rychlost naprašování klesá. Magnetické pole (magnetron) prodlouží dráhu elektronů a dovolí jít níž.</p>
<p><b>Horní mez</b>: odprášené atomy musí doletět k substrátu bez mnoha srážek: střední volná dráha (při 1 Pa ~7 mm) má být srovnatelná se vzdáleností terč–substrát. Při vyšším tlaku se atomy rozptýlí (část nedoletí, sníží se rychlost depozice), ztratí energii (horší adheze a hustota vrstvy) a do vrstvy se zabuduje víc plynu.</p>` },
    { q: "c) Proč argon? Vyber oba důvody.",
      opts: ["Je inertní, nereaguje s naprašovaným materiálem ani s vrstvou", "Jeho hmotnost je blízká hmotnosti atomů většiny terčů, přenos hybnosti je optimální", "Má nejnižší ionizační energii ze všech plynů", "Je nejlehčí vzácný plyn"], ans: [0, 1],
      a: R`<p>Přenos hybnosti při srážce dvou těles je nejúčinnější při podobných hmotnostech (Ar 40). Argon je navíc levný a dostupný. Pro reaktivní naprašování se přidává O₂ nebo N₂ (oxidy, nitridy).</p>` }
  ]
},
{
  id: "vaf8-5", num: "8.5", kind: "Otázka", src: "Okruh VAF_8, ot. 5; skripta C, kap. 9.3.2; přednáška magn", page: 39,
  img: "img/rfnapr.png", w: 600, h: 299,
  title: "Vysokofrekvenční naprašování a předpětí na vazebním kapacitoru",
  task: "a) Načrtněte aparaturu pro vysokofrekvenční naprašování a vysvětlete funkci jednotlivých částí. b) Jak se vytvoří stejnosměrné předpětí na vazebním kapacitoru?",
  steps: [
    { q: "Proč se dielektrika nedají naprašovat stejnosměrně?",
      opts: ["Na izolačním terči se nahromadí kladný náboj dopadajících iontů a zastaví další dopad iontů", "Dielektrika mají příliš vysoký bod tání", "Ionty argonu se na dielektriku neodrazí"], ans: 0,
      a: R`<p>RF naprašování (1–50 MHz, standardně <b>13,56 MHz</b>) přenáší energii do výboje <b>kapacitně</b>, terč může být nevodivý; navíc umožní nižší tlak.</p>` },
    { q: "a) Funkce částí aparatury:",
      a: R`<ul><li><b>RF generátor</b> 13,56 MHz (průmyslová frekvence)</li>
<li><b>impedanční přizpůsobení</b> (matching box, LC článek): přizpůsobí impedanci výboje výstupu generátoru, bez něj by se výkon odrážel zpět</li>
<li><b>vazební kondenzátor</b>: odděluje stejnosměrně elektrodu, nabije se na záporné předpětí (u vodivého terče nahradí dielektrikum)</li>
<li><b>RF elektroda s terčem</b> (vodou chlazená, izolovaná temným prostorem / stíněním na malou vzdálenost podle Paschena), <b>substrát</b> na protielektrodě, uzemněné stěny komory jako velká protielektroda</li>
<li>přívod <b>Ar</b> (dávkovací ventil, hmotnostní průtokoměr), tlak 10⁻²–1 Pa, čerpání TV + ROV</li></ul>` },
    { q: "b) Proč se na RF elektrodě vytvoří záporné předpětí?",
      kw: ["elektron", "pohybliv|rychl|lehk|vetsi proud"],
      hint: "Které částice dopadnou na elektrodu v kladné půlvlně a které v záporné, a kolik jich je?",
      a: R`<p>V kladné půlvlně přitáhne elektroda <b>elektrony</b>, které jsou velmi pohyblivé: teče velký proud a vazební kondenzátor se nabije záporně. V záporné půlvlně dopadají pomalé ionty, malý proud kondenzátor nestihne vybít. Záporné napětí na kondenzátoru se s každou periodou zvětšuje, až se střední elektronový a iontový proud za periodu vyrovnají. Elektroda pak má trvale <b>záporné předpětí</b> (self-bias), ionty ji bombardují skoro celou periodu.</p>` },
    { q: "Proč musí mít odprašovaná elektroda menší plochu než protielektroda?",
      opts: ["Úbytek v temném prostoru je U_A/U_B = (F_B/F_A)ⁿ, n ≤ 4: menší elektroda má větší záporné předpětí", "Kvůli chlazení", "Aby měl generátor menší výkon"], ans: 0,
      a: R`<p>Proud obvodem je omezen nasyceným iontovým proudem, který je úměrný ploše elektrody. Na velkou uzemněnou plochu teče velký iontový proud, na malou RF elektrodu malý; rovnováha nastane, když je malá elektroda výrazně zápornější. Ideálně $n=4$, reálně $1\lt n\lt4$.</p>` },
    { q: "Protielektroda (stěny) má 2× větší plochu než terč. Kolikrát větší je úbytek na terči (n = 4)?", sym: "U_A/U_B", unit: "", ans: 16,
      hint: "U_A/U_B = (F_B/F_A)⁴.", tex: R`\frac{U_A}{U_B}=2^4=16`, why: "Už malý rozdíl ploch soustředí téměř celé napětí na menší elektrodu." }
  ],
  tk: [[R`\frac{U_A}{U_B}=\left(\frac{F_B}{F_A}\right)^n,\ n\le4`, "T"]]
},
{
  id: "vaf8-6", num: "8.6", kind: "Otázka", src: "Okruh VAF_8, ot. 6; skripta C, kap. 9.4; přednáška magn", page: 45,
  title: "Planární a barelový reaktor pro suché leptání",
  task: "K jakým technologiím suchého leptání jsou určeny a) planární reaktor, b) barelový reaktor?",
  steps: [
    { q: "a) Planární reaktor umožňuje:",
      opts: ["Iontové (reaktivní iontové) leptání při nízkém tlaku i plazmatické leptání při vyšším tlaku", "Jen plazmatické leptání", "Jen mokré leptání"], ans: 0,
      a: R`<p>Obdoba RF naprašování (13,56 MHz): dvě rovinné elektrody, substráty leží na RF elektrodě, která má mnohem větší plochu než u naprašování; výkon do 1 W/cm², elektroda se chladí vodou.</p>
<ul><li><b>Nízký tlak</b>: široký temný prostor, ionty získají velkou energii, předpětí <b>stovky V</b> → chemické působení + odprašování: <b>reaktivní iontové leptání (RIE)</b>, <b>anizotropní</b>, strmé hrany bez podleptání.</li>
<li><b>Vyšší tlak</b> (~1–10 Pa a víc): tenký temný prostor, předpětí pod 100 V, leptají hlavně radikály → <b>plazmatické leptání</b>, méně anizotropní.</li></ul>` },
    { q: "b) Barelový reaktor umožňuje:",
      opts: ["Jen plazmatické (izotropní) leptání radikály, typicky odstraňování rezistu", "Anizotropní iontové leptání", "Naprašování"], ans: 0,
      a: R`<p>Válcová (sudová) komora, substráty stojí v držácích uvnitř, výboj je buzen obvykle <b>induktivně</b> v celém objemu. Tlak kolem <b>10 Pa a vyšší</b> (volná dráha pod 1 cm), ionty nemají směr ani energii: leptají jen <b>radikály</b>, izotropně. Problém: nerovnoměrná rychlost leptání (difúze radikálů, proudění plynu), řeší se rozložením substrátů a delší dobou. Typické použití: <b>odstraňování (spalování) fotorezistu</b> v kyslíkovém plazmatu, čištění.</p>` },
    { q: "Proč se při suchém leptání používá RF napájení a co se dělá s plyny?",
      a: R`<p>RF dovolí leptat nevodivé vrstvy (oxidy, nitridy) a vytváří záporné předpětí. Leptací plyny (fluoridy, chloridy, O₂) a produkty reakcí jsou agresivní a toxické: odolné vývěvy a speciální (perfluorované) oleje, na výstupu zařízení pro likvidaci zplodin. Produkty musí být <b>těkavé</b> (vysoká tenze par), aby se odčerpaly.</p>` }
  ]
},

/* ---------- Okruh 9 ---------- */
{
  id: "vaf9-1", num: "9.1", kind: "Otázka", src: "Okruh VAF_9, ot. 1; skripta C, kap. 8.5", page: 24,
  img: "img/sonda.png", w: 786, h: 523,
  title: "Charakteristika elektrostatické (Langmuirovy) sondy",
  task: "a) Nakreslete charakteristiku elektrostatické sondy a vyznačte oblast elektronového proudu, iontového proudu a plovoucí potenciál. b) Jak se z této charakteristiky určí koncentrace nabitých částic (hustota plazmatu)? c) Jak se z této charakteristiky určí energie (teplota) elektronů?",
  steps: [
    { q: "a) Co teče sondou v oblasti A (velké záporné napětí)?",
      opts: ["Nasycený iontový proud: elektrony jsou odpuzeny, ionty přitahovány", "Nasycený elektronový proud", "Žádný proud"], ans: 0,
      a: R`<p>Kolem sondy vznikne temný prostor; proud je dán počtem iontů, které tepelným pohybem dopadnou na hranici plazmatu: $N_{iSt}=\tfrac14N_i\bar v_i$. Další zvětšení záporného napětí jen rozšíří temný prostor, proud neroste.</p>` },
    { q: "a) Co je plovoucí potenciál V_f na charakteristice?",
      opts: ["Napětí, při kterém je proud sondou nulový (iontový a elektronový proud se rovnají)", "Napětí v místě zlomu, kde začíná nasycení elektronů", "Napětí zdroje výboje"], ans: 0,
      a: R`<p>Při snižování záporného napětí začnou na sondu dopadat nejrychlejší elektrony a celkový proud klesá, až je nulový: $V_f$. Za ním (oblast B) elektronový proud exponenciálně roste, až u <b>potenciálu plazmatu</b> $V_p$ (zlom) přejde do nasycení (oblast C).</p>` },
    { q: "b) Jak se určí koncentrace iontů?",
      opts: ["Z nasyceného iontového proudu: N_i = 4 I_S / (e v̄_i S)", "Ze sklonu ln I_e", "Z plovoucího potenciálu"], ans: 0,
      a: R`<p>$I_S=\tfrac14eN_i\bar v_iS\;\Rightarrow\;N_i=\left|\frac{4I_S}{e\bar v_iS}\right|$. Elektronová koncentrace z nasyceného elektronového proudu (oblast C): $I_e=\tfrac14eN_e\bar v_eS$, s $\bar v_e=\sqrt{8kT_e/\pi m}$ je \[N_e=\frac{I_e}{eS}\sqrt{\frac{2\pi m}{kT_e}}\] V kvazineutrálním plazmatu $N_e\approx N_i$ = hustota plazmatu.</p>` },
    { q: "c) Jak se určí teplota elektronů?",
      kw: ["sklon|smernic|primk|ln|log"],
      hint: "Jak vypadá elektronový proud v oblasti B v semilogaritmickém grafu?",
      a: R`<p>V oblasti B (mezi $V_f$ a $V_p$) je pro Maxwellovo rozdělení $I_e=S\,I_{e0}\,e^{eV/kT_e}$. V grafu $\ln I_e$ proti $V$ je to <b>přímka</b>, z jejího sklonu: \[\frac{kT_e}{e}=\frac{\Delta V}{\Delta\ln I_e}\] (iontový proud se od celkového nejdřív odečte).</p>` },
    { q: "V oblasti B vzroste ln I_e o 4, když se napětí sondy zvýší o 10 V. Jaká je teplota elektronů v eV?", sym: "kT_e/e|T_e", unit: "eV", ans: 2.5,
      hint: "kT_e/e = ΔV / Δln I_e.", tex: R`\frac{kT_e}{e}=\frac{10}{4}=2{,}5\ \mathrm{eV}\;\;(T_e\approx29\,000\ \mathrm K)`,
      why: "1 eV odpovídá 11 600 K. Typické nerovnovážné plazma: elektrony 1–10 eV, ionty kolem pokojové teploty." }
  ],
  tk: [[R`N_i=\frac{4I_S}{e\bar v_iS}`, "T"], [R`\frac{kT_e}{e}=\frac{\Delta V}{\Delta\ln I_e}`, "T"]]
},
{
  id: "vaf9-2", num: "9.2", kind: "Otázka", src: "Okruh VAF_9, ot. 2; skripta C, kap. 8.5.1 a 9.3.2", page: 25,
  title: "Plovoucí potenciál",
  task: "a) Definujte plovoucí potenciál. b) Jaký má plovoucí potenciál význam v plazmatických technologiích?",
  steps: [
    { q: "a) Plovoucí potenciál je:",
      opts: ["Potenciál, na který se nabije izolovaná elektroda v plazmatu, když se proud elektronů a iontů na ni vyrovná", "Potenciál plazmatu", "Potenciál uzemněné stěny"], ans: 0,
      a: R`<p>Na elektrodu vloženou do plazmatu dopadá zpočátku mnohem víc elektronů než iontů (elektrony jsou rychlejší). Izolovaná elektroda se proto nabije <b>záporně</b>, tím elektrony odpuzuje a ionty přitahuje, až se oba proudy vyrovnají a výsledný proud je nulový. Plovoucí potenciál je záporný proti plazmatu; plazma je tedy vždy kladnější než stěny a elektrody.</p>` },
    { q: "b) Jaký význam má plovoucí potenciál v technologii?",
      a: R`<ul><li>Každý <b>izolovaný substrát</b> (nebo vodivý, ale neuzemněný) se nabije na plovoucí potenciál: ionty na něj dopadají s energií $e(V_p-V_f)$ (jednotky až desítky eV) → mírné iontové bombardování rostoucí vrstvy, zhutnění, čištění; usměrněný tok iontů i bez předpětí.</li>
<li>Je to princip <b>self-biasu RF elektrody</b> (záporné předpětí, naprašování dielektrik, suché leptání).</li>
<li>Určuje energii iontů dopadajících na stěny, sondy a izolanty a s tím odprašování a nabíjení povrchů.</li>
<li>Na charakteristice sondy je referenčním bodem (nulový proud), měří se snadno voltmetrem s velkým vstupním odporem.</li></ul>` }
  ]
},
{
  id: "vaf9-3", num: "9.3", kind: "Otázka", src: "Okruh VAF_9, ot. 3; skripta C, kap. 8.4.2–8.4.4; přednáška KAUF", page: 18,
  img: "img/kaufman.png", w: 690, h: 312,
  title: "Mřížky Kaufmanova iontového zdroje",
  task: "Vysvětlete funkci mřížek u Kaufmanova iontového zdroje: a) stínicí, b) extrakční, c) brzdicí.",
  steps: [
    { q: "Jak Kaufmanův zdroj vytváří plazma?",
      a: R`<p>V ionizační komoře je <b>žhavená katoda</b> (termoemise) a anoda, výboj ~50 V, proud 1–2 A, magnetické pole ~10⁻²–10⁻³ T (cívka nebo magnety) prodlouží dráhu elektronů. Tlak v komoře pod 10⁻¹ Pa, ionizace až ~10 %, malý rozptyl energie iontů (pod 10 eV). Ionty se z plazmatu extrahují soustavou mřížek s mnoha souosými otvory.</p>` },
    { q: "a) Funkce stínicí (screen) mřížky:",
      opts: ["Je na potenciálu blízkém plazmatu, chrání extrakční mřížku před bombardováním a v jejích otvorech se tvoří meniskus plazmatu", "Urychluje ionty velkým záporným napětím", "Odpuzuje elektrony neutralizátoru"], ans: 0,
      a: R`<p>Ionty procházejí jen otvory stínicí mřížky; tvar menisku (hranice plazmatu) určuje fokusaci a divergenci svazku. Bez ní by většina iontů dopadala na extrakční mřížku: velké tepelné namáhání a odprašování. Malé otvory zmenšují vakuovou vodivost → tlakový rozdíl mezi komorou a pracovním prostorem.</p>` },
    { q: "b) Funkce extrakční (urychlovací) mřížky:",
      opts: ["Elektrickým polem mezi ní a stínicí mřížkou vytahuje ionty z hranice plazmatu a urychluje je", "Neutralizuje svazek", "Ohřívá plyn"], ans: 0,
      a: R`<p>Je ve vzdálenosti ~1 mm za stínicí mřížkou. Ionty se urychlí hlavně mezi oběma mřížkami; proud je omezen prostorovým nábojem (Child-Langmuir, $I\propto V^{3/2}$). Energie iontu na terči je dána rozdílem potenciálu místa vzniku (plazma, stínicí mřížka) a terče, takže <b>energii a proud lze řídit nezávisle</b>. Mřížky fungují jako elektrostatická čočka.</p>` },
    { q: "c) Funkce brzdicí (supresorové) mřížky:",
      opts: ["Odstíní velký záporný potenciál extrakční mřížky a zabrání zpětnému toku elektronů z neutralizátoru do mřížkové soustavy", "Brzdí ionty na nulovou energii", "Měří proud svazku"], ans: 0,
      a: R`<p>Svazek se neutralizuje elektrony ze žhaveného vlákna (menší divergence, nenabíjí izolační terč). Extrakční mřížka je proto na záporném potenciálu, aby k ní elektrony neletěly; třetí (brzdicí, obvykle uzemněná) mřížka tento potenciál odstíní a ionty za ní se zpomalí na výslednou energii. Třímřížková soustava má i menší divergenci svazku. Všechny mřížky navíc brání vnikání aktivního plynu z pracovní komory ke žhavené katodě.</p>` }
  ]
},
{
  id: "vaf9-4", num: "9.4", kind: "Výpočet", src: "Okruh VAF_9, ot. 4; skripta C, kap. 8.4.3; podklady Child-Langmuir", page: 21,
  img: "img/extrakce.png", w: 585, h: 312,
  title: "Proud omezený prostorovým nábojem a perveance",
  task: "a) Jaká je u vakuových elektrodových systémů závislost proudu na napětí (proud omezený prostorovým nábojem)? b) Vysvětlete pojem perveance. Spočítej perveanci pro ionty Ar⁺ a proud jedním otvorem při l_e/d_s = 0,5 pro 100 V a 1000 V.",
  given: ["ε₀ = 8,854·10⁻¹² F/m", "e = 1,602·10⁻¹⁹ C", "m_Ar = 40 · 1,6605·10⁻²⁷ kg", "l_e/d_s = 0,5"],
  steps: [
    { q: "a) Jak závisí proud omezený prostorovým nábojem na napětí?",
      opts: ["I ∝ V^(3/2) (Child-Langmuirův zákon)", "I ∝ V (Ohmův zákon)", "I ∝ V²", "I nezávisí na napětí"], ans: 0,
      a: R`<p>Částice mezi elektrodami vytvoří <b>prostorový náboj</b>, který zeslabí pole u emitující plochy; proud je omezen tím, kolik náboje se do prostoru „vejde“. Pro rovinné elektrody: \[J=\frac{4\varepsilon_0}{9}\sqrt{\frac{2q}{m}}\,\frac{V^{3/2}}{d^2}\] Pro otvor o průměru $d_s$: $I=\frac{\pi\varepsilon_0}{9}\sqrt{\frac{2q}{m}}\left(\frac{d_s}{l_e}\right)^2V^{3/2}$.</p>` },
    { q: "b) Co je perveance?",
      kw: ["3/2|napet|v32","geometr|elektrod|srovn|extrakc"],
      hint: "Které veličiny dáš na jednu stranu rovnice a k čemu takové číslo slouží?",
      a: R`<p>Perveance $P=\frac{I}{V^{3/2}}$ [A·V⁻³ᐟ²], u iontových zdrojů normovaná na geometrii: $\frac{I}{V^{3/2}}\left(\frac{l_e}{d_s}\right)^2=\frac{\pi\varepsilon_0}{9}\sqrt{\frac{2q}{m}}$. Vyjadřuje <b>extrakční schopnost elektrodového systému</b> nezávisle na napětí, slouží k jejich srovnání. Závisí na druhu iontu ($\propto1/\sqrt m$): vodík dá ~6× větší proud než argon.</p>` },
    { q: "Normovaná perveance pro Ar⁺", sym: "P", unit: "×10⁻⁹ A·V⁻³ᐟ²", ans: 6.788,
      hint: "P = (π ε₀ / 9) √(2e/m).",
      tex: R`P=\frac{\pi\cdot8{,}854\cdot10^{-12}}{9}\sqrt{\frac{2\cdot1{,}602\cdot10^{-19}}{6{,}642\cdot10^{-26}}}=3{,}091\cdot10^{-12}\cdot2196=6{,}79\cdot10^{-9}\ \mathrm{A\,V^{-3/2}}`,
      why: "Ve skriptech je 66,79·10⁻⁹, to je překlep: jejich vlastní čísla (25 µA a 0,8 mA) odpovídají 6,79·10⁻⁹." },
    { q: "Proud jedním otvorem při 100 V", sym: "I", unit: "µA", ans: 27.15, alt: [25],
      hint: "I = P (d_s/l_e)² V^(3/2), (d_s/l_e)² = 4.",
      tex: R`I=6{,}79\cdot10^{-9}\cdot4\cdot100^{3/2}=2{,}7\cdot10^{-5}\ \mathrm A=27\ \mu\mathrm A`, why: "Skripta: přibližně 25 µA." },
    { q: "Proud jedním otvorem při 1000 V", sym: "I", unit: "mA", ans: 0.8586, alt: [0.8],
      hint: "Stejný vzorec, 1000^(3/2) = 31 623.",
      tex: R`I=6{,}79\cdot10^{-9}\cdot4\cdot31\,623=8{,}6\cdot10^{-4}\ \mathrm A=0{,}86\ \mathrm{mA}`,
      why: "Desetkrát vyšší napětí dá 10^1,5 = 31,6× větší proud. Skutečný proud bývá omezen i hustotou plazmatu." }
  ],
  tk: [[R`I=\frac{\pi\varepsilon_0}{9}\sqrt{\frac{2q}{m}}\left(\frac{d_s}{l_e}\right)^2V^{3/2}`, "T"], [R`P=\frac{I}{V^{3/2}}`, "T"]]
},
{
  id: "vaf9-5", num: "9.5", kind: "Výpočet", src: "Okruh VAF_9, ot. 5; přednáška ECR; podklady Cyklotronová rezonance",
  title: "Elektronová cyklotronová rezonance (ECR)",
  task: "a) Vysvětlete pojem elektronová cyklotronová rezonance (ECR). b) Za jakých podmínek může ECR nastat? c) Kde se ECR využívá? Spočítej magnetickou indukci pro mikrovlny 2,45 GHz a odhadni stupeň ionizace v ECR iontovém zdroji (vodík 0,8 Pa, proudová hustota svazku 1,2 mA/cm²).",
  given: ["f = 2,45 GHz", "m_e = 9,109·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C", "J = 1,2 mA/cm², p_H2 = 0,8 Pa, T = 300 K", "v̄_iontů ≈ 2·10³ m/s"],
  steps: [
    { q: "a) Co je ECR?",
      a: R`<p>Elektron v magnetickém poli obíhá po kružnici (spirále) s <b>cyklotronovou frekvencí</b> $f_c=\frac{eB}{2\pi m_e}$, která nezávisí na jeho rychlosti. Když se frekvence mikrovln rovná $f_c$, je pohyb elektronu <b>synchronizován se změnami elektrického pole</b>: elektron je urychlován v každém bodě dráhy (jako v cyklotronu), poloměr dráhy roste a energie se z mikrovln absorbuje velmi účinně. Při nízkém tlaku je rezonanční absorpce jediný mechanismus, který udrží výboj.</p>` },
    { q: "Magnetická indukce pro ECR při 2,45 GHz", sym: "B", unit: "T", ans: 0.08753, alt: [0.0875],
      hint: "f = eB/(2π m_e) ⇒ B = 2π f m_e / e.",
      tex: R`B=\frac{2\pi f m_e}{e}=\frac{2\pi\cdot2{,}45\cdot10^{9}\cdot9{,}109\cdot10^{-31}}{1{,}602\cdot10^{-19}}=0{,}0875\ \mathrm T`,
      why: "875 G: pole cívky se nastaví tak, aby tato hodnota byla v požadovaném místě komory (zóna ECR)." },
    { q: "b) Za jakých podmínek ECR nastane? Vyber všechny.",
      opts: ["Magnetická indukce odpovídá frekvenci mikrovln (B = 2πf m_e/e)", "Nízký tlak: elektron musí mezi srážkami oběhnout mnohokrát (srážková frekvence ≪ ω)", "Elektrické pole mikrovln má složku kolmou na magnetické pole", "Tlak blízký atmosférickému", "Žhavená katoda"], ans: [0, 1, 2],
      a: R`<p>Při vyšším tlaku srážky rozfázují pohyb elektronů a rezonance zanikne (výboj pak hoří jen průrazem při velkém výkonu). Proud cívkou menší nebo větší, než odpovídá podmínce ECR, posune nebo zruší rezonanční zónu: klesne hustota plazmatu a změní se energie elektronů. Plazma se extrahuje podél klesajícího magnetického pole.</p>` },
    { q: "c) Kde se ECR využívá?",
      a: R`<ul><li>mikrovlnné <b>zdroje plazmatu</b> (2,45 GHz, levné magnetrony z mikrovlnných trub, napětí do ~3,5 kV, kontinuální provoz): plazmatické leptání a odstraňování rezistu, depozice z plynné fáze (PECVD)</li>
<li><b>ECR iontové zdroje</b>: bez elektrod a žhavené katody → nulové znečištění, neomezená životnost, velmi nízký pracovní tlak</li>
<li>ohřev plazmatu pro termojadernou fúzi (původní použití)</li></ul>` },
    { q: "Počet iontů ve svazku na 1 m² za 1 s", sym: "N_iSt", unit: "×10¹⁹ m⁻²s⁻¹", ans: 7.491, alt: [75],
      hint: "N = J/e; 1,2 mA/cm² = 12 A/m².",
      tex: R`N_{iSt}=\frac{J}{e}=\frac{12}{1{,}602\cdot10^{-19}}=7{,}5\cdot10^{19}\ \mathrm{m^{-2}s^{-1}}=7{,}5\cdot10^{15}\ \mathrm{cm^{-2}s^{-1}}`,
      why: "V přednášce je 7,5·10¹⁶ cm⁻²s⁻¹, to je o řád víc: 1,2·10⁻³/1,6·10⁻¹⁹ = 7,5·10¹⁵." },
    { q: "Koncentrace iontů v plazmatu (ze vztahu pro částicový déšť)", sym: "N_i", unit: "×10¹⁷ m⁻³", ans: 1.498, alt: [15],
      hint: "Ionty se odsávají z hranice plazmatu, kam dopadají tepelným pohybem: N_i = 4 N_iSt / v̄.",
      tex: R`N_i=\frac{4N_{iSt}}{\bar v}=\frac{4\cdot7{,}5\cdot10^{19}}{2\cdot10^{3}}=1{,}5\cdot10^{17}\ \mathrm{m^{-3}}`, why: "" },
    { q: "Koncentrace molekul vodíku při 0,8 Pa", sym: "N_V", unit: "×10²⁰ m⁻³", ans: 1.931,
      hint: "N_V = p/(kT).", tex: R`N_V=\frac{0{,}8}{1{,}381\cdot10^{-23}\cdot300}=1{,}93\cdot10^{20}\ \mathrm{m^{-3}}`, why: "V přednášce 2,2·10¹⁴ cm⁻³; správně 1,93·10¹⁴ cm⁻³." },
    { q: "Stupeň ionizace", sym: "N_i/N_V", unit: "%", ans: 0.0776, alt: [0.68, 1],
      hint: "N_i / N_V · 100 %.",
      tex: R`\frac{N_i}{N_V}=\frac{1{,}5\cdot10^{17}}{1{,}93\cdot10^{20}}=7{,}8\cdot10^{-4}\approx0{,}08\ \%`,
      why: "V přednášce vyšlo „asi 1 %“ kvůli chybě o řád v prvním kroku. I 0,08 % je pro plazma při 0,8 Pa hodně; postup výpočtu je na zkoušce důležitější než číslo." }
  ],
  tk: [[R`f_c=\frac{eB}{2\pi m_e}`, "T"], [R`N_i=\frac{4J}{e\bar v_i}`, "d"]]
},
{
  id: "vaf9-6", num: "9.6", kind: "Otázka", src: "Okruh VAF_9, ot. 6; skripta A, kap. 1.6; skripta B, kap. 6.2", page: 27,
  title: "Na čem závisí tepelná vodivost plynu",
  task: "Jak závisí tepelná vodivost plynu a) na druhu plynu, b) na teplotě, c) na tlaku?",
  steps: [
    { q: "Vztah tepelné vodivosti a viskozity:",
      opts: ["λ ≈ 2,5 η ·(3/2)R (+ příspěvek rotačních stupňů volnosti), R = R*/M", "λ = η", "λ = ¼ N_V v̄"], ans: 0,
      a: R`<p>Tepelná vodivost je přenos energie molekulami na vzdálenost $\bar l$, stejný mechanismus jako viskozita (přenos hybnosti). Měrné teplo na kg je $\propto1/M$, proto $\lambda\propto\eta/M$.</p>` },
    { q: "a) Jak závisí na druhu plynu?",
      opts: ["λ ∝ 1/(d²√M): lehké plyny (H₂, He) vedou teplo mnohem lépe", "Těžké plyny vedou teplo lépe", "Nezávisí na druhu plynu"], ans: 0,
      a: R`<p>Z $\eta\propto\sqrt{MT}/d^2$ a $\lambda\propto\eta/M$: $\lambda\propto\frac{1}{d^2}\sqrt{\frac TM}$. Vodík 0,18 W/(m·K), helium 0,15, dusík a vzduch 0,026, argon 0,018. Víceatomové molekuly přidávají rotační stupně volnosti. Proto tepelné vakuoměry ukazují pro H₂ a He úplně jinak než pro vzduch.</p>` },
    { q: "b) Jak závisí na teplotě?",
      opts: ["Roste přibližně s √T", "Klesá s teplotou", "Nezávisí"], ans: 0,
      a: R`<p>Rychlejší molekuly přenesou víc energie; reálně roste o něco rychleji (Sutherlandova korekce, víc stupňů volnosti).</p>` },
    { q: "c) Jak závisí na tlaku?",
      opts: ["Nezávisí, dokud l̄ ≪ rozměr; když l̄ dosáhne rozměru (průměru vlákna, mezery), klesá úměrně tlaku", "Roste lineárně vždy", "Klesá s tlakem vždy"], ans: 0,
      a: R`<p>Při běžném tlaku se počet molekul a délka volné dráhy vykrátí. Když je $\bar l$ srovnatelná s rozměrem, molekuly přenášejí teplo přímo mezi stěnami a vodivost klesá s tlakem. Využití: <b>Piraniho a termočlánkový vakuoměr</b> (~100 až 10⁻¹ Pa), <b>vakuová tepelná izolace</b> (Dewarova nádoba, kryostaty), hledání netěsností plynem s jinou tepelnou vodivostí.</p>` }
  ]
},

/* ---------- Okruh 10 ---------- */
{
  id: "vaf10-1", num: "10.1", kind: "Otázka", src: "Okruh VAF_10, ot. 1; skripta C, kap. 8.3", page: 8,
  title: "Hmotnostní spektrometr: princip, části, rozlišovací schopnost",
  task: "a) Stručně (!) vysvětlete princip hmotnostního spektrometru. b) Jaké jsou části hmotnostního spektrometru? c) Jak je definována rozlišovací schopnost hmotnostního spektrometru?",
  steps: [
    { q: "a) Princip hmotnostního spektrometru:",
      kw: ["ion", "m/q|hmotnost|naboj|pole"],
      hint: "Co se s částicemi udělá a podle čeho se pak třídí?",
      a: R`<p>Částice vzorku se <b>ionizují</b> a ionty se <b>rozdělí podle poměru hmotnosti k náboji m/q</b> využitím jejich setrvačnosti v elektrickém nebo magnetickém poli (dvakrát ionizovaná částice se chová jako s poloviční hmotností). Proud iontů pro každé m/q dává hmotnostní spektrum: kvalitativní i kvantitativní analýza.</p>` },
    { q: "b) Ze kterých částí se skládá každý hmotnostní spektrometr?",
      opts: ["iontový zdroj (ionizační komora), hmotnostní analyzátor, detektor iontů", "vývěva, ventil, Pirani", "katoda, anoda, magnet"], ans: 0,
      a: R`<p>Celý se nachází ve vakuu (ionty musí proletět bez srážek). <b>Analyzátory</b>: sektorový (magnetické pole), kvadrupólový (RF + DC na čtyřech tyčích), průletový (TOF), iontová past, orbitrap, FT-ICR. <b>Detektory</b>: sekundární elektronový násobič (zisk 10⁵–10⁷, počítání pulzů), Faradayova sonda, mikrokanálová destička s obrazovým detektorem.</p>` },
    { q: "c) Rozlišovací schopnost:",
      opts: ["R = m / Δm, kde Δm je šířka píku v polovině výšky (FWHM)", "R = Δm / m", "nejmenší měřitelný tlak", "největší měřitelná hmotnost"], ans: 0,
      a: R`<p>Udává, jak dobře se rozliší ionty s blízkým m/q. Další parametry: rozsah hmotností, přesnost určení m/q, dynamický rozsah koncentrací, rychlost záznamu spektra.</p>` },
    { q: "Pík pro m = 28 má šířku v polovině výšky 0,1. Rozlišovací schopnost?", sym: "R", unit: "", ans: 280,
      hint: "R = m/Δm.", tex: R`R=\frac{28}{0{,}1}=280`, why: "Na rozlišení N₂⁺ (28,006) a CO⁺ (27,995) by bylo potřeba R ≈ 2500." }
  ],
  tk: [[R`R=\frac{m}{\Delta m}\ \mathrm{(FWHM)}`, "T"]]
},
{
  id: "vaf10-2", num: "10.2", kind: "Otázka", src: "Okruh VAF_10, ot. 2; skripta C, kap. 8.3", page: 8,
  title: "Ionizační techniky v hmotnostní spektrometrii",
  task: "a) Vyjmenujte alespoň tři způsoby ionizace pro použití v hmotnostní spektrometrii a krátce je charakterizujte. b) Co jsou tvrdé ionizační techniky? c) Co jsou měkké ionizační techniky?",
  steps: [
    { q: "a) Vyber způsoby ionizace používané v hmotnostní spektrometrii.",
      opts: ["Ionizace elektrony v komoře se žhavenou katodou", "Ionizace laserovým svazkem", "Výboj za atmosférického tlaku", "Ionizace při odprašování (sekundární ionty)", "Ionizace chemickými reakcemi", "Ionizace v Pirani vakuoměru"], ans: [0, 1, 2, 3, 4],
      a: R`<ul><li><b>Elektronová ionizace</b> (žhavená katoda, elektrony desítky eV, typicky 70 eV): nejjednodušší, pro plyny; analyzátory zbytkových plynů.</li>
<li><b>Laserová</b> (desorpce/ionizace laserem, MALDI s matricí): pevné vzorky, velké molekuly, pulzní → vhodná pro TOF.</li>
<li><b>Výboj za atmosférického tlaku</b>, elektrosprej: kapaliny, ionizace bez vakua na vstupu.</li>
<li><b>Odprašování</b> svazkem iontů (SIMS): analýza povrchů a hloubkové profily.</li>
<li><b>Chemická ionizace</b>: reakce s ionty reakčního plynu (přenos protonu).</li></ul>` },
    { q: "b) Tvrdé ionizační techniky:",
      opts: ["Iont dostane přebytek vnitřní energie a molekulový iont se rozpadne na fragmenty", "Iont dostane jen energii potřebnou k ionizaci", "Ionizace jen pevných látek"], ans: 0,
      a: R`<p>Typicky elektronová ionizace 70 eV. Fragmentační spektrum je charakteristické a dobře reprodukovatelné (knihovny spekter), ale molekulový iont může chybět.</p>` },
    { q: "c) Měkké ionizační techniky:",
      opts: ["Částice získá jen energii potřebnou k převedení do ionizovaného stavu, nefragmentuje", "Iont se rozpadne na fragmenty", "Ionizace při nízké teplotě vzorku pod 77 K"], ans: 0,
      a: R`<p>Chemická ionizace, MALDI, elektrosprej: zachová se celý molekulový iont, vhodné pro velké biomolekuly (M ≫ 1000). Fragmentace se pak případně dělá řízeně v kolizní komoře mezi dvěma analyzátory.</p>` }
  ]
},
{
  id: "vaf10-3", num: "10.3", kind: "Výpočet", src: "Okruh VAF_10, ot. 3; skripta C, kap. 8.3, př. 8.2", page: 9,
  img: "img/sektor.png", w: 645, h: 453,
  title: "Sektorový a průletový hmotnostní spektrometr",
  task: "Načrtněte uspořádání a vysvětlete princip činnosti a) sektorového hmotnostního spektrometru, b) průletového hmotnostního spektrometru. Příklad 8.2: průletový spektrometr se vzdáleností detekční elektrody 75 cm od extrakční soustavy naměřil dobu letu 65,669 µs při extrakčním napětí −30 V (jednou ionizovaná částice). O jakou částici šlo?",
  given: ["L = 0,75 m", "t = 65,669 µs", "U = 30 V", "q = e = 1,602·10⁻¹⁹ C", "u = 1,6605·10⁻²⁷ kg"],
  steps: [
    { q: "a) Na jakém principu dělí ionty sektorový spektrometr?",
      a: R`<p>Ionty urychlené napětím $U$ vletí do <b>magnetického pole</b> kolmého na jejich rychlost. Lorentzova síla je stočí na kružnici o poloměru \[r=\frac1B\sqrt{\frac{2mU}{q}}\] Na výstupní štěrbinu (nebo do jedné z Faradayových sond) dopadnou jen ionty s určitým m/q; spektrum se snímá změnou $B$ (nebo $U$). Náčrt: zdroj iontů → štěrbina → sektor magnetického pole → kolektory → zesilovače.</p>` },
    { q: "b) Na jakém principu měří průletový (TOF) spektrometr?",
      opts: ["Ionty urychlené na stejnou energii mají podle hmotnosti různou dobu letu na dráze L", "Ionty krouží v magnetickém poli", "Jen rezonanční ionty projdou mezi čtyřmi tyčemi"], ans: 0,
      a: R`<p>Krátký pulz iontů (řídicí pulz) se urychlí na energii $qU$, rychlost $v=\sqrt{2qU/m}$, a doba letu $t=L/v\propto\sqrt m$. Celé spektrum se získá najednou z jednoho pulzu, rozsah hmotností je prakticky neomezený, signál se sčítá ze 100–1000 pulzů. Vyžaduje velmi krátké pulzy a detekci s rozlišením ns. Rozlišení zvýší <b>reflektron</b> (prodloužení dráhy, kompenzace rozptylu energie).</p>
<p><img src="../data/vaf/img/tof.png" width="867" height="292" alt="Průletový hmotnostní spektrometr" style="max-width:100%;height:auto"></p>` },
    { q: "Rychlost iontu", sym: "v", unit: "m/s", ans: 11421,
      hint: "v = L/t.", tex: R`v=\frac{L}{t}=\frac{0{,}75}{65{,}669\cdot10^{-6}}=1{,}142\cdot10^{4}\ \mathrm{m/s}`, why: "" },
    { q: "Hmotnost iontu", sym: "m", unit: "×10⁻²⁶ kg", ans: 7.369,
      hint: "Energie z urychlení: qU = ½ m v², tedy m = 2qU/v².",
      tex: R`m=\frac{2qU}{v^2}=\frac{2\cdot1{,}602\cdot10^{-19}\cdot30}{(1{,}142\cdot10^{4})^2}=7{,}37\cdot10^{-26}\ \mathrm{kg}`, why: "" },
    { q: "Relativní molekulová hmotnost", sym: "M", unit: "", ans: 44.38, alt: [44],
      hint: "M = m/u.", tex: R`M=\frac{7{,}37\cdot10^{-26}}{1{,}6605\cdot10^{-27}}=44`,
      why: "M = 44: CO₂⁺ (případně N₂O⁺, C₃H₈⁺). V analýze zbytkových plynů je to CO₂." }
  ],
  tk: [[R`t=L\sqrt{\frac{m}{2qU}}`, "T", "TOF"], [R`r=\frac1B\sqrt{\frac{2mU}{q}}`, "T", "sektor"]]
},
{
  id: "vaf10-4", num: "10.4", kind: "Výpočet", src: "Okruh VAF_10, ot. 4; skripta B, kap. 5.1.5; laboratorní úloha 3", page: 10,
  img: "img/konstv.png", w: 787, h: 472,
  title: "Měření čerpací rychlosti metodou konstantního objemu",
  task: "a) Nakreslete uspořádání pro měření čerpací rychlosti vývěvy metodou konstantního objemu. b) Vysvětlete postup měření včetně vzorců pro výpočet. Příklad z laboratoře: nádoba 15 l, tlak klesl z 200 Pa na 20 Pa za 23,85 s.",
  given: ["V = 15 l", "p₁ = 200 Pa, p₂ = 20 Pa", "t₂ − t₁ = 23,85 s", "p∞ ≪ p₂"],
  steps: [
    { q: "a) Co obsahuje uspořádání?",
      opts: ["Nádobu známého objemu V s vakuoměrem, ventil a měřenou vývěvu; stopky", "Dávkovací ventil, byretu s vodou a dva vakuoměry", "Plynoměr a rotametr"], ans: 0,
      a: R`<p>Objem se spočítá z rozměrů nádoby. Desorpce a netěsnosti musí být zanedbatelné (malé proti čerpanému množství), jinak se uplatní mezní tlak.</p>` },
    { q: "b) Jaký vzorec použiješ?",
      opts: ["S_ef = V/(t₂ − t₁) · ln((p₁ − p∞)/(p₂ − p∞))", "S = q/p", "S = V·(p₁ − p₂)", "S = C S₀/(C + S₀)"], ans: 0,
      a: R`<p>Při čerpání objemu $V$: $-V\,dp=S(p-p_\infty)\,dt$, integrací $S(t_2-t_1)=V\ln\frac{p_1-p_\infty}{p_2-p_\infty}$. Pro $p_\infty\ll p_2$: $S=\frac{V}{\Delta t}\ln\frac{p_1}{p_2}$; dekadicky $S=2{,}303\frac{V}{\Delta t}\log\frac{p_1}{p_2}$. Postup: otevřít ventil, zapisovat časy průchodu zvolených tlaků (po dekádách), pro každý interval spočítat S a přiřadit ho střednímu tlaku → závislost S(p).</p>` },
    { q: "Čerpací rychlost z laboratorního měření", sym: "S", unit: "l/s", ans: 1.448,
      hint: "Pokles o řád: ln 10 = 2,303.",
      tex: R`S=\frac{V}{\Delta t}\ln\frac{p_1}{p_2}=\frac{15}{23{,}85}\cdot2{,}303=1{,}45\ \mathrm{l/s}`, why: "" },
    { q: "Totéž v m³/h", sym: "S", unit: "m³/h", ans: 5.213,
      hint: "1 l/s = 3,6 m³/h.", tex: R`S=1{,}448\cdot3{,}6=5{,}2\ \mathrm{m^3/h}`,
      why: "Odpovídá jmenovité čerpací rychlosti malé rotační vývěvy (~5 m³/h). U mezního tlaku S klesá k nule: S ≈ S₀(1 − p_mez/p)." }
  ],
  tk: [[R`S=\frac{V}{t_2-t_1}\ln\frac{p_1-p_\infty}{p_2-p_\infty}`, "T"]]
},
{
  id: "vaf10-5", num: "10.5", kind: "Výpočet", src: "Okruh VAF_10, ot. 5; skripta B, kap. 5.1.5; laboratorní úloha 2", page: 10,
  img: "img/konstp.png", w: 708, h: 862,
  title: "Měření čerpací rychlosti metodou konstantního tlaku",
  task: "a) Nakreslete uspořádání pro měření čerpací rychlosti vývěvy metodou konstantního tlaku. b) Vysvětlete postup měření včetně vzorců pro výpočet. Příklad z laboratoře: byretou se nasálo 2 ml vzduchu (atmosférický tlak 10⁵ Pa) za 7,5 s, ustálený tlak v místě měření je 150 Pa.",
  given: ["p_atm = 10⁵ Pa", "V = 2 ml = 2·10⁻³ l", "t = 7,5 s", "p_c = 150 Pa"],
  steps: [
    { q: "a) Princip metody konstantního tlaku:",
      opts: ["Do aparatury se jehlovým (dávkovacím) ventilem připouští známý proud plynu q a v ustáleném stavu se změří tlak; S = q/p", "Měří se doba poklesu tlaku v uzavřené nádobě", "Měří se otáčky vývěvy"], ans: 0,
      a: R`<p>Uspořádání: měřicí kopule (místo měření) s vakuoměrem na vstupu vývěvy, dávkovací ventil, měření proudu plynu: plynoměr, nebo <b>byreta</b> ponořená do vody (voda vystoupá o nasátý objem vzduchu za atmosférického tlaku), případně hmotnostní průtokoměr.</p>` },
    { q: "Proud plynu z nasátého objemu", sym: "q", unit: "Pa·l/s", ans: 26.67,
      hint: "q = p_atm V / t.", tex: R`q=\frac{p_{atm}V}{t}=\frac{10^{5}\cdot2\cdot10^{-3}}{7{,}5}=26{,}7\ \mathrm{Pa\,l/s}`, why: "" },
    { q: "Efektivní čerpací rychlost v místě měření", sym: "S_ef", unit: "l/s", ans: 0.1778,
      hint: "S = q/p_c.", tex: R`S_{ef}=\frac{q}{p_c}=\frac{26{,}7}{150}=0{,}178\ \mathrm{l/s}`,
      why: "Hodnota je asi o řád menší než čerpací rychlost samotné vývěvy: mezi místem měření a vývěvou je potrubí a ventil s omezenou vodivostí (1/S_ef = 1/S + 1/C)." },
    { q: "b) Jak se měří celá závislost S(p)?",
      a: R`<p>Ventilem se postupně nastaví několik proudů plynu, po ustálení se pro každý odečte tlak a změří $q=p_{atm}V/t$ (objem volit tak, aby čas byl dost dlouhý na přesný odečet). $S_{ef}=q/p_c$ se vynese do grafu proti tlaku. Metoda měří vždy <b>efektivní</b> čerpací rychlost v místě vakuoměru; jmenovitou jen tehdy, je-li vakuoměr přímo na vstupu vývěvy (měřicí kopule podle normy).</p>` }
  ],
  tk: [[R`q=\frac{p_{atm}V}{t},\ S=\frac{q}{p}`, "T"]]
},
{
  id: "vaf10-6", num: "10.6", kind: "Výpočet", src: "Okruh VAF_10, ot. 6; skripta A, kap. 2.2; laboratorní úloha 1", page: 35,
  img: "img/konstp.png", w: 708, h: 862,
  title: "Měření vodivosti trubice a výpočet C_H a C_M pro L = 600 mm, d = 4 mm",
  task: "a) Nakreslete uspořádání pro měření vakuové vodivosti potrubí. b) Vysvětlete princip měření. c) Vypočtěte vodivost vakuové trubice v oblasti viskózního proudění a v oblasti molekulárního proudění pro rozměry trubice L = 600 mm, d = 4 mm. d) Vypočtené hodnoty vyneste do grafu.",
  given: ["L = 0,6 m", "d = 4 mm", "vzduch: η = 1,8·10⁻⁵ Pa·s, M = 29, T = 293 K"],
  steps: [
    { q: "a), b) Jak se vodivost trubice měří?",
      a: R`<p>Trubice je zapojena mezi dávkovací ventil a vývěvu, na <b>obou koncích vakuoměr</b> (P₁, P₂). Ventilem se připouští proud plynu $q$ změřený byretou ($q=p_{atm}V/t$), po ustálení se odečtou oba tlaky. Z definice vodivosti \[C=\frac{q}{p_1-p_2},\qquad p_m=\frac{p_1+p_2}{2}\] Opakuje se pro řadu tlaků, vodivost se vynese proti střednímu tlaku.</p>` },
    { q: "c) Molekulární vodivost trubice", sym: "C_M", unit: "l/s", ans: 0.01292, alt: [0.01291],
      hint: "C_M = (d³/6L)·√(2πR*T/M), nebo prakticky 12,1 d³/L [l/s; cm].",
      tex: R`C_M=\frac{d^3}{6L}\sqrt{\frac{2\pi R^*T}{M}}=\frac{(4\cdot10^{-3})^3}{6\cdot0{,}6}\sqrt{\frac{2\pi\cdot8314\cdot293}{29}}=1{,}29\cdot10^{-5}\ \mathrm{m^3/s}=0{,}0129\ \mathrm{l/s}`,
      why: "Nezávisí na tlaku. Kontrola: 12,1·0,4³/60 = 0,0129 l/s." },
    { q: "c) Viskózní vodivost na 1 Pa středního tlaku", sym: "C_H/p_m", unit: "×10⁻⁴ l/(s·Pa)", ans: 5.818,
      hint: "C_H = π d⁴ p_m/(128 η L); spočítej pro p_m = 1 Pa.",
      tex: R`\frac{C_H}{p_m}=\frac{\pi\cdot(4\cdot10^{-3})^4}{128\cdot1{,}8\cdot10^{-5}\cdot0{,}6}=5{,}82\cdot10^{-7}\ \mathrm{m^3/(s\,Pa)}=5{,}82\cdot10^{-4}\ \mathrm{l/(s\,Pa)}`,
      why: "Viskózní vodivost roste lineárně se středním tlakem." },
    { q: "c) Viskózní vodivost při p_m = 100 Pa", sym: "C_H", unit: "l/s", ans: 0.05818,
      hint: "Vynásob 100.", tex: R`C_H=5{,}82\cdot10^{-4}\cdot100=0{,}058\ \mathrm{l/s}`, why: "" },
    { q: "d) Při jakém středním tlaku jsou C_H a C_M stejné?", sym: "p_m", unit: "Pa", ans: 22.2,
      hint: "C_H(p) = C_M: p = C_M / (C_H/p_m).",
      tex: R`p_m=\frac{0{,}0129}{5{,}82\cdot10^{-4}}=22\ \mathrm{Pa}`,
      why: "Nad ~22 Pa převládá viskózní proudění, pod ním molekulární." },
    { q: "d) Vynes vypočtené hodnoty do grafu.",
      a: R`<p>Log–log graf, vodorovně střední tlak $p_m$ (1–1000 Pa), svisle vodivost. $C_M$ je vodorovná přímka (nezávisí na tlaku), $C_H\propto p_m$ šikmá přímka se sklonem 1, jejich součet $C=C_H+C_M$ je přibližná vodivost v celém rozsahu. Zelené body jsou naměřené v laboratoři: v molekulární oblasti sedí na $C_M$, ve viskózní jsou 2–3× pod teorií ($C_Hpropto d^4$, odpor spojů).</p>
<p><img src="../data/vaf/img/vodivost-graf.svg" width="900" height="560" alt="Vodivost trubice v závislosti na středním tlaku" style="max-width:100%;height:auto"></p>` }
  ],
  tk: [[R`C=\frac{q}{p_1-p_2}`, "T"], [R`C_H=\frac{\pi d^4}{128\eta L}p_m,\ C_M=\frac{d^3}{6L}\sqrt{\frac{2\pi R^*T}{M}}`, "T"]]
}

]);
})();

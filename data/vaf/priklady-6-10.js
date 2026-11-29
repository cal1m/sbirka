/* Kapitoly 6–10: povrchové procesy, tlak par, teorie vývěv, rotační, difúzní a sorpční vývěvy.
   Podklady: Vacuum Technology A a B (Boušek 2025), Vakuová technika (Boušek 2005), staré zkoušky MVAF-A, MPA-VAF_B, MVAF-D. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- 6. Povrchové procesy, tlak nasycených par ---------- */
{
  id: "vaf6-1", num: "6.1", kind: "Otázka", src: "Skripta A, kap. 3; otázky 2014, ot. 6", page: 40,
  title: "Adsorpce, desorpce, adsorpční izotermy",
  task: "a) Povrchové procesy: adsorpce a desorpce, tvorba monomolekulárních a multimolekulárních vrstev. b) Základní adsorpční izotermy.",
  steps: [
    { q: "Proč se na povrchu pevných látek zachytávají molekuly plynu?",
      a: R`<p>Na povrchu mají atomy <b>nenasycené vazby</b> a vážou částice z okolí. Přitažlivé síly působí jen na velmi krátkou vzdálenost a obvykle se nasytí po vytvoření <b>monomolekulární vrstvy</b>. Adsorbovaná molekula nezůstává navždy: s určitou pravděpodobností se uvolní (<b>desorpce</b>) a její místo obsadí jiná. Doba pobytu molekuly na povrchu roste exponenciálně s klesající teplotou.</p>
<p>Obsazení povrchu: $N_{Atef}=N_{At}\beta_A$ (β_A koeficient ulpění), stupeň pokrytí $\Theta=N_{A1}/N_{An}$.</p>` },
    { q: "Seřaď druhy vazby podle energie: fyzikální adsorpce (van der Waals), povrchové vrstvy, chemická vazba. Kolik je zhruba fyzikální adsorpce?",
      opts: ["jednotky kJ/mol; povrchové vrstvy ~500 kJ/mol; chemisorpce ~900 kJ/mol", "~900 kJ/mol; chemisorpce jednotky kJ/mol", "všechny přibližně 100 kJ/mol"], ans: 0,
      a: R`<p>Fyzikální adsorpce (van der Waals) — jednotky kJ/mol, slabá. Středně silné vazby (povrchové vrstvy) ~500 kJ/mol. Chemisorpce ~900 kJ/mol. Kombinovaný typ: dipólové molekuly (H₂O, CO₂, NH₃). <b>Voda</b> je nejdůležitější: pro její odstranění z povrchu je potřeba ohřev aspoň na 300 °C.</p>` },
    { q: "Langmuirova izoterma: co vyjadřuje vztah M_1/M_max = pβ/(1 + pβ)?",
      a: R`<p>Podíl obsazení povrchu (monovrstvy) v závislosti na tlaku při stálé teplotě. $\beta=\frac{t_{st\check r}}{M_{max}\sqrt{2\pi RT}}$ [Pa⁻¹], $t_{stř}$ je střední doba pobytu molekuly na povrchu.</p>
<ul><li><b>Langmuirova</b> limita ($T\to0$, $\beta\to\infty$): povrch je nasycený i při velmi malém tlaku, $M_1=M_{max}$.</li>
<li><b>Henryho</b> izoterma ($T\to\infty$, $\beta\to0$): $M_1=M_{max}p\beta$, pokrytí malé a roste lineárně s tlakem.</li></ul>` },
    { q: "Co popisuje izoterma BET?",
      kw: ["vic|multi|vice|kondenz"],
      hint: "Co se stane, když se tlak přiblíží tlaku nasycených par?",
      a: R`<p>Izoterma BET (Brunauer, Emmett, Teller) popisuje <b>multimolekulární adsorpci</b> při tlaku srovnatelném s tlakem nasycených par: plyn na povrchu kondenzuje, vzniká víc vrstev. Vyjadřuje poměr celkového zachyceného množství k množství v monovrstvě v závislosti na $p/p_s$. Při malém tlaku splývá s Langmuirovou, u $p_s$ nejeví nasycení a množství roste. Konstanta C = „kondenzovatelnost“ plynu.</p>` },
    { q: "Při jakém tlaku v běžné aparatuře převládají povrchové procesy?",
      opts: ["pod asi 10⁻¹ Pa (volná dráha větší než rozměr komory)", "nad 10 kPa", "jen v ultravakuu pod 10⁻⁸ Pa"], ans: 0,
      a: R`<p>Povrchové procesy převládají, když $\bar l$ je větší než rozměry komory, pro běžná zařízení asi pod 10⁻¹ Pa. Pak je proud plynu z povrchů (desorpce) hlavní zátěží vývěv.</p>` }
  ]
},
{
  id: "vaf6-2", num: "6.2", kind: "Otázka", src: "Zkouška MPA-VAF_B, ot. 2; MVAF-D, ot. 8; skripta A, kap. 1.1.2 a 3.2", page: 43,
  title: "Ultravakuum: definice a jak ho dosáhnout",
  task: "a) Jak závisí povrchové a objemové procesy na tlaku plynu a jak je v této souvislosti definováno ultravakuum? b) Jaká opatření musíme udělat, abychom dosáhli pracovních podmínek odpovídajících ultravakuu?",
  steps: [
    { q: "Pod jakým tlakem začíná ultravakuum (podle rozsahů tlaku)?",
      opts: ["pod 10⁻⁶ Pa (10⁻⁸ Torr)", "pod 10⁻³ Pa", "pod 10⁻¹ Pa", "pod 10⁻¹² Pa"], ans: 0,
      a: R`<p>Hrubé vakuum 10⁵–10⁻¹ Pa, střední 10⁻¹–10⁻³ Pa, vysoké 10⁻³–10⁻⁶ Pa, <b>ultravakuum pod 10⁻⁶ Pa</b>. Použití: elektronové mikroskopy, analytické hmotnostní spektrometry, urychlovače, simulátory kosmu, studium čistých povrchů.</p>` },
    { q: "Jak je ultravakuum definováno z hlediska povrchových procesů?",
      a: R`<p>Při vysokém tlaku ($\bar l\ll a$) převládají <b>objemové</b> procesy (srážky molekul mezi sebou), při nízkém ($\bar l\gg a$) <b>povrchové</b>. Ultravakuum je oblast tlaků, kde povrchové procesy už nemají zásadní vliv na děje v aparatuře: povrch zůstane čistý po celou dobu experimentu (monovrstva se vytvoří až za dlouho, $t\approx3{,}2\cdot10^{-4}/p$). Proto je potřeba: atomárně čisté povrchy, čistý povrch během experimentu, elektronové a iontové diagnostiky bez srážek s plynem.</p>` },
    { q: "Vyber všechna opatření nutná pro dosažení ultravakua.",
      opts: ["Odplynění: dlouhodobé čerpání při ohřevu aparatury na 300–350 °C", "Kovová těsnění (Cu, CF příruby) místo pryže", "Čisté vývěvy bez olejových par (iontová, turbomolekulární, kryo, sublimační)", "Zavzdušňovat aparaturu vlhkým vzduchem", "Materiály s malou desorpcí a propustností (nerez, sklo, keramika)"], ans: [0, 1, 2, 4],
      a: R`<p>Desorpce z „technicky čistých“ povrchů je tak velká, že by vyžadovala nedosažitelné čerpací rychlosti. Jediné řešení: <b>odplynit</b> aparaturu čerpáním při dlouhodobém ohřevu na 300–350 °C. Po vychladnutí klesne desorpce o několik řádů. Po zavzdušnění se celý proces musí opakovat; zavzdušňuje se <b>suchým</b> dusíkem nebo vzduchem. Dále kovová těsnění, materiály s malou desorpcí, permeací a tenzí par, čisté vývěvy (často kombinace iontové a sublimační), ionizační vakuoměr typu Bayard-Alpert.</p>` }
  ]
},
{
  id: "vaf6-3", num: "6.3", kind: "Výpočet", src: "Skripta A, kap. 1.1.2, př. 1.1", page: 6,
  title: "Doba vytvoření monomolekulární vrstvy",
  task: "a) Za jak dlouho se vytvoří monovrstva při tlaku 10⁻⁴ Pa? b) Jaký tlak je potřeba, aby se monovrstva vytvořila až za 1 hodinu? Odhadni podle t = 3,2·10⁻⁴/p a podle Langmuira (1 L = 10⁻⁶ Torr·s).",
  given: ["t[s] = 3,2·10⁻⁴ / p[Pa]", "1 L = 10⁻⁶ Torr·s", "t = 3600 s"],
  steps: [
    { q: "a) Doba vytvoření monovrstvy při 10⁻⁴ Pa", sym: "t", unit: "s", ans: 3.2,
      hint: "t = 3,2·10⁻⁴ / p.", tex: R`t=\frac{3{,}2\cdot10^{-4}}{10^{-4}}=3{,}2\ \mathrm s`, why: "Ve vysokém vakuu je povrch pokrytý za pár sekund." },
    { q: "b) Tlak pro monovrstvu za 1 h (empirický vztah)", sym: "p", unit: "×10⁻⁸ Pa", ans: 8.89,
      hint: "p = 3,2·10⁻⁴ / 3600.", tex: R`p=\frac{3{,}2\cdot10^{-4}}{3600}=8{,}9\cdot10^{-8}\ \mathrm{Pa}`,
      why: "Pro hodinový experiment potřebuješ p < 10⁻⁷ Pa, ve skutečnosti ještě méně." },
    { q: "b) Totéž podle Langmuira v Pa", sym: "p_L", unit: "×10⁻⁸ Pa", ans: 3.7,
      hint: "p = 10⁻⁶ Torr·s / 3600 s, pak převeď na Pa (×133,3).",
      tex: R`p=\frac{10^{-6}}{3600}=2{,}8\cdot10^{-10}\ \mathrm{Torr}=3{,}7\cdot10^{-8}\ \mathrm{Pa}`,
      why: "Oba odhady dávají řádově 10⁻⁸–10⁻⁷ Pa. (Skripta mají 2,2·10⁻⁸ Pa, správný převod je 3,7·10⁻⁸ Pa.)" }
  ],
  tk: [[R`t\approx\frac{3{,}2\cdot10^{-4}}{p}\ \mathrm{[s;\,Pa]}`, "T"], [R`1\ \mathrm L=10^{-6}\ \mathrm{Torr\,s}`, "T"]]
},
{
  id: "vaf6-4", num: "6.4", kind: "Výpočet", src: "Skripta A, kap. 4; Vakuová technika, př. 6.1", page: 45,
  title: "Tlak nasycených par: Augustova rovnice a voda ve vzduchu",
  task: "a) Odvoď z Clausius-Clapeyronovy rovnice Augustovu rovnici. b) Tlak nasycených par vody je při 20 °C 17,8 Torr a při 38 °C 50 Torr. Kolik vodní páry obsahuje 1 m³ vzduchu při těchto parciálních tlacích a kolik při relativní vlhkosti 50 %?",
  given: ["p_s(20 °C) = 17,8 Torr", "p_s(38 °C) = 50 Torr", "M_H2O = 18", "V = 1 m³"],
  steps: [
    { q: "a) Odvoď Augustovu rovnici",
      hint: "dp/dT = Q_odp / (T(V_2 − V_1)); zanedbej V_1 a dosaď V = R T/p.",
      tex: R`\frac{dp}{dT}=\frac{Q_{odp}}{TV}=\frac{Q_{odp}\,p}{RT^2}\;\Rightarrow\;\int\frac{dp}{p}=\frac{Q_{odp}}{R}\int\frac{dT}{T^2}\;\Rightarrow\;\ln p=A-\frac{B}{T},\ \ B=\frac{Q_{odp}}{R}`,
      why: "Tlak nasycených par roste s teplotou exponenciálně, p = exp(A − B/T). Výparné teplo je řádově 10⁷ J/kmol a musí se znát přesně, malá chyba dá velkou chybu tlaku." },
    { q: "Hmotnost vodní páry v 1 m³ při 20 °C (nasycená)", sym: "m_20", unit: "g", ans: 17.52, alt: [17.12],
      hint: "p = 17,8·133,3 Pa; m = pVM/(R*T), T = 293 K.",
      tex: R`m=\frac{2373\cdot1\cdot18}{8{,}314\cdot10^{3}\cdot293}=1{,}75\cdot10^{-2}\ \mathrm{kg}=17{,}5\ \mathrm g`,
      why: "Ve skriptech vyšlo 11,3 g kvůli chybnému převodu 17,8 Torr = 1570 Pa (správně 2373 Pa)." },
    { q: "Hmotnost vodní páry v 1 m³ při 38 °C (nasycená)", sym: "m_38", unit: "g", ans: 46.38, alt: [48.1],
      hint: "p = 50·133,3 = 6665 Pa, T = 311 K.",
      tex: R`m=\frac{6665\cdot18}{8{,}314\cdot10^{3}\cdot311}=4{,}64\cdot10^{-2}\ \mathrm{kg}=46{,}4\ \mathrm g`,
      why: "S T = 300 K jako ve skriptech vyjde 48,1 g." },
    { q: "Kolik vody je v 1 m³ při 38 °C a relativní vlhkosti 50 %?", sym: "m_38_50", unit: "g", ans: 23.19, alt: [24.05],
      hint: "Při 50 % je parciální tlak vodní páry polovina tlaku nasycených par.",
      tex: R`m=0{,}5\cdot46{,}4=23{,}2\ \mathrm g`,
      why: "Proto se aparatury zavzdušňují suchým dusíkem nebo vzduchem: na studeném povrchu (vodou chlazená katoda magnetronu) voda zkondenzuje." }
  ],
  tk: [[R`\ln p=A-\frac{B}{T}`, "T", "Augustova rovnice"], [R`m=\gamma_1pV=\frac{pVM}{R^*T}`, "T"]]
},

/* ---------- 7. Teorie činnosti vývěv ---------- */
{
  id: "vaf7-1", num: "7.1", kind: "Otázka", src: "Skripta B, kap. 5.1; otázky 2014, ot. 7", page: 4,
  title: "Procesy při čerpání, transportní a sorpční vývěvy, rovnice kontinuity",
  task: "a) Teorie činnosti vývěv, procesy při čerpání. b) Rovnice kontinuity v procesu čerpání. c) Charakterizuj transportní a sorpční vývěvy.",
  steps: [
    { q: "Proč pro dosažení nízkého tlaku potřebujeme aspoň dvě vývěvy?",
      a: R`<p>Mechanismus čerpání musí odpovídat střední volné dráze. Při vysokém tlaku (nad ~100 Pa) se plyn chová jako spojité prostředí a čerpá se <b>jako celek</b> (rotační, membránová, scroll vývěva). Pod ~1 Pa se čerpají <b>jednotlivé částice</b> (difúzní, turbomolekulární, sorpční vývěvy). Jedna vývěva neumí obojí, proto vysokovakuová vývěva + předvývěva. Ideální vývěvou by byl otvor do dokonalého vakua: částice by odcházely tepelným pohybem bez zpětného proudění. Mezní tlak skutečné vývěvy je dán zpětným proudem plynu a tenzí par pracovního média.</p>` },
    { q: "Rovnice kontinuity při sériovém řazení vývěv:",
      opts: ["q_1 = q_2 = … : p_1 S_1 = p_2 S_2", "S_1 = S_2 = …", "p_1 = p_2 = …", "q_1 + q_2 = 0"], ans: 0,
      a: R`<p>Všemi vývěvami a potrubím prochází <b>stejný objemový proud</b>: $q=\frac{p_1V_1}{t_1}=\frac{p_2V_2}{t_2}=p_1S_1=p_2S_2$. Vysokovakuová vývěva pracující při velmi malém tlaku proto musí mít obrovskou čerpací rychlost, s rostoucím tlakem v dalších stupních nároky klesají.</p>` },
    { q: "Čím se liší transportní a sorpční vývěvy?",
      opts: ["Transportní plyn přesouvají a vyfukují (sací a výfukové hrdlo); sorpční ho vážou v sobě (jen sací hrdlo)", "Transportní pracují jen v ultravakuu", "Sorpční potřebují předvývěvu po celou dobu provozu, transportní ne"], ans: 0,
      a: R`<p><b>Transportní</b> (rotační olejová, Rootsova, turbomolekulární, difúzní, ejektorová): přesunou plyn do pracovního prostoru a vyfouknou do atmosféry nebo do další vývěvy. Zvládnou velké proudy plynu, mohou obsahovat pracovní médium, jehož páry znečišťují čerpaný prostor.</p>
<p><b>Sorpční</b> (sublimační, iontové, kryosorpční/zeolitové, kryogenní): plyn vážou chemicky (Ti), adsorpcí v porézních látkách při nízké teplotě nebo kondenzací na velmi studeném povrchu. Velmi čisté vakuum, nízký mezní tlak, ale neumí trvale čerpat velký proud a nasytí se; vhodné pro vědecké a diagnostické přístroje.</p>` },
    { q: "Jak se měří čerpací rychlost vývěvy?",
      a: R`<ul><li><b>Metoda konstantního tlaku</b>: do měřicí kopule připouštíme známý proud plynu $q$ (změřený průtokoměrem) a v ustáleném stavu změříme tlak: $S=q/p$.</li>
<li><b>Metoda konstantního objemu</b>: měříme dobu, za kterou vývěva vyčerpá známý objem z $p_1$ na $p_2$: $S=\frac{V}{t}\ln\frac{p_1}{p_2}$.</li></ul>` }
  ]
},
{
  id: "vaf7-2", num: "7.2", kind: "Výpočet", src: "Skripta B, kap. 5.1.2 (rovnice kontinuity)",
  title: "Rovnice kontinuity: jak velkou předvývěvu potřebuji",
  task: "Difúzní vývěva o čerpací rychlosti 1000 l/s pracuje při tlaku 10⁻² Pa. Její výstup musí předvývěva udržet na tlaku 5 Pa. Jakou čerpací rychlost musí předvývěva mít?",
  given: ["S_1 = 1000 l/s", "p_1 = 10⁻² Pa", "p_2 = 5 Pa"],
  steps: [
    { q: "Proud plynu procházející vývěvami", sym: "q", unit: "Pa·l/s", ans: 10,
      hint: "q = p_1 S_1.", tex: R`q=p_1S_1=10^{-2}\cdot1000=10\ \mathrm{Pa\,l/s}`, why: "" },
    { q: "Čerpací rychlost předvývěvy", sym: "S_2", unit: "l/s", ans: 2,
      hint: "Stejný proud: S_2 = q/p_2.", tex: R`S_2=\frac{q}{p_2}=\frac{10}{5}=2\ \mathrm{l/s}=7{,}2\ \mathrm{m^3/h}`,
      why: "Předvývěva může mít 500× menší čerpací rychlost, protože pracuje při 500× vyšším tlaku." }
  ],
  tk: [[R`p_1S_1=p_2S_2`, "T"]]
},

/* ---------- 8. Rotační vývěvy ---------- */
{
  id: "vaf8-1", num: "8.1", kind: "Otázka", src: "Zkouška MPA-VAF_B, ot. 5; skripta B, kap. 5.2.2", page: 12,
  img: "img/roots.png", w: 1100, h: 435,
  title: "Rootsova vývěva",
  task: "a) Nakresli uspořádání Rootsovy vývěvy a stručně (!) vysvětli její činnost. b) K čemu se používá a proč? c) Nakresli závislost čerpací rychlosti na tlaku a vysvětli ji.",
  steps: [
    { q: "a) Jak Rootsova vývěva funguje?",
      a: R`<p>Dva rotory tvaru osmičky se otáčejí proti sobě, synchronizované převodovkou <b>mimo</b> čerpaný prostor. Mezi rotory navzájem a mezi rotory a statorem je jen velmi malá mezera (desetiny mm), nedotýkají se: žádné tření, <b>žádné mazivo</b>. Plyn se uzavře mezi rotor a stator a přenese od sání k výtlaku. Vysoké otáčky = velká čerpací rychlost.</p>` },
    { q: "Proč Rootsova vývěva nepotřebuje olej v čerpacím prostoru?",
      opts: ["Rotory se nedotýkají ani sebe, ani statoru", "Je mazaná grafitem", "Pracuje jen v ultravakuu, kde se tření neuplatní"], ans: 0,
      a: R`<p>Bez kontaktu není tření, takže není co mazat a těsnit olejem. Převodovka s olejem je oddělená, vakuum je proto velmi <b>čisté</b>. Daň: velmi náročná přesnost výroby.</p>` },
    { q: "b) Kde má Rootsova vývěva maximum čerpací rychlosti a proč tam?",
      opts: ["kolem 1–10 Pa: volná dráha je srovnatelná se šířkou mezer a zpětný tok mezerami klesne", "u atmosférického tlaku", "pod 10⁻⁴ Pa", "čerpací rychlost na tlaku nezávisí"], ans: 0,
      a: R`<p>Pracuje od atmosféry do asi 10⁻¹ Pa. Kolem 10 Pa čerpací rychlost prudce roste: <b>střední volná dráha je srovnatelná s rozměry mezer</b> a molekuly mezerami nepronikají zpět. Při vysokém tlaku teče plyn mezerami zpět (viskózně), čerpací rychlost klesá. Pod ~10⁻¹ Pa klesá kompresní poměr a vývěva přestane čerpat.</p>` },
    { q: "b) K čemu se Rootsova vývěva používá?",
      a: R`<p>Když potřebujeme <b>velkou čerpací rychlost v oblasti kolem 1 Pa</b> (mezi rotační a difúzní/turbomolekulární vývěvou), např. technologické aparatury, plazmatické procesy, vakuové pece, sušení. Vždy s předvývěvou (rotační olejovou). Není vhodná pro trvalé čerpání velkého proudu vzduchu z atmosféry: přehřála by se.</p>` }
  ]
},
{
  id: "vaf8-2", num: "8.2", kind: "Otázka", src: "Skripta B, kap. 5.2.1", page: 11,
  img: "img/rov.png", w: 1100, h: 319,
  title: "Rotační olejová vývěva a gasbalast",
  task: "a) Vysvětli činnost rotační olejové vývěvy. b) Jakou funkci má olej? c) Jakou funkci má tzv. gasbalast? d) Proč se staví dvoustupňové vývěvy?",
  steps: [
    { q: "a) Jak čerpá rotační olejová vývěva?",
      a: R`<p>Excentricky uložený rotor s drážkami, ve kterých jsou lopatky vytlačované pružinou ke stěně statoru. Rotor se dotýká statoru mezi sacím a výfukovým otvorem. Plyn vnikne do prostoru mezi lopatkou a sáním, druhá lopatka ho stlačí; když tlak překročí tlak ve výfuku, otevře se výtlačný ventil. Opakuje se to dvakrát za otáčku. Pracuje od atmosféry do ~1 Pa (dvoustupňová ~10⁻¹ Pa), čerpací rychlost klesá pod ~1–10 Pa.</p>` },
    { q: "b) Jaké funkce má olej? (vyber všechny)",
      opts: ["mazací", "těsnící (mezery rotor–stator a lopatky)", "chladicí (odvod tepla)", "pohlcuje čerpaný plyn natrvalo"], ans: [0, 1, 2],
      a: R`<p>Olej maže, těsní a chladí. Celý stator je ponořený v olejové náplni.</p>` },
    { q: "c) K čemu slouží gasbalast?",
      kw: ["kondenz|par"],
      hint: "Co se stane s parami, když je ve vývěvě stlačíš?",
      a: R`<p>Při čerpání snadno <b>kondenzujících par</b> (voda, rozpouštědla) pára po stlačení zkondenzuje, tlak dál neroste a výtlačný ventil se neotevře. Kondenzát se rozpustí v oleji a odpařuje zpět do čerpaného prostoru. Gasbalast je ventil ve statoru na straně výfuku, kterým se připustí trochu vzduchu (dusíku): po stlačení se ventil spolehlivě otevře a kondenzát odejde s připuštěným plynem. Zvyšuje mezní tlak, proto se po odčerpání par zavírá.</p>` },
    { q: "d) Proč dvoustupňová vývěva?",
      a: R`<p>Pro nižší mezní tlak. První stupeň má velký objem a velkou čerpací rychlost, druhému stačí menší čerpací rychlost (rovnice kontinuity), ale musí mít velký kompresní poměr, aby vytlačil plyn do atmosféry. Nevýhoda olejových vývěv je znečištění čerpaného prostoru olejovými parami, proto „suché“ vývěvy: membránové, scroll, pístové.</p>` }
  ]
},
{
  id: "vaf8-3", num: "8.3", kind: "Otázka", src: "Skripta B, kap. 5.2.3, př. 7.7", page: 13,
  img: "img/turbo.png", w: 1100, h: 579,
  title: "Turbomolekulární vývěva",
  task: "Vysvětli princip turbomolekulární vývěvy, její použití a pracovní rozsah. Jaké otáčky musí mít rotor o průměru 10 cm, aby obvodová rychlost byla rovna střední rychlosti molekul dusíku?",
  steps: [
    { q: "Na jakém principu turbomolekulární vývěva čerpá?",
      a: R`<p>Pracuje v molekulárním režimu, čerpá jednotlivé molekuly. Molekula tepelným pohybem vlétne mezi lopatky rotoru a dostane impuls ve směru otáčení. Lopatky statoru mají opačný sklon, odražená molekula vletí do dalšího kola rotoru atd. Na vstupu jsou lopatky skoro rovnoběžné s osou (velká čerpací rychlost), v posledních stupních (~1 Pa) skoro kolmé (velký kompresní poměr). Obvodová rychlost lopatek musí být srovnatelná s tepelnou rychlostí molekul: 30 000–90 000 ot/min. Předchůdci: Gaedeho (1913), Holweckova, Siegbahnova molekulární vývěva; turbomolekulární J. Becker 1959, Pfeiffer.</p>` },
    { q: "Pracovní rozsah a použití:",
      opts: ["10⁻¹ až 10⁻⁸ Pa, čisté vakuum, trvale velký proud plynu, s rotační předvývěvou", "od atmosféry do 1 Pa bez předvývěvy", "jen pod 10⁻¹⁰ Pa"], ans: 0,
      a: R`<p>Čerpá od ~10⁻¹ Pa do 10⁻⁷–10⁻⁸ Pa (pro vzduch), pro vodík je mezní tlak asi o řád vyšší (lehké molekuly mají vysokou rychlost a malý kompresní poměr). Čisté vakuum, zvládne trvale velký proud plynu, použití hlavně v technologických aparaturách (naprašování). Ložiska: olej na předvakuové straně, keramická, nebo <b>magnetický závěs</b> bez maziva. Rotor se kvůli rezonancím lopatek při rozběhu nechává raději běžet trvale.</p>` },
    { q: "Otáčky rotoru za sekundu (v̄_N2 = 476 m/s, D = 10 cm)", sym: "n", unit: "s⁻¹", ans: 1516,
      hint: "Obvod rotoru πD = 0,314 m; n = v̄/(πD).", tex: R`n=\frac{\bar v}{\pi D}=\frac{476}{0{,}314}=1516\ \mathrm{s^{-1}}`, why: "" },
    { q: "Otáčky za minutu", sym: "n_min", unit: "ot/min", ans: 90960, alt: [90955],
      hint: "× 60.", tex: R`n_{min}=1516\cdot60\approx91\,000\ \mathrm{ot/min}`, why: "Proto běží malé turbomolekulární vývěvy na 90 000 ot/min." }
  ]
},

/* ---------- 9. Ejektorové a difúzní vývěvy ---------- */
{
  id: "vaf9-1", num: "9.1", kind: "Otázka", src: "Zkouška MVAF-D, ot. 4; skripta B, kap. 5.3.2", page: 17,
  img: "img/dov.png", w: 1100, h: 468,
  title: "Difúzní olejová vývěva",
  task: "a) Načrtni difúzní olejovou vývěvu a stručně (!) vysvětli její činnost. b) Pro jaké účely se používá a proč? c) Jaký je rozsah pracovního tlaku? Přidej mezní tlak DOV a jak ho snížit.",
  steps: [
    { q: "a) Jak difúzní olejová vývěva čerpá?",
      a: R`<p>Ve varníku se elektricky ohřívá olej s velmi nízkou tenzí par. Pára stoupá parovodem a z trysek proudí nadzvukovou rychlostí šikmo dolů proti <b>chlazené stěně</b>, kde kondenzuje a stéká zpět do varníku.</p>
<ol><li>Molekuly čerpaného plynu tepelným pohybem <b>difundují</b> do proudu par u trysky.</li>
<li>Srážkami s molekulami oleje jsou strhávány ve směru proudu par a nemohou se vrátit. Hromadí se za tryskou a pokračují do dalšího stupně.</li></ol>
<p>Plyn se postupně stlačí (3–5 stupňů) a z prostoru nad varníkem ho odčerpá <b>rotační předvývěva</b>. Proti atmosféře DOV čerpat nemůže.</p>` },
    { q: "c) Pracovní rozsah tlaku DOV:",
      opts: ["asi 1 Pa až 10⁻⁶ Pa (s lapačem LN₂ až 10⁻⁸ Pa), předvakuum do ~10 Pa", "od atmosféry do 10⁻² Pa", "10⁻⁸ až 10⁻¹² Pa"], ans: 0,
      a: R`<p>Čerpací rychlost je zhruba konstantní od ~10⁻¹ do ~10⁻⁴ Pa, pod ~10⁻⁵ Pa klesá (zpětné proudění, tenze par oleje), nad ~1 Pa klesá rychle (proud par se zahltí, molekuly plynu se srážejí mezi sebou). Rtuťová DOV snese asi o řád vyšší tlak (~10 Pa).</p>` },
    { q: "Proč má DOV pro vodík a helium větší čerpací rychlost, ale horší kompresní poměr?",
      a: R`<p>Lehké molekuly mají vysokou tepelnou rychlost: vodivost vstupního otvoru a difúzní koeficient jsou pro ně několikrát větší → <b>větší čerpací rychlost</b> (viz graf, čárkovaně H₂). Zároveň se jim předává hybnost málo účinně a snadno pronikají zpět proti proudu par → <b>menší kompresní poměr</b> a horší mezní tlak.</p>` },
    { q: "Čím je dán mezní tlak DOV a jak ho snížit? (vyber všechna správná opatření)",
      opts: ["Lapač par chlazený vodou nebo kapalným dusíkem", "Frakční vývěva (varník jako labyrint)", "Oleje s velmi nízkou tenzí par (silikonové)", "Zvýšit tlak předvakua", "Vícestupňová konstrukce pro velký kompresní poměr"], ans: [0, 1, 2, 4],
      a: R`<p>Mezní tlak je dán <b>zpětným prouděním</b> čerpaného plynu proti proudu par (kompresní poměr) a <b>tenzí par pracovního média</b>, které pronikají do čerpaného prostoru.</p>
<ul><li><b>Lapač par</b>: lamely uspořádané tak, že je opticky neprůhledný, chlazené vodou nebo LN₂. Páry oleje kondenzují, molekuly plynu se odrazí a projdou dál. Zmenšuje vodivost vstupu, a tedy čerpací rychlost.</li>
<li><b>Frakční DOV</b>: olej teče labyrintem varníku k středu. Na okraji (nejnižší teplota) se odpaří složky s vysokou tenzí, ty pohánějí poslední stupeň. Ve středu (nejvyšší teplota) se odpaří složky s nejnižší tenzí a pohánějí první stupeň u čerpaného prostoru.</li>
<li>Kvalitní oleje (silikonové, syntetické), olej netoleruje kyslík (oxiduje, vznikají složky s vysokou tenzí).</li></ul>` },
    { q: "b) K čemu se DOV používá a proč?",
      a: R`<p>Nejjednodušší a nejlevnější vývěva pro vysoké vakuum, spolehlivá, bez pohyblivých částí, velké čerpací rychlosti (stovky až tisíce l/s). Vakuové pece, metalurgie, napařovací aparatury, starší naprašovací aparatury. Nevýhoda: znečištění olejovými parami (lapače), citlivost na zavzdušnění za provozu; dnes ji v technologii nahrazuje turbomolekulární vývěva.</p>` }
  ]
},
{
  id: "vaf9-2", num: "9.2", kind: "Otázka", src: "Skripta B, kap. 5.3.1–5.3.2; otázky 2014, ot. 9", page: 16,
  title: "Ejektorová vývěva a rtuťová difúzní vývěva",
  task: "c) Princip ejektorové vývěvy. d) Rtuťová difúzní vývěva: v čem se liší od olejové?",
  steps: [
    { q: "Jak funguje ejektorová (parní trysková) vývěva?",
      a: R`<p>Pára (obvykle vodní) expanduje rozšiřující se tryskou, tlaková energie se mění na kinetickou a tlak v proudu klesne. Proud letí nadzvukovou rychlostí prostorem, kam se přivádí čerpaný plyn; molekuly plynu jsou srážkami strhávány. V difuzoru (nejdřív se zužuje, pak rozšiřuje) pára zpomalí, tlak vzroste a stlačený plyn odchází. Velké čerpací rychlosti, vícestupňově mezní tlak ~10 Pa, hlavně v chemickém průmyslu. Pro vysoké vakuum stejný princip s parami oleje nebo rtuti (difúzní vývěva).</p>` },
    { q: "Čím je rtuťová difúzní vývěva lepší než olejová?",
      opts: ["Snese asi o řád vyšší tlak (~10 Pa) a velký proud vzduchu, rtuť neoxiduje", "Má nižší tenzi par pracovního média", "Nepotřebuje předvývěvu", "Nepotřebuje lapač par"], ans: 0,
      a: R`<p>Rtuťová DOV čerpá spolehlivě do ~10 Pa (olejová ~1 Pa), snese trvalé čerpání vzduchu s kyslíkem bez degradace média a zavzdušnění za provozu. Nevýhody: <b>vysoká tenze par rtuti</b> → nutný lapač chlazený kapalným dusíkem, větší příkon varníku a toxicita rtuti.</p>` }
  ]
},

/* ---------- 10. Sorpční vývěvy ---------- */
{
  id: "vaf10-1", num: "10.1", kind: "Otázka", src: "Zkouška MVAF-A, ot. 4; skripta B, kap. 5.5", page: 25,
  img: "img/iontova.png", w: 1100, h: 831,
  title: "Iontová (výbojová) vývěva: diodová a triodová",
  task: "a) Načrtni (iontovou) triodovou vývěvu a stručně (!) vysvětli její činnost. b) Pro jaké účely se používá a proč? c) Jaký je pracovní rozsah tlaků?",
  steps: [
    { q: "Jak čerpá diodová iontová vývěva?",
      a: R`<p>Mezi dvěma titanovými katodami je anoda z mnoha válcových buněk, napětí 3,5–7 kV, magnetické pole 0,1–0,4 T rovnoběžné s osou buněk. Ve zkříženém E a B poli elektrony krouží po spirálách (Lorentzova síla), jejich dráha se mnohonásobně prodlouží a účinně ionizují plyn i při nízkém tlaku (Penningův výboj). Ionty dopadají na katodu a <b>odprašují titan</b>, který se usazuje na anodě a okolních plochách. Čerstvá vrstva Ti chemicky váže aktivní plyny (jako sublimační vývěva), ionizované plyny jsou reaktivnější, ionty se i zarážejí do katody. Proud výboje je úměrný tlaku: dá se tím tlak přibližně měřit.</p>` },
    { q: "Co je argonová nestabilita?",
      kw: ["argon|vzacn"],
      hint: "Které plyny jsou v titanové vrstvě vázány jen slabě?",
      a: R`<p>Vzácné plyny (hlavně <b>argon</b>) jsou ve vrstvě vázány jen mechanicky a slabě. Když se uvolní, tlak vzroste, zvětší se proud výboje i rychlost odprašování a uvolněný argon se zase pohltí. Tlak periodicky kolísá.</p>` },
    { q: "Čím triodová vývěva argonovou nestabilitu potlačí?",
      opts: ["Katoda má otvory souosé s buňkami anody; ionty Ar dopadnou na plášť (třetí elektroda na potenciálu anody) s téměř nulovou energií", "Má silnější magnet", "Pracuje s vyšším napětím 20 kV", "Katoda je ze zlata"], ans: 0,
      a: R`<p>Katoda triodové vývěvy je mřížka (lamely) s otvory souosými s buňkami anody. Ionty argonu proletí otvory a dopadnou na <b>plášť vývěvy</b>, který je na stejném potenciálu jako anoda: jsou zpomalené, po dopadu se neutralizují a vrstvu znovu neodprašují. Navázaný argon je pak překryt titanem s chemicky vázanými plyny a nemůže se uvolnit. Čerpací schopnost pro vzácné plyny je asi <b>20× větší</b> než u diody. Plášť = třetí elektroda → trioda.</p>` },
    { q: "c) Pracovní rozsah tlaků iontové vývěvy:",
      opts: ["asi 10⁻³ (předčerpat aspoň na 5·10⁻⁴ Pa) až 10⁻⁸ Pa, optimum ~10⁻⁵ Pa", "od atmosféry do 1 Pa", "1 Pa až 10⁻² Pa"], ans: 0,
      a: R`<p>Optimum kolem 10⁻⁵ Pa, při 10⁻⁸ Pa klesne čerpací rychlost zhruba na polovinu. Nad ~10⁻⁴ Pa intenzivní odprašování zkracuje životnost, proto se musí předčerpat (sorpční nebo turbomolekulární vývěvou). Životnost až 50 000 h, bez údržby. Při odplyňování se sundává magnetický obvod.</p>` },
    { q: "b) K čemu se iontové vývěvy používají a proč?",
      a: R`<p>Ultravakuové a vysokovakuové aparatury, kde je potřeba <b>velmi čisté vakuum</b>: elektronové mikroskopy, urychlovače, analytické přístroje, studium povrchů. Proč: žádné pracovní médium ani olej, žádné pohyblivé díly (bez vibrací), libovolná poloha, montáž přímo k pracovnímu prostoru (bez ztráty vodivostí potrubí), velmi nízký mezní tlak, dlouhá životnost, odplynitelné ohřevem. Nevýhoda: neumí trvale čerpat velký proud plynu, vzácné plyny čerpá hůř (proto trioda), těžký magnet.</p>` }
  ]
},
{
  id: "vaf10-2", num: "10.2", kind: "Otázka", src: "Skripta B, kap. 5.4.2", page: 22,
  img: "img/tsp.png", w: 456, h: 540,
  title: "Titanová sublimační vývěva",
  task: "Nakresli uspořádání titanové sublimační vývěvy a vysvětli princip její činnosti. V jakém rozsahu tlaků pracuje?",
  steps: [
    { q: "Na jakém principu sublimační vývěva čerpá?",
      a: R`<p>Ze žhaveného vlákna (wolfram s navinutým Ti a Mo drátem, nebo slitina Ti–Mo, ~1850 °C) titan <b>sublimuje</b> a kondenzuje na vnitřní stěně vývěvy. Čistý titan je chemicky velmi aktivní a váže O₂, N₂, H₂, CO, H₂O; sloučeniny mají tenzi par pod 10⁻⁸ Pa. Vrstva se musí stále obnovovat (sublimace periodicky nebo trvale). Mo smáčí titan a brání odkapávání. Na obrázku K₁ a K₂ jsou dvě vlákna, jedno je záložní. Chlazením stěny (LN₂) se čerpání zesílí: kryosublimační vývěva.</p>` },
    { q: "Které plyny sublimační vývěva téměř nečerpá?",
      opts: ["vzácné plyny (Ar, He, Ne)", "kyslík a dusík", "vodík", "vodní páru"], ans: 0,
      a: R`<p>Vzácné plyny nereagují; zachytí se jen mechanicky překrytím dalšími vrstvami Ti. Proto se kombinuje s iontovou vývěvou.</p>` },
    { q: "Proč smí pracovat jen pod asi 10⁻¹ Pa (resp. optimálně 10⁻⁴–10⁻⁷ Pa)?",
      a: R`<p>Střední volná dráha musí být větší než vzdálenost vlákno–stěna, aby se titan nesrážel s molekulami plynu (ve vzduchu při 10⁻¹ Pa je ~6,6 cm). Nad 10⁻³ Pa je plynu tolik, že by se vlákno rychle vyčerpalo. Optimum 10⁻⁴–10⁻⁷ Pa, mezní tlak až 10⁻⁸ Pa. Teoretická čerpací rychlost pro vzduch ~11 l/s na cm² povrchu → obrovské čerpací rychlosti, ale malý proud plynu.</p>` }
  ]
},
{
  id: "vaf10-3", num: "10.3", kind: "Otázka", src: "Skripta B, kap. 5.4.1 a 5.6", page: 21,
  title: "Kryosorpční (zeolitové) a kryogenní vývěvy",
  task: "Vysvětli princip čerpání zeolity a kryogenními vývěvami. Jaký je jejich mezní tlak a co znamená, že špatně čerpají vodík a helium? Odhadni čerpací rychlost kryopanelu.",
  steps: [
    { q: "Jak čerpá zeolitová (kryosorpční) vývěva?",
      a: R`<p>Zeolity jsou hydratované hlinitokřemičitany s kanálky o průměru srovnatelném s molekulami („molekulová síta“). Po vyhřátí nad 250 °C se odstraní voda a zůstane vnitřní povrch až <b>1000 m²/g</b>. Při 300 K pohltí málo, po ochlazení kapalným dusíkem (77 K) hodně. Čerpá od atmosféry do ~10⁻¹ Pa, obvykle 2–3 vývěvy postupně (první předčerpá na pár kPa). Vodík téměř nečerpá, vzácné plyny hůř, vadí jí vodní pára. Regenerace: několik hodin ohřevu 250–300 °C; nutný pojistný ventil, při ohřátí se uvolní obrovské množství plynu.</p>` },
    { q: "Které plyny zkondenzují na panelu chlazeném kapalným dusíkem (77 K)?",
      opts: ["jen voda, CO₂ a páry těkavých látek", "všechny atmosférické plyny", "dusík a kyslík", "helium a vodík"], ans: 0,
      a: R`<p>Pro N₂, O₂, Ar je potřeba panel pod ~30 K (spíš 20 K), H₂, Ne a He nezkondenzují ani při 20 K.</p>` },
    { q: "Jak kryogenní vývěvy čerpají a jak řeší helium a vodík?",
      a: R`<p>Mechanismy: <b>kryokondenzace</b> (plyn ztuhne na panelu pod ~20 K), <b>kryoadsorpce</b> (na porézním adsorbentu: aktivní uhlí, zeolit; i plyny kondenzující níž), <b>kryotrapping</b> (těžko kondenzovatelný plyn se uzavře do vrstvy snadno kondenzovatelného plynu, který se záměrně připouští). Panel se stíní stínítkem a chevronem při 77 K proti tepelnému záření z 300 K pláště. Chlazení: lázeň LHe/LN₂, průtočné, nebo refrigerátor (Gifford-McMahon, Stirling, Brayton).</p>
<p>Helium a vodík: zvláštní adsorbenty, překrytí vrstvou jiných plynů, a hlavně <b>předčerpat</b> jinou vývěvou nebo propláchnout čistým dusíkem, aby byl jejich parciální tlak malý předem. Mezní tlak pod 10⁻¹⁰ Pa (nejnižší ze všech vývěv), závisí na teplotě panelu a druhu plynu.</p>` },
    { q: "Čerpací rychlost 1 cm² kryopanelu pro dusík (S = ¼ v̄ A, v̄ = 476 m/s)", sym: "S", unit: "l/s", ans: 11.9,
      hint: "Každá molekula, která dopadne, ulpí: S = ¼ v̄ A s A = 10⁻⁴ m².",
      tex: R`S=\tfrac14\bar vA=\tfrac14\cdot476\cdot10^{-4}=1{,}19\cdot10^{-2}\ \mathrm{m^3/s}=11{,}9\ \mathrm{l/s}`,
      why: "Skripta: řádově 10 l/s na cm². U lázňové kryovývěvy skutečně ~3 l/s·cm² pro N₂ a ~9 l/s·cm² pro H₂ (stínění, ne každý dopad ulpí)." }
  ]
}

]);
})();

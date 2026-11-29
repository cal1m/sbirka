/* Otázky ke cvičením 2–5 (obecná bakteriologická diagnostika).
   Podklady: Pracovní protokoly pro 2.–5. cvičení, Praktika z veterinární bakteriologie a mykologie (praktikum 2–6). */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- Cvičení 2: kultivační průkaz ---------- */
{
  id: "mi2-1", num: "2.1", kind: "Kultivační půdy", src: "Praktika, praktikum 3", page: 25,
  title: "Zařazení půdy podle konzistence, složení a účelu",
  task: "U každé půdy rozhodni, do které skupiny patří a co v ní dělá kterou složku.",
  steps: [
    { q: "Do které skupiny patří Rappaport-Vassiliadisův bujón?",
      opts: ["Základní půda", "Obohacená půda", "Selektivní pomnožovací (tekutá) půda", "Selektivně diagnostická pevná půda"], ans: 2,
      hint: "Je tekutý a používá se před vyočkováním na pevné půdy.",
      a: R`<p>Tekuté selektivní médium, které pomnoží salmonely na úkor ostatní střevní mikroflóry. Teprve z něj se dělá křížový roztěr na XLD a BGA.</p>`,
      why: "Tekuté půdy dobře pomnožují, ale nehodí se k získání čisté kultury." },
    { q: "Čím je MacConkeyův agar selektivní a čím diagnostický?",
      opts: ["Žlučové soli potlačí G+ bakterie, neutrální červeň indikuje štěpení laktózy",
             "Krev potlačí G+ bakterie, hemolýza indikuje virulenci",
             "Briliantová zeleň potlačí koliformy, fenolová červeň indikuje H₂S",
             "Vyšší koncentrace NaCl potlačí G−, manitol indikuje stafylokoky"], ans: 0,
      a: R`<p>MCA je výběrově-diagnostické médium: živný základ (MPA) + <b>směs žlučových solí</b> (potlačí grampozitivní bakterie) + <b>laktóza</b> + indikátor <b>neutrální červeň</b>. Laktóza-pozitivní kolonie zrůžoví až zčervenají, laktóza-negativní zůstanou bezbarvé.</p>` },
    { q: "Čím se čokoládový agar liší od krevního a komu slouží?",
      kw: ["zahr|85|teplem|ohrat", "nad|faktorv"],
      hint: "Napiš, co se s krevním agarem udělá a která látka se tím uvolní.",
      a: R`<p>Krevní agar se zahřeje (ve vodní lázni alespoň na 85 °C), erytrocyty se rozpadnou a uvolní se <b>NAD = faktor V</b>; hemin (faktor X) v půdě už byl. Slouží bakteriím, které si NAD nevyrobí: <i>Haemophilus</i>, <i>Actinobacillus pleuropneumoniae</i> biotyp 1, <i>Avibacterium paragallinarum</i>, <i>Taylorella</i>, <i>Francisella</i>.</p>` },
    { q: "Které médium neobsahuje živné složky a jen udrží vzorek živý do laboratoře?",
      opts: ["Transportní médium (např. dle Amiese)", "Masopeptonový bujón", "XLD agar", "BHI bujón"], ans: 0,
      a: R`<p>Polotuhé médium bez živin, blízké pufru, obohacené např. aktivním uhlím nebo thioglykolátem. Zabrání přerůstání doprovodnou mikroflórou, takže zůstanou zachované kvantitativní poměry ve vzorku.</p>` },
    { q: "Vyber všechny půdy, které patří mezi selektivně diagnostické (potlačí a zároveň odliší barvou).",
      opts: ["XLD agar", "Masopeptonový agar", "Agar s briliantovou zelení (BGA)", "CIN agar", "Peptonová voda"], ans: [0, 2, 3],
      a: R`<p>XLD a BGA pro salmonely, CIN (cefsulodin–irgasan–novobiocin) pro <i>Yersinia enterocolitica</i>. MPA je základní půda, peptonová voda tekutá základní (pomnožovací) půda.</p>` }
  ],
  tk: [[R`\text{MCA: L+} \rightarrow \text{růžová},\ \text{L−} \rightarrow \text{bezbarvá}`, "T", "první věc, kterou u enterobakterií poznáš okem"]]
},
{
  id: "mi2-2", num: "2.2", kind: "Očkování", src: "Praktika, praktikum 3", page: 22,
  title: "Izolační očkování a pojmy kultivace",
  task: "Pojmy, které se ptají u každého kultivačního vyšetření.",
  steps: [
    { q: "Jak se jmenuje očkování, při kterém ředíš inokulum na povrchu agaru, aby vyrostly jednotlivé kolonie?",
      kw: ["izolac"],
      a: R`<p><b>Izolační očkování.</b> Vypálenou a vychladlou kličkou nanes inokulum hustou vlnitou čarou na asi 1/5 povrchu půdy a pak novou kličkou přetahuj na další výseče. Konec očkovací čáry se nesmí dotknout začátku. Jednotlivé kolonie obvykle vyrostou až ve třetím nebo čtvrtém stupni.</p>` },
    { q: "Co je kolonie?",
      opts: ["Potomstvo jediné bakteriální buňky (klon)", "Směs všech bakterií ve vzorku",
             "Nárůst v tekuté půdě", "Shluk buněk vzniklý slitím dvou kultur"], ans: 0,
      why: "Proto je přenesení izolované kolonie na novou půdu cestou k čisté kultuře." },
    { q: "Vysvětli vlastními slovy pojmy přímá kultivace, kultivace po pomnožení, selektivní pomnožení a selektivní izolace.",
      a: R`<ul>
<li><b>Přímá kultivace</b> — vzorek se očkuje hned na pevnou půdu. Hodí se, když je původců ve vzorku dost (hnis, čistě odebraná moč).</li>
<li><b>Kultivace po pomnožení</b> — vzorek se nejdřív nechá namnožit v neselektivním tekutém médiu (resuscitace poškozených buněk), pak se vyočkuje.</li>
<li><b>Selektivní pomnožení</b> — tekuté médium s inhibiční složkou namnoží hledaný druh a potlačí ostatní (RVS bujón, MKTTn bujón pro salmonely).</li>
<li><b>Selektivní izolace</b> — pevná půda s inhibiční složkou, na které vyrostou jen hledané bakterie, a podle diagnostické přísady se poznají barvou (XLD, BGA, CIN).</li>
</ul>` },
    { q: "Kdy má kvantitativní kultivace smysl?",
      opts: ["U přirozeně sterilních vzorků a u laváží, kde počet rozhoduje o významu nálezu",
             "U rektálních výtěrů, protože ve střevě je bakterií hodně",
             "Vždy, kvantitativní vyšetření je přesnější", "Jen u potravin"], ans: 0,
      a: R`<p>Přirozeně sterilní tkáně a tělní tekutiny se odebírají asepticky, homogenizují a ředí desítkově; k ředění se přistupuje, když se čeká více než 1000 buněk v ml. U respiračních infekcí se takto vyšetřuje BAL, TTE nebo tracheální aspirát (desetinásobné ředění).</p>` }
  ]
},
{
  id: "mi2-3", num: "2.3", kind: "Atmosféra", src: "Praktika, praktikum 3", page: 20,
  title: "Kultivační atmosféra: anaeroby, mikroaerofilové, kapnofilové",
  task: "Ke každému původci urči, v jaké plynné atmosféře ho budeš inkubovat a v čem.",
  steps: [
    { q: "Clostridium perfringens",
      opts: ["Běžná aerobní atmosféra", "Anaerobní atmosféra v anaerostatu nebo anaerobním boxu",
             "Mikroaerofilní atmosféra, asi 6 % O₂ a 10 % CO₂", "Kapnofilní atmosféra, 5 % CO₂"], ans: 1,
      a: R`<p>Striktní anaerob. Pevné půdy čerstvě připravené nebo regenerované, inkubace v anaerostatu; v tekutých a polotuhých půdách se redox potenciál snižuje thioglykolátem, cysteinem nebo povařením a rychlým zchlazením a hladina se převrství parafinovým olejem.</p>` },
    { q: "Campylobacter jejuni",
      opts: ["Anaerobní atmosféra", "Mikroaerofilní atmosféra (asi 6 % O₂, 10 % CO₂)",
             "Aerobní atmosféra", "Vakuum"], ans: 1,
      a: R`<p>Mikroaerofil: snížený kyslík a vyšší CO₂, nejčastěji ze speciálních vyvíječů. Enteritidní kampylobaktery jsou navíc termotolerantní, inkubují se při 42 °C, 48 hodin.</p>` },
    { q: "Capnocytophaga canimorsus",
      opts: ["Kapnofil: obohacený krevní agar a 5 % CO₂, 5 dní i déle", "Anaerostat",
             "Aerobně na MacConkeyově agaru", "28–30 °C v tekutém médiu"], ans: 0,
      a: R`<p>Kapnofilní bakterie ústní flóry psů a koček (infekce po pokousání). Roste pomalu, vřetenité až vláknité tyčinky, kataláza + i oxidáza +.</p>` },
    { q: "Jak se pozná vztah bakterie ke kyslíku při vpichu do anaerobního agaru s resazurinem?",
      opts: ["Striktní aerob roste jen v povrchové (červeně zbarvené) vrstvě, striktní anaerob jen dole, fakultativní anaerob v celém sloupci a mikroaerofil na rozhraní",
             "Všechny bakterie rostou v celém sloupci, liší se jen barvou",
             "Anaerob roste u povrchu, protože resazurin váže kyslík",
             "Vztah ke kyslíku se z vpichu poznat nedá"], ans: 0,
      a: R`<p>Médium obsahuje thioglykolát sodný (redukční složka) a resazurin (indikátor kyslíku). Druhá možnost je O-F test, který zároveň ukáže typ utilizace glukózy.</p>` }
  ]
},
{
  id: "mi2-4", num: "2.4", kind: "Morfologie kolonií", src: "Praktika, praktikum 3", page: 23,
  title: "Hodnocení morfologie kolonií, hemolýza, růstové fáze",
  task: "Znaky, které se hodnotí u každé narostlé kultury, a čím jsou typické vybrané druhy.",
  steps: [
    { q: "Vyber všechny znaky, které patří do hodnocení morfologie kolonií.",
      opts: ["Velikost", "Tvar a okraje", "Profil", "Minimální inhibiční koncentrace", "Změny okolí (hemolýza, barva média)", "Zápach"],
      ans: [0, 1, 2, 4, 5],
      a: R`<p>Deset znaků z návodů: velikost, tvar, okraje, profil, povrch, transparence, barva (pigment), změny okolí (hemolýza, změna indikátoru), konzistence, zápach. MIC je výsledek testu citlivosti, s morfologií nemá nic společného.</p>` },
    { q: "Plazivý růst v koncentrických vlnách, hnědnutí média a odporný fekální zápach na krevním agaru",
      opts: ["Proteus mirabilis", "Klebsiella pneumoniae", "Pseudomonas aeruginosa", "Streptococcus agalactiae"], ans: 0,
      a: R`<p><i>Proteus</i> se na agaru prodlužuje ve dlouhá vlákna, tvoří svazky a koordinovaně se posouvá (quorum sensing). Přerůstá ostatní bakterie a znemožňuje jejich izolaci; na MCA se neplazí a dělá ploché bezbarvé kolonie, plazení lze omezit přídavkem alkoholu do média.</p>` },
    { q: "Mohutný mukózní (hlenovitý) nárůst bez hemolýzy, na MCA jen slabě růžový",
      opts: ["Klebsiella pneumoniae", "Escherichia coli", "Proteus vulgaris", "Micrococcus sp."], ans: 0,
      why: "Klebsiela je nepohyblivá, opouzdřená; odlišit je ji nutno zejména od rodu Enterobacter." },
    { q: "Co znamená úplná (beta) hemolýza?",
      opts: ["Zcela projasněná zóna kolem kolonie", "Zelenání média", "Částečné zakalené projasnění", "Dvojitá zóna"], ans: 0,
      a: R`<p>Hodnotí se částečná (alfa), úplná (beta), dvojitá a viridace (zelenání). Na MPKA je hemolýza jedním z nejdůležitějších znaků — například <i>Mannheimia haemolytica</i> dělá úplnou hemolýzu, <i>Pasteurella multocida</i> žádnou.</p>` },
    { q: "Kolonie v M fázi jsou hlenovité, polokulovitě vypouklé a bakterie v nich jsou opouzdřené. Co z toho plyne pro virulenci?",
      opts: ["Kmeny v M fázi jsou zpravidla nejvirulentnější", "Virulence je ve všech fázích stejná",
             "Nejvirulentnější je R fáze", "Fáze říká jen o stáří kultury"], ans: 0,
      a: R`<p>M (mucous) → S (smooth) → R (rough): s přechodem klesá virulence i antigenní výbava. Pasážování na pevných půdách fázi degraduje, pasáž na vnímavém zvířeti virulenci zvyšuje. Proto se do autovakcín používají čerstvé terénní izoláty.</p>` }
  ]
},

/* ---------- Cvičení 3: mikroskopie a Gram ---------- */
{
  id: "mi3-1", num: "3.1", kind: "Mikroskopie", src: "Praktika, praktikum 2", page: 12,
  title: "Světelný mikroskop a nativní preparát",
  task: "Co potřebuješ k pozorování bakterií a co z nativního preparátu vyčteš.",
  steps: [
    { q: "Jaké zvětšení a jaký objektiv potřebuješ na bakterie a co k tomu ještě?",
      opts: ["1000×, imerzní objektiv 100×, imerzní olej", "100×, objektiv 10×, filtr",
             "400×, objektiv 40×, krycí sklíčko", "1000×, objektiv 100×, bez dalších pomůcek"], ans: 0,
      why: "Velikosti bakterií se pohybují v mikrometrech (zhruba 0,3–10 µm)." },
    { q: "V jakých jednotkách se pohybuje velikost bakteriálních buněk?",
      kw: ["um|mikromet"],
      hint: "Napiš jednotku, ne číslo.",
      a: R`<p><b>Mikrometry (µm).</b> Mykoplazmata 0,3–0,8 µm, leptospira je 0,1 µm tenká a 6–12 µm dlouhá, kokotyčinka asi 0,5–1 µm.</p>` },
    { q: "K čemu se používá nativní preparát?",
      opts: ["K hodnocení pohyblivosti (a u spirochét k jejich průkazu)", "K barvení dle Grama",
             "K průkazu spór", "K určení biochemické aktivity"], ans: 0,
      a: R`<p>Příprava: stlačená nebo visutá kapka, pozorování v zástinu (temné pole) nebo ve fázovém kontrastu. Na temném poli jsou buňky zářící útvary na tmavém pozadí — jediná cesta k leptospirám, které se Gramem nebarví.</p>` },
    { q: "Čeho se musí nezkušený pozorovatel vyvarovat při hodnocení pohyblivosti?",
      opts: ["Záměny aktivního pohybu s Brownovým molekulárním pohybem", "Použití fázového kontrastu",
             "Příliš malého zvětšení", "Záměny koků a tyčinek"], ans: 0,
      why: "Brownův pohyb je chvění na místě, aktivní pohyb je přesun buňky." }
  ]
},
{
  id: "mi3-2", num: "3.2", kind: "Barvení dle Grama", src: "Praktika, praktikum 2", page: 13,
  img: "img/gram.svg", w: 1000, h: 560,
  title: "Barvení dle Grama: postup a proč se stěny barví jinak",
  task: "Zopakuj postup barvení dle Grama a stavbu buněčné stěny, ze které výsledek vyplývá.",
  steps: [
    { q: "Čím se preparát barví jako první?",
      opts: ["Krystalovou violetí, 3 minuty", "Lugolovým roztokem", "Zředěným karbolfuchsinem", "95% etanolem"], ans: 0,
      a: R`<p>Původní postup: krystalová violeť 3 min → Lugolův roztok (moření) 2 min → odbarvení 95% etanolem → dobarvení zředěným karbolfuchsinem nebo safraninem 20–30 s.</p>` },
    { q: "Jak se jmenuje krok, při kterém se po krystalové violeti nalije Lugolův roztok, a k čemu je?",
      kw: ["moren|mordov"],
      hint: "Jedno slovo; jde o vytvoření nerozpustného komplexu barviva.",
      a: R`<p><b>Moření.</b> Lugolův roztok (jodid draselný) vytvoří s krystalovou violetí nerozpustný komplex. Grampozitivní stěna ho zadrží, z gramnegativní se vymyje organickým rozpouštědlem.</p>` },
    { q: "Proč zůstanou grampozitivní bakterie modrofialové?",
      opts: ["Mají silnou vrstvu peptidoglykanu (asi 20 nm), která komplex barviva zadrží",
             "Mají vnější membránu, která brání odbarvení",
             "Obsahují lipopolysacharid, který barvivo váže",
             "Nemají buněčnou stěnu, takže se barvivo nemá kde vymýt"], ans: 0,
      a: R`<p>G+ stěna: silný peptidoglykan (asi 20 nm) s kyselinou teichoovou a lipoteichoovou. G− stěna: tenký peptidoglykan (asi 10 nm) a nad ním vnější membrána s LPS. Proto se G− odbarví a musí se dobarvit druhým barvivem.</p>` },
    { q: "Čím se dobarvují gramnegativní bakterie a jakou barvu získají?",
      opts: ["Zředěným karbolfuchsinem nebo safraninem, červeně až růžově", "Metylenovou modří, modře",
             "Lugolovým roztokem, hnědě", "Malachitovou zelení, zeleně"], ans: 0 },
    { q: "Co znamená, že je kmen gramlabilní?",
      opts: ["Výsledek reakce závisí na fyziologickém stavu a stáří buněk", "Barví se vždy obojím způsobem naráz",
             "Nelze ho barvit vůbec", "Barví se jen po modifikovaném Ziehl-Neelsenovi"], ans: 0,
      a: R`<p>Příklad je <i>Acinetobacter</i>: zadrží krystalovou violeť a dá se zaměnit za grampozitivní koky. Za vymezených podmínek ale reaguje jednoznačně.</p>` }
  ]
},
{
  id: "mi3-3", num: "3.3", kind: "Diagnostické barvení", src: "Praktika, praktikum 8", page: 60,
  title: "Které barvení na co: když Gram nestačí",
  task: "Ke každé situaci vyber barvicí metodu.",
  steps: [
    { q: "Průkaz mykobakterií",
      opts: ["Barvení dle Ziehl-Neelsena", "Barvení dle Giemsy", "Impregnace stříbrem", "Temné pole"], ans: 0 },
    { q: "Brucely a Coxiella burnetii v otiskových preparátech",
      opts: ["Modifikované barvení dle Ziehl-Neelsena (slabá acidorezistence)", "Krystalová violeť",
             "Louhový preparát", "Barvení dle Grama"], ans: 0,
      a: R`<p>Modifikovaný ZN (zředěný karbolfuchsin, slabá octová kyselina) se používá i na nokardie a chlamydie. Na rickettsie, koxiely a chlamydie dále Giménez a Macchiavello.</p>` },
    { q: "Moruly v krvinkách (Anaplasma, Ehrlichia) a borélie v krevním nátěru",
      opts: ["Polychromatické barvení dle Giemsy (Romanovského)", "Ziehl-Neelsen", "Gram", "Metylenová modř"], ans: 0 },
    { q: "Leptospiry v sedimentu čerstvé moči",
      opts: ["Nativní preparát na temném poli", "Barvení dle Grama", "Ziehl-Neelsen", "Louhový preparát"], ans: 0,
      why: "Leptospiry se běžnými barvicími postupy nebarví; v tkáňových řezech se zobrazí impregnací stříbrem nebo imunofluorescencí." },
    { q: "Vyber všechny bakterie, u kterých se hodnotí bipolární tinkce (krystalová violeť, metylenová modř).",
      opts: ["Pasteurella", "Yersinia", "Mycobacterium", "Taylorella", "Riemerella"], ans: [0, 1, 3, 4],
      a: R`<p>Pomůcka <b>P-Y-T-R</b>: <i>Pasteurella</i>, <i>Yersinia</i>, <i>Taylorella</i>, <i>Riemerella</i>. Drobné kokotyčinky, u kterých se barvivo hromadí v pólech, takže vypadají jako dva koky vedle sebe.</p>` }
  ]
},
{
  id: "mi3-4", num: "3.4", kind: "Tvar a uspořádání", src: "Praktika, praktikum 2", page: 11,
  title: "Tvar a uspořádání buněk v preparátu",
  task: "Co v preparátu vidíš a komu to patří.",
  steps: [
    { q: "Grampozitivní koky v hrozníčcích a balíčcích",
      opts: ["Staphylococcus sp.", "Streptococcus sp.", "Escherichia coli", "Campylobacter jejuni"], ans: 0 },
    { q: "Grampozitivní koky v řetízcích",
      opts: ["Streptococcus sp.", "Staphylococcus sp.", "Micrococcus sp.", "Bacillus cereus"], ans: 0 },
    { q: "Štíhlé zakřivené tyčinky, po dvou spojené na pólech jako „křídla letícího racka“",
      opts: ["Campylobacter", "Fusobacterium", "Klebsiella", "Enterococcus"], ans: 0,
      why: "Jméno Campylobacter znamená řecky zakřivená tyčinka." },
    { q: "Pleomorfní směs teček a čárek, v mikroskopu jako „morseovka“",
      opts: ["Actinobacillus", "Proteus", "Leptospira", "Bacillus"], ans: 0 },
    { q: "Jak se jmenuje uspořádání tyčinek, které se řadí paralelně vedle sebe?",
      kw: ["palisad"],
      a: R`<p><b>Palisádové uspořádání.</b> Dále se rozlišují dvojice, řetězce, tvary písmen V a Y, u koků hrozníčky a balíčky.</p>` }
  ]
},

/* ---------- Cvičení 4: identifikace ---------- */
{
  id: "mi4-1", num: "4.1", kind: "O-F test", src: "Praktika, praktikum 4", page: 28,
  img: "img/of-test.svg", w: 1000, h: 520,
  title: "O-F test: utilizace glukózy a vztah ke kyslíku",
  task: "Čtyři zkumavkové dvojice: A nezaočkováno, B Escherichia coli, C Bordetella bronchiseptica, D Pseudomonas aeruginosa. Urči, co v testu hodnotíš a jak se který výsledek čte.",
  given: ["médium s glukózou a bromthymolovou modří", "z každé dvojice je jedna zkumavka převrstvená parafinovým olejem"],
  steps: [
    { q: "Co se v O-F testu hodnotí?",
      opts: ["Typ utilizace glukózy a současně vztah bakterie ke kyslíku", "Produkce katalázy",
             "Tvorba sirovodíku", "Pohyblivost"], ans: 0,
      a: R`<p>Očkuje se vpichem do dvou zkumavek: jedna bez parafinového oleje (přístup kyslíku), druhá s olejem (bez kyslíku). Rozklad glukózy okyselí médium a původně zelená bromthymolová modř zežloutne.</p>` },
    { q: "Výsledek u Escherichia coli",
      opts: ["Fermentace: zežloutnou obě zkumavky (+/+)", "Oxidace: zežloutne jen zkumavka bez oleje (+/−)",
             "Glukóza se nevyužívá (−/−)", "Médium zmodrá v obou zkumavkách"], ans: 0,
      why: "Všechny enterobakterie a Pasteurellaceae fermentují, tedy (+/+)." },
    { q: "Výsledek u Pseudomonas aeruginosa",
      opts: ["Oxidace: zežloutne jen zkumavka bez parafinového oleje (+/−)", "Fermentace (+/+)",
             "Glukóza se nevyužívá (−/−)", "Test nelze provést"], ans: 0,
      a: R`<p>Pseudomonády sacharidy nefermentují, jen oxidují. Proto se na nefermentující G− tyčinky používá test API 20 NE.</p>` },
    { q: "Výsledek u Bordetella bronchiseptica",
      opts: ["Glukóza se nevyužívá, médium se nezmění nebo zmodrá (−/−)", "Fermentace (+/+)",
             "Oxidace (+/−)", "Černání média"], ans: 0,
      a: R`<p>Bordetely jsou <b>asacharolytické</b> — energii získávají oxidací aminokyselin. Stejně reaguje <i>Alcaligenes faecalis</i>. Méně náročné bakterie štěpí proteinový základ média, tím ho alkalizují a médium zmodrá.</p>` }
  ]
},
{
  id: "mi4-2", num: "4.2", kind: "Kataláza a oxidáza", src: "Praktika, praktikum 4", page: 27,
  title: "Katalázová a oxidázová zkouška",
  task: "Dvě rychlé zkoušky, které roztřídí G− tyčinku. Jak se dělají a co z nich plyne.",
  steps: [
    { q: "Jak se provádí a jak vypadá pozitivní katalázová zkouška?",
      kw: ["peroxid|h2o2", "bubl"],
      hint: "Napiš použité činidlo a to, co u pozitivního výsledku uvidíš.",
      a: R`<p>Kulturu na kličce ponoříš do kapky 3–10% <b>peroxidu vodíku</b> na podložním skle nebo víčku Petriho misky; v pozitivním případě se uvolňují <b>bublinky</b> kyslíku. Kataláza rozkládá H₂O₂ na vodu a kyslík a mají ji aerobní a fakultativně anaerobní bakterie s cytochromovým systémem.</p>` },
    { q: "Jak se provádí oxidázová zkouška?",
      opts: ["Kultura se vetře do skvrny činidla na filtračním papírku a sleduje se barevná změna do jedné minuty",
             "Na kolonii se kápne peroxid vodíku",
             "Kultura se očkuje vpichem do polotuhého média",
             "Kultura se inkubuje v bujónu s nitrátem"], ans: 0,
      a: R`<p>Oxidázové činidlo (tetrametyl-p-fenylendiamin) dá do minuty modré zbarvení, cytochromoxidázové (dimetyl-p-fenylendiamin) do dvou minut červenofialové. Používej čerstvou kulturu.</p>` },
    { q: "Doplň zlaté pravidlo: enterobakterie jsou oxidáza-…, Pasteurellaceae oxidáza-…",
      opts: ["negativní / pozitivní", "pozitivní / negativní", "negativní / negativní", "pozitivní / pozitivní"], ans: 0,
      a: R`<p>Enterobacterales: kataláza +, oxidáza −, roste na MCA. Pasteurellaceae: kataláza +, oxidáza + (až na výjimky), na MCA většinou neroste. Je to nejspolehlivější rozlišení dvou největších skupin.</p>` },
    { q: "Vyber všechny bakterie, které jsou oxidáza-negativní, i když nepatří mezi enterobakterie.",
      opts: ["Acinetobacter", "Francisella tularensis", "Pasteurella multocida", "Vibrio metschnikovii", "Riemerella anatipestifer"],
      ans: [0, 1, 3, 4],
      a: R`<p><i>Acinetobacter</i> (K+, O−, ale glukózu nefermentuje a neredukuje nitráty), <i>Francisella tularensis</i> (K+, O−), <i>Vibrio metschnikovii</i> (jediné oxidáza-negativní vibrio), <i>Riemerella anatipestifer</i> (K+, O−). Obráceně <i>Ornithobacterium rhinotracheale</i> je O+, ale kataláza −, a <i>Avibacterium paragallinarum</i> má negativní obojí.</p>` }
  ]
},
{
  id: "mi4-3", num: "4.3", kind: "Volba testu API", src: "Protokol 4. cvičení",
  title: "Výběr komerčního mikrotestu podle screeningu",
  task: "Pro každou kulturu navazuješ na výsledek Gramova barvení, katalázové a oxidázové zkoušky a O-F testu. Jaký test API zvolíš?",
  steps: [
    { q: "Kultura A: mikroskopicky krátké gramnegativní tyčinky, kataláza +, oxidáza −, O-F (+/+)",
      opts: ["API 20E (nebo API 10S)", "API 20 NE", "API Staph", "API 20 A"], ans: 0,
      a: R`<p>Kataláza +, oxidáza −, fermentace glukózy = <b>Enterobacterales</b>. API 20E identifikuje gramnegativní tyčinky za 18–24 h, API 10S je zjednodušená varianta; RapID 20E je rychlá identifikace <i>Enterobacteriaceae</i>.</p>` },
    { q: "Kultura D: gramnegativní krátké tyčinky, kataláza i oxidáza pozitivní, O-F (+/−)",
      opts: ["API 20 NE", "API 20E", "API Coryne", "API Campy"], ans: 0,
      a: R`<p>Glukózu jen oxiduje → nefermentující G− tyčinka. Tam patří pseudomonády, <i>Burkholderia</i>, <i>Acinetobacter</i>; API 20 NE je určený pro „non-střevní“ gramnegativní tyčinky.</p>` },
    { q: "Kultura E: gramnegativní štíhlé tyčinky, oxidáza i kataláza pozitivní, O-F (−/−)",
      opts: ["API 20 NE", "API 20E", "API Listeria", "API 20 Strep"], ans: 0,
      why: "Asacharolytická nefermentující tyčinka (bordetely, Alcaligenes) — opět strip pro nefermentující G− tyčinky." },
    { q: "Kultura F: vyrostla v anaerobním boxu, při aerobní kultivaci bez nálezu",
      opts: ["API 20 A", "API 20 NE", "API Staph", "API NH"], ans: 0,
      why: "API 20 A identifikuje anaerobní mikroorganismy během 24–48 hodin." },
    { q: "Který test zvolíš pro grampozitivní koky v hrozníčcích, kataláza +?",
      opts: ["API Staph", "API 20 Strep", "API Candida", "API 10 S"], ans: 0,
      a: R`<p>API Staph identifikuje stafylokoky a mikrokoky za 18–24 h; API 20 Strep streptokoky a příbuzné bakterie za 4 nebo 24 h; API Coryne korynebakterie a koryneformní tyčinky; API Candida a API 20 C AUX kvasinky.</p>` }
  ]
},
{
  id: "mi4-4", num: "4.4", kind: "MALDI-TOF", src: "Protokol 4. cvičení",
  title: "Hmotnostní spektrometrie MALDI-TOF",
  task: "Základní pracovní postup a hodnocení výsledku.",
  steps: [
    { q: "Co je k měření potřeba?",
      opts: ["Čistá kultura: vybrat vhodnou kolonii, případně ji nejdřív přeočkovat",
             "Přímo klinický vzorek bez kultivace", "Sérum zvířete", "Narostlý bujón se smíšenou kulturou"], ans: 0,
      why: "Ze smíšené kultury se spektrum přiřadit nedá; proto se nejprve připraví čistá kultura." },
    { q: "Co se na terčík po nanesení kolonie zakapává?",
      kw: ["matric"],
      hint: "Látka, která absorbuje energii laseru a umožní ionizaci.",
      a: R`<p><b>Matrice.</b> Kolonie se nanese na terčík (target) kličkou nebo párátkem, zakape matricí a nechá zaschnout. Laser pak vzorek ionizuje a letové časy iontů dají spektrum bílkovin.</p>` },
    { q: "Co vyjadřuje skóre ve výsledku?",
      opts: ["Míru shody naměřeného spektra se spektry v databázi, tedy spolehlivost určení",
             "Počet bakterií ve vzorku", "Citlivost k antibiotikům", "Čistotu kultury v procentech"], ans: 0,
      a: R`<p>Vysoké skóre = spolehlivé druhové určení, nízké skóre znamená jen rodové určení nebo neprůkazný výsledek (špatně vybraná kolonie, smíšená kultura, druh chybějící v databázi).</p>` },
    { q: "Popiš vlastními slovy celý postup od misky k výsledku.",
      a: R`<ol>
<li>Výběr vhodné kolonie ve smíšené kultuře, případně příprava čisté kultury.</li>
<li>Nanesení na terčík pomocí kličky nebo párátka (u náročnějších druhů s extrakcí kyselinou formovou).</li>
<li>Zakapání matricí a zaschnutí.</li>
<li>Vlastní měření: laser ionizuje bílkoviny, ionty letí vakuovou trubicí a podle doby letu se určí jejich hmotnost (m/z).</li>
<li>Vznikne spektrum převážně ribozomálních proteinů — „podpis“ druhu.</li>
<li>Porovnání s databází spekter.</li>
<li>Vyhodnocení podle skóre.</li>
</ol>` }
  ]
},

/* ---------- Cvičení 5: počet bakterií a citlivost ---------- */
{
  id: "mi5-1", num: "5.1", kind: "Počet KTJ", src: "Protokol 5. cvičení (modelové hodnoty)",
  title: "Výpočet koncentrace bakterií z narostlé plotny",
  task: "Vzorek jsi ředil desítkově a z každého ředění roztíral 0,1 ml na agar. Spočítej koncentraci v původním vzorku.",
  given: ["ředění 10⁻³: nepočitatelný nárůst", "ředění 10⁻⁴: 85 kolonií", "ředění 10⁻⁵: 9 kolonií", "objem roztěru 0,1 ml", "pozor: hodnoty jsou modelové, ne z tvé misky"],
  steps: [
    { q: "Z které misky výsledek odečteš?",
      opts: ["Z misky s 85 koloniemi, protože počet padá do rozmezí 30–300", "Z misky s 9 koloniemi, je přehlednější",
             "Z nejnižšího ředění, je nejblíž vzorku", "Ze všech, výsledky se sečtou"], ans: 0,
      a: R`<p>Počítá se miska s tím ředěním, které umožnilo nárůst počitatelných kolonií, tedy <b>30–300</b>. Málo kolonií je statisticky nejisté, přes 300 se kolonie slévají.</p>` },
    { q: "Kolik KTJ bylo v 1 ml původního vzorku?",
      sym: "c|N", unit: "×10⁶ KTJ/ml", ans: 8.5,
      hint: "Počet kolonií vyděl naočkovaným objemem v ml a vynásob převrácenou hodnotou ředění.",
      tex: R`c = \frac{N}{V \cdot d} = \frac{85}{0{,}1\ \mathrm{ml} \cdot 10^{-4}} = 8{,}5\cdot10^{6}\ \mathrm{KTJ/ml}`,
      why: "KTJ (CFU) je kolonie tvořící jednotka: jedna kolonie = jedna životaschopná buňka nebo shluk." },
    { q: "Jak by se změnil výpočet, kdybys ředění zalil agarem v Petriho misce (1 ml) a napočítal 150 kolonií v ředění 10⁻³?",
      sym: "c_2|c2", unit: "×10⁵ KTJ/ml", ans: 1.5,
      hint: "Objem je teď 1 ml, takže se jím nedělí.",
      tex: R`c_2 = \frac{150}{1\ \mathrm{ml} \cdot 10^{-3}} = 1{,}5\cdot10^{5}\ \mathrm{KTJ/ml}` },
    { q: "Čím se stanoví koncentrace koliformních bakterií ve vzorku pitné vody, kde se čeká velmi málo buněk?",
      opts: ["Filtrací většího objemu (obvykle 100 ml) přes membránový filtr, který se přiloží na agar",
             "Přímou mikroskopií nativního preparátu", "Měřením zákalu na fotometru", "Porovnáním s McFarlandovou škálou"], ans: 0,
      a: R`<p>V tekutých půdách se jinak stanovuje pravděpodobný počet <b>MPN</b> (most probable number) na základě statisticky ověřené pravděpodobnosti.</p>` }
  ]
},
{
  id: "mi5-2", num: "5.2", kind: "McFarland", src: "Praktika, praktikum 6", page: 76,
  title: "McFarlandova zákalová stupnice",
  task: "Nepřímé stanovení koncentrace bakterií porovnáním zákalu se standardem.",
  given: ["stupnice se připravuje z 1,175% BaCl₂ a 1% H₂SO₄ do celkového objemu 10 ml"],
  steps: [
    { q: "Co je ve zkumavkách stupnice zdrojem zákalu?",
      opts: ["Nerozpustná sraženina síranu barnatého", "Usmrcené bakterie", "Latexové částice", "Zakalený bujón"], ans: 0,
      a: R`<p>Smícháním chloridu barnatého a kyseliny sírové vznikne ve vodě nerozpustný BaSO₄. Řada se uchovává v temnu při laboratorní teplotě a je stabilní asi 6 měsíců.</p>` },
    { q: "Kolik ml 1,175% roztoku BaCl₂ je ve zkumavce stupně 2?",
      sym: "V", unit: "ml", ans: 0.2, tolAbs: 0.01,
      hint: "Stupeň 0,5 má 0,05 ml, stupeň 1 má 0,1 ml.",
      tex: R`\text{stupeň } 2:\ 0{,}2\ \mathrm{ml\ BaCl_2} + 9{,}8\ \mathrm{ml\ H_2SO_4}`,
      why: "Doplněk do 10 ml je 1% kyselina sírová, tedy 9,8 ml." },
    { q: "Jaká přibližná koncentrace bakterií odpovídá podle tabulky v návodech stupni 3?",
      sym: "c", unit: "×10⁸/ml", ans: 3, tolAbs: 0.2,
      tex: R`\text{stupeň } n \approx n \cdot 10^{8}\ \text{buněk/ml}`,
      why: "Tabulka v Praktikách uvádí pro stupně 0,5 / 1 / 2 / 3 / 4 / 5 koncentrace 0,5 / 1 / 2 / 3 / 4 / 5 ×10⁸ v ml." },
    { q: "Jaký zákal se připravuje pro diskový difuzní test?",
      kw: ["05"],
      hint: "Napiš číslo stupně McFarlandovy stupnice.",
      a: R`<p><b>Stupeň 0,5.</b> Podle tabulky v Praktikách odpovídá přibližně 0,5·10⁸ buněk v ml; v literatuře k diskové difuzní metodě se pro tento zákal uvádí řádově 10⁸ buněk v ml. Inokulum má být tak hustá suspenze, aby po nanesení a odsátí přebytku rostly kolonie v těsném dotyku (polosplývavý růst).</p>` },
    { q: "K čemu slouží Uricult?",
      opts: ["K semikvantitativnímu vyšetření moči", "Ke stanovení MIC", "K průkazu betalaktamáz", "K sérotypizaci salmonel"], ans: 0,
      a: R`<p>Nosič s kultivační půdou, který se namočí do moči; podle hustoty nárůstu se odečte přibližná koncentrace bakterií. V diagnostické bakteriologii se u bakteriurie ptáme na počet živých mikrobů.</p>` }
  ]
},
{
  id: "mi5-3", num: "5.3", kind: "Spadová metoda", src: "Protokol 5. cvičení (modelové hodnoty)",
  title: "Mikrobiální kontaminace ovzduší sedimentační metodou",
  task: "Petriho misku jsi nechal otevřenou 30 minut, poloměr misky je 9 cm. Po inkubaci je na ní 48 kolonií. Spočítej koncentraci bakterií v 1 m³ vzduchu.",
  given: ["doba expozice t = 30 min", "poloměr misky r = 9 cm", "napočítáno N = 48 kolonií (modelová hodnota)"],
  steps: [
    { q: "Jaká je plocha misky?",
      sym: "S", unit: "cm²", ans: 254.5, tolAbs: 2,
      hint: "S = πr².",
      tex: R`S = \pi r^2 = \pi \cdot (9\ \mathrm{cm})^2 = 254{,}5\ \mathrm{cm^2}` },
    { q: "Kolik KTJ na m³ vzduchu z toho vychází?",
      sym: "X", unit: "KTJ/m³", ans: 314, tolAbs: 8,
      hint: "Použij Omeljanského vzorec: na 100 cm² sedimentuje za 5 minut tolik mikroorganismů, kolik je v 10 litrech vzduchu. Přepočítej na svou plochu, svou dobu expozice a na 1000 litrů.",
      tex: R`X = N \cdot \frac{100}{S} \cdot \frac{5}{t} \cdot 100 = 48 \cdot \frac{100}{254{,}5} \cdot \frac{5}{30} \cdot 100 \approx 314\ \mathrm{KTJ/m^3}`,
      why: "Vzorec je standardní Omeljanského vzorec; v přiložených podkladech není, Pracovní protokol odkazuje na Návody do praktik, s. 79. Dosazené počty kolonií jsou modelové." },
    { q: "Do které skupiny metod stanovení počtu bakterií sedimentační metoda patří?",
      opts: ["Přímé metody — kultivační průkaz počtu KTJ", "Nepřímé metody — měření zákalu",
             "Nepřímé metody — měření metabolické aktivity", "Sérologické metody"], ans: 0,
      a: R`<p>Přímé metody: přímá mikroskopie nativních preparátů a kultivační průkaz (KTJ / CFU, v tekutých půdách MPN). Nepřímé: měření zákalu na fotometru, McFarland, měření metabolické aktivity (vodivost, kolorimetrie).</p>` }
  ]
},
{
  id: "mi5-4", num: "5.4", kind: "Citlivost k antimikrobikům", src: "Praktika, praktikum 6", page: 86,
  title: "Disková difuzní metoda, MIC, MBC a E-test",
  task: "Metody stanovení citlivosti a pojmy, které k nim patří.",
  steps: [
    { q: "Jaké médium se standardně používá pro diskovou difuzní metodu?",
      opts: ["Mueller-Hintonův agar, pro grampozitivní a náročné bakterie s přídavkem ovčí krve",
             "MacConkeyův agar", "Masopeptonový agar s laktózou", "Krevní agar s antibiotickým suplementem"], ans: 0,
      a: R`<p>Mueller-Hintonův agar neobsahuje inhibitory sulfonamidů. Pro G− bakterie se používá bez úpravy, grampozitivní a náročné druhy (např. <i>Pasteurella multocida</i>) se testují na stejném médiu obohaceném krví. Metoda se jmenuje Kirby-Bauerův test.</p>` },
    { q: "Co je MIC?",
      kw: ["nejniz|minimaln", "potlac|zastav|inhib"],
      hint: "Jedna věta: nejnižší koncentrace antibiotika, která něco udělá s růstem.",
      a: R`<p><b>Minimální inhibiční koncentrace</b> — nejnižší koncentrace antibiotika (mg/l, µg/ml), která úplně potlačí růst kmene pěstovaného in vitro. Za citlivý se považuje kmen, jehož MIC je 2× až 4× menší než koncentrace dosahovaná terapeuticky v krvi (klinický breakpoint).</p>` },
    { q: "V mikrotitrační destičce je dvojnásobná řada od 8 mg/l. Zákal je v jamkách s 8, 4, 2 a 1 mg/l, od jamky s 0,5 mg/l výš je médium čiré. Jaká je MIC?",
      sym: "MIC", unit: "mg/l", ans: 0.5, tolAbs: 0.01,
      hint: "MIC je nejnižší koncentrace, při které už k růstu nedošlo. Pozor, řada klesá: 8, 4, 2, 1, 0,5…",
      tex: R`\mathrm{MIC} = 0{,}5\ \mathrm{mg/l}`,
      why: "Zákal = pomnožení kmene. První čirá jamka ve vzestupné řadě koncentrací určuje MIC." },
    { q: "Čím se MBC liší od MIC?",
      opts: ["MBC je nejnižší koncentrace, která bakterie zabije; zjistí se vyočkováním jamek bez růstu na agar",
             "MBC se měří diskovou metodou", "MBC je vždy nižší než MIC", "MBC je totéž, jen v jiných jednotkách"], ans: 0,
      a: R`<p>V jamkách se zábranou růstu mohou být bakterie jen potlačené (bakteriostatický účinek) — po vyočkování vyrostou. U baktericidních antibiotik se MIC rovná MBC.</p>` },
    { q: "Jak se odečítá E-test?",
      opts: ["Na nosiči s gradientem antibiotika se MIC odečte v místě, kde hranice inhibiční zóny protne měřítko",
             "Změří se průměr zóny v mm a převede tabulkou", "Odečte se barevná změna indikátoru",
             "Spočítají se kolonie v zóně"], ans: 0,
      why: "E-test je kvantitativní, disková metoda kvalitativní až semikvantitativní." },
    { q: "Vysvětli účel a princip double-disk synergy testu (DDST).",
      a: R`<p>Fenotypový test na <b>betalaktamázy širokého spektra (ESBL)</b>. Vedle disku s inhibitorem betalaktamáz (amoxicilin-klavulanát) se v definované vzdálenosti položí disky s cefalosporiny 3. generace (cefotaxim, ceftriaxon, ceftazidim) a s aztreonamem. Klavulanát difunduje do okolí, zablokuje betalaktamázu a zóna u cefalosporinového disku se směrem k němu rozšíří — zóny splynou do tvaru připomínajícího šampaňskou zátku („champagne cork“). Pozitivní výsledek znamená producenta ESBL, tedy rezistenci ke všem penicilinům a cefalosporinům bez ohledu na to, jak zóny vypadají samy o sobě. Obdobně se dokazují inducibilní betalaktamázy typu AmpC.</p>`,
      why: "Průkaz samotné penicilinázy lze udělat i odbarvením komplexu škrobu a jódu po inkubaci kultury s penicilinem." }
  ],
  tk: [[R`\mathrm{MIC} \le \tfrac{1}{2}\text{–}\tfrac{1}{4}\ c_{\text{v krvi}} \Rightarrow \text{citlivý kmen}`, "T", "klinický breakpoint"]]
}

]);
})();

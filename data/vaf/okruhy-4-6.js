/* Okruhy VAF_4 až VAF_6: vývěvy, vakuoměry, čerpací schéma s turbomolekulární vývěvou.
   Zadání: OTÁZKY A PŘÍKLADY _ OKRUH_VAF_4–6 (VAF_4 má v záhlaví omylem „OKRUH_VAF_3“; VAF_6 za 10 bodů).
   Řešení: Vacuum Technology B (Boušek 2025), Vakuová technika (Boušek 2005). Schémata okruhu 6 jsou nakreslená pro tuto sbírku. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- Okruh 4: vývěvy ---------- */
{
  id: "vaf4-1", num: "4.1", kind: "Otázka", src: "Okruh VAF_4, ot. 1; skripta B, kap. 5.2.1", page: 11,
  img: "img/rov.png", w: 1100, h: 319,
  title: "Gasbalast u rotační olejové vývěvy",
  task: "a) Vysvětlete princip funkce ventilu GAS BALAST u rotační olejové vývěvy. b) K čemu se ventil GAS BALAST používá?",
  steps: [
    { q: "Jak čerpá rotační olejová vývěva?",
      a: R`<p>Excentrický rotor s lopatkami vytlačovanými pružinou ke stěně statoru. Plyn vnikne do prostoru za lopatkou, druhá lopatka ho uzavře a <b>stlačí</b>; až tlak překročí tlak ve výfuku (atmosféru), otevře se výtlačný ventil. Olej maže, těsní a chladí. Pracuje od atmosféry do ~1 Pa (dvoustupňová ~10⁻¹ Pa).</p>` },
    { q: "Co se stane při čerpání par (vody, rozpouštědel) bez gasbalastu?",
      opts: ["Páry se při stlačení zkondenzují dřív, než se otevře výtlačný ventil, a kondenzát se rozpustí v oleji", "Páry se rozloží na horkém rotoru", "Nic, páry se čerpají stejně jako vzduch"], ans: 0,
      a: R`<p>Při stlačení dosáhne parciální tlak páry tlaku nasycených par a pára <b>zkondenzuje</b>; tlak ve stlačovaném prostoru nevzroste nad atmosférický a ventil se neotevře. Kondenzát se smíchá s olejem, zhoršuje mazání a těsnění, odpařuje se zpět na sání a <b>zvyšuje mezní tlak</b>.</p>` },
    { q: "a) Jak gasbalast funguje?",
      kw: ["vzduch|plyn|dusik|pripust", "kondenz|par"],
      hint: "Co se připouští do stlačovaného prostoru a proč tím páry nezkondenzují?",
      a: R`<p>Gasbalast je ventil ve statoru, kterým se do <b>prostoru ve fázi stlačování</b> (už oddělenému od sání) připustí malé množství vzduchu nebo suchého dusíku. Výtlačný ventil se pak otevře dřív, než parciální tlak par dosáhne tlaku nasycených par: <b>páry nezkondenzují</b> a odejdou výfukem spolu s připuštěným plynem.</p>` },
    { q: "b) K čemu se gasbalast používá a jakou má nevýhodu?",
      opts: ["Při čerpání kondenzujících par a k vyčištění oleje od kondenzátu; zvyšuje mezní tlak", "Ke zvýšení čerpací rychlosti v ultravakuu", "K chlazení vývěvy; bez nevýhod"], ans: 0,
      a: R`<p>Zapíná se při čerpání vlhkých komor, sušení, destilaci, po zavzdušnění vlhkým vzduchem, a pro „vyprání“ oleje (vývěva chvíli běží s otevřeným gasbalastem). Protože se do vývěvy pouští plyn, <b>mezní tlak vzroste</b> (asi o řád) a zvětší se ztráty oleje; po odčerpání par se zavírá.</p>` }
  ]
},
{
  id: "vaf4-2", num: "4.2", kind: "Otázka", src: "Okruh VAF_4, ot. 2; skripta B, kap. 5.2.2", page: 12,
  img: "img/roots.png", w: 1100, h: 435,
  title: "Čerpací rychlost Rootsovy vývěvy v závislosti na tlaku",
  task: "a) Nakreslete závislost čerpací rychlosti Rootsovy vývěvy na tlaku. b) Vysvětlete.",
  steps: [
    { q: "Jak Rootsova vývěva funguje?",
      a: R`<p>Dva rotory tvaru osmičky se otáčejí proti sobě, synchronizované převodovkou mimo čerpaný prostor. Mezi sebou ani se statorem se <b>nedotýkají</b> (mezery desetiny mm): žádné tření, žádný olej v čerpacím prostoru, vysoké otáčky. Plyn se uzavře mezi rotor a stator a přenese na výtlak, kde ho odčerpá předvývěva.</p>` },
    { q: "a) Kde má Rootsova vývěva maximum čerpací rychlosti?",
      opts: ["Kolem 1–10 Pa", "U atmosférického tlaku", "Pod 10⁻⁴ Pa", "Čerpací rychlost na tlaku nezávisí"], ans: 0,
      a: R`<p>Graf: od atmosféry je čerpací rychlost malá, kolem 10²–10 Pa prudce roste, maximum má zhruba v oblasti 1–10 Pa a pod ~10⁻¹ Pa klesá k nule. Křivka s předvývěvou větší čerpací rychlosti leží výš.</p>` },
    { q: "b) Proč čerpací rychlost při vysokém tlaku klesá?",
      kw: ["mezer|zpet|zpetn|viskoz"],
      hint: "Co se děje s plynem v mezerách mezi rotory a statorem při vysokém tlaku?",
      a: R`<p>Při vysokém tlaku je střední volná dráha mnohem menší než mezery a plyn proudí mezerami <b>zpět</b> ze strany výtlaku viskózně; vývěva se navíc přehřívá. Proto se Rootsova vývěva nepoužívá od atmosféry (nebo s obtokovým ventilem).</p>` },
    { q: "b) Proč je maximum právě kolem 1–10 Pa a proč pod 10⁻¹ Pa čerpací rychlost klesá?",
      a: R`<p>Kolem 10 Pa je střední volná dráha <b>srovnatelná s šířkou mezer</b>, zpětný tok mezerami se změní na molekulární a prudce klesne: kompresní poměr i čerpací rychlost jsou největší. Při ještě nižším tlaku se uplatní mezní tlak předvývěvy a zpětný tok vůči malému čerpanému proudu, čerpací rychlost klesá. Proto se Rootsova vývěva používá tam, kde je potřeba <b>velká čerpací rychlost kolem 1 Pa</b> (technologie, plazma, pece), vždy s rotační předvývěvou.</p>` }
  ]
},
{
  id: "vaf4-3", num: "4.3", kind: "Otázka", src: "Okruh VAF_4, ot. 3; skripta B, kap. 5.3.2", page: 17,
  img: "img/dov.png", w: 1100, h: 468,
  title: "Řez difúzní olejovou vývěvou",
  task: "a) Nakreslete řez difúzní olejovou vývěvou. b) Vysvětlete.",
  steps: [
    { q: "a) Co musí být v řezu nakresleno? Vyber všechny části.",
      opts: ["Varník s ohřívačem a olejovou náplní", "Parovod s tryskami (3–5 stupňů)", "Chlazená stěna (vodní chlazení)", "Vstupní příruba k čerpanému prostoru a výstup k předvývěvě", "Rotor s lopatkami"], ans: [0, 1, 2, 3],
      a: R`<p>Případně lapač par nad vstupem. Rotor má turbomolekulární vývěva, ne difúzní.</p>` },
    { q: "b) Jak difúzní vývěva čerpá?",
      a: R`<p>Olej s velmi nízkou tenzí par se ve varníku ohřívá, pára stoupá parovodem a z trysek proudí <b>nadzvukovou rychlostí šikmo dolů</b> proti chlazené stěně, kde kondenzuje a stéká zpět. Molekuly čerpaného plynu tepelným pohybem <b>difundují</b> do proudu par, srážkami jsou strhávány směrem dolů a nemohou se vrátit. Plyn se v jednotlivých stupních postupně stlačuje a nad varníkem ho odčerpá <b>rotační předvývěva</b>.</p>` },
    { q: "Pracovní rozsah difúzní olejové vývěvy:",
      opts: ["asi 1 Pa až 10⁻⁶ Pa (s lapačem chlazeným LN₂ níž), nutná předvývěva", "od atmosféry do 10⁻² Pa", "10⁻⁸ až 10⁻¹² Pa bez předvývěvy"], ans: 0,
      a: R`<p>Nad ~1 Pa se proud par zahltí, pod ~10⁻⁵ Pa převládne zpětné proudění a tenze par oleje. Mezní tlak snižuje <b>lapač par</b> (vodou nebo LN₂ chlazené lamely), <b>frakční</b> varník a kvalitní (silikonové) oleje. Lehké plyny (H₂, He) mají větší čerpací rychlost, ale horší kompresní poměr.</p>` },
    { q: "Proč se difúzní vývěva nesmí zavzdušnit za provozu?",
      opts: ["Horký olej se s kyslíkem oxiduje a rozloží, páry vniknou do aparatury", "Praskne parovod", "Zastaví se rotor"], ans: 0,
      a: R`<p>Před zavzdušněním se varník nechá vychladnout nebo se vývěva oddělí ventilem. Je to nejjednodušší a nejlevnější vysokovakuová vývěva bez pohyblivých částí, s velkou čerpací rychlostí; v technologii ji dnes nahrazuje turbomolekulární vývěva kvůli olejovým parám.</p>` }
  ]
},
{
  id: "vaf4-4", num: "4.4", kind: "Otázka", src: "Okruh VAF_4, ot. 4; skripta B, kap. 5.2.3", page: 13,
  img: "img/turbo.png", w: 1100, h: 579,
  title: "Molekulární a turbomolekulární vývěva",
  task: "a) Vysvětlete princip čerpání u molekulárních vývěv. b) Načrtněte uspořádání lopatek statoru a rotoru u turbomolekulární vývěvy a vyznačte jejich vzájemný pohyb. c) Vysvětlete princip čerpání.",
  steps: [
    { q: "a) Na jakém principu čerpají molekulární vývěvy?",
      kw: ["hybnost|impuls|pohyb|rychlost"],
      hint: "Co molekula dostane, když narazí na rychle se pohybující povrch?",
      a: R`<p>Pracují v <b>molekulárním režimu</b> ($\bar l$ větší než mezery). Molekula, která narazí na rychle se pohybující povrch rotoru, se od něj neodrazí zrcadlově, ale dostane <b>impuls (hybnost) ve směru pohybu povrchu</b>. Molekuly se tak usměrňují k výstupu. Obvodová rychlost musí být srovnatelná s tepelnou rychlostí molekul (stovky m/s). Předchůdci: Gaedeho (1913), Holweckova (šroubový kanál), Siegbahnova (spirálový disk).</p>` },
    { q: "b) Jak jsou uspořádané lopatky rotoru a statoru?",
      opts: ["Střídají se kola rotoru a statoru; lopatky statoru mají opačný sklon než lopatky rotoru", "Rotor a stator mají lopatky se stejným sklonem", "Lopatky jsou jen na rotoru, stator je hladký válec"], ans: 0,
      a: R`<p>Náčrt: řez kolem válce, kola rotoru (šikmé lopatky, šipka pohybu do strany) a pevná kola statoru se sklonem zrcadlově opačným. Na <b>vstupu</b> jsou lopatky skloněné víc a řidší (velká čerpací rychlost, malá komprese), u <b>výstupu</b> hustší a plošší (velký kompresní poměr). Mnohdy je za turbínou ještě Holweckův stupeň.</p>` },
    { q: "c) Proč molekula projde turbínou dolů, ale zpátky nahoru skoro ne?",
      a: R`<p>Molekula, která vlétne mezi lopatky rotoru shora, má v soustavě lopatek velkou relativní rychlost a z mezery vylétne s velkou pravděpodobností směrem dolů. Lopatky statoru (opačný sklon) ji odrazí do dalšího kola rotoru. Pro molekulu letící zdola je geometrie mezer nepříznivá a většinou se odrazí zpět dolů. Pravděpodobnost průchodu dolů je tak mnohem větší než nahoru, každé kolo dá kompresi a kola v sérii ji násobí.</p>` },
    { q: "Pracovní rozsah a otáčky turbomolekulární vývěvy:",
      opts: ["10⁻¹ až 10⁻⁷–10⁻⁸ Pa, 30 000–90 000 ot/min, s rotační předvývěvou", "od atmosféry do 1 Pa bez předvývěvy", "jen pod 10⁻¹⁰ Pa, 100 ot/min"], ans: 0,
      a: R`<p>Čisté vakuum, trvale velký proud plynu (technologie, naprašování). Pro H₂ a He je kompresní poměr menší, mezní tlak asi o řád vyšší. Rotor o průměru 10 cm musí mít ~90 000 ot/min, aby obvodová rychlost dosáhla 476 m/s. Ložiska: keramická, olejová na předvakuové straně, nebo magnetický závěs.</p>` }
  ]
},
{
  id: "vaf4-5", num: "4.5", kind: "Otázka", src: "Okruh VAF_4, ot. 5; skripta B, kap. 5.4.2", page: 22,
  img: "img/tsp.png", w: 456, h: 540,
  title: "Sublimační vývěvy",
  task: "a) Vysvětlete princip čerpání u sublimačních vývěv. b) Jaký je rozsah pracovních tlaků?",
  steps: [
    { q: "a) Na jakém principu sublimační vývěva čerpá?",
      kw: ["titan|ti", "chemi|vaz|reak|getr"],
      hint: "Který kov se odpařuje a co dělá s plynem?",
      a: R`<p>Ze žhaveného vlákna (W s navinutým Ti, nebo slitina Ti–Mo, ~1850 °C) <b>sublimuje titan</b> a vytváří na stěně vývěvy čerstvou vrstvu. Čistý Ti je chemicky velmi aktivní (getr) a <b>váže</b> O₂, N₂, H₂, CO, CO₂, H₂O; sloučeniny mají tenzi par pod 10⁻⁸ Pa. Vrstva se musí stále obnovovat (sublimace periodicky). Chlazením stěny kapalným dusíkem čerpání zesílí. Teoretická čerpací rychlost pro vzduch ~11 l/s na cm².</p>` },
    { q: "Které plyny sublimační vývěva téměř nečerpá?",
      opts: ["vzácné plyny (Ar, He) a metan", "kyslík a dusík", "vodní páru"], ans: 0,
      a: R`<p>Nereagují s titanem, zachytí se jen překrytím. Proto se sublimační vývěva kombinuje s iontovou nebo turbomolekulární.</p>` },
    { q: "b) Rozsah pracovních tlaků:",
      opts: ["optimálně 10⁻⁴ až 10⁻⁷ Pa, mezní tlak až 10⁻⁸ Pa; zapínat pod ~10⁻³ Pa", "od atmosféry do 10⁻¹ Pa", "1 až 10⁻² Pa"], ans: 0,
      a: R`<p>Při vyšším tlaku by bylo potřeba odpařit tolik titanu, že by se vlákno rychle vyčerpalo, a Ti by se srážel s molekulami plynu (volná dráha musí být větší než vzdálenost vlákno–stěna). Vývěva má obrovskou čerpací rychlost, ale umí čerpat jen malý proud plynu.</p>` }
  ]
},
{
  id: "vaf4-6", num: "4.6", kind: "Otázka", src: "Okruh VAF_4, ot. 6; skripta B, kap. 5.4.1 a 5.6", page: 21,
  title: "Kryosorpční a kryogenní vývěvy",
  task: "Jaký mechanismus se používá k čerpání a jaký je rozsah pracovních tlaků a) u kryosorpčních vývěv, b) u kryogenních vývěv?",
  steps: [
    { q: "a) Jakým mechanismem čerpá kryosorpční (zeolitová) vývěva?",
      opts: ["Fyzikální adsorpcí na obrovském povrchu zeolitu chlazeného kapalným dusíkem", "Chemickou vazbou na titan", "Ionizací plynu a odprašováním katody", "Přenosem hybnosti z lopatek"], ans: 0,
      a: R`<p>Zeolity (molekulová síta) mají kanálky velikosti molekul a vnitřní povrch až 1000 m²/g. Ochlazením na 77 K pohltí velké množství plynu. Regenerace ohřevem na 250–300 °C (pojistný ventil!). Vodík, helium a neon čerpá špatně.</p>` },
    { q: "a) Pracovní rozsah kryosorpční vývěvy:",
      opts: ["od atmosféry do ~10⁻¹ Pa (2–3 vývěvy postupně)", "10⁻³ až 10⁻⁸ Pa", "pod 10⁻¹⁰ Pa"], ans: 0,
      a: R`<p>Čisté (bezolejové) předčerpání pro iontové a sublimační vývěvy.</p>` },
    { q: "b) Jakými mechanismy čerpá kryogenní vývěva? Vyber všechny.",
      opts: ["Kryokondenzace (plyn ztuhne na panelu pod ~20 K)", "Kryoadsorpce (na aktivním uhlí nebo zeolitu na studeném panelu)", "Kryotrapping (uzavření do vrstvy jiného kondenzujícího plynu)", "Chemisorpce na titanu"], ans: [0, 1, 2],
      a: R`<p>Panely chlazené na 10–20 K (refrigerátor Gifford-McMahon, lázeň LHe). Stínění a chevron při 77 K chrání panel před tepelným zářením. Na 77 K zkondenzuje jen voda a CO₂; N₂, O₂, Ar potřebují pod ~20 K; H₂, He a Ne se čerpají kryoadsorpcí na aktivním uhlí.</p>` },
    { q: "b) Pracovní rozsah kryogenní vývěvy:",
      opts: ["zhruba od 10⁻¹ Pa do pod 10⁻¹⁰ Pa, nejnižší mezní tlak ze všech vývěv", "od atmosféry do 1 Pa", "10² až 10⁻¹ Pa"], ans: 0,
      a: R`<p>Spouští se po předčerpání (rotační nebo sorpční vývěvou). Velká čerpací rychlost (řádově 10 l/s na cm² panelu), čisté vakuum; po nasycení se regeneruje ohřátím.</p>` }
  ]
},

/* ---------- Okruh 5: vakuoměry ---------- */
{
  id: "vaf5-1", num: "5.1", kind: "Otázka", src: "Okruh VAF_5, ot. 1; skripta B, kap. 6.1; podklady McLeod", page: 33,
  img: "img/mcleod.png", w: 470, h: 515,
  title: "Absolutní vakuoměr",
  task: "Vysvětlete pojem „absolutní vakuoměr“. Uveďte alespoň dva příklady.",
  steps: [
    { q: "Co je absolutní vakuoměr?",
      opts: ["Tlak se spočítá přímo z naměřené hodnoty a rozměrů přístroje, údaj nezávisí na druhu plynu", "Vakuoměr, který měří až k nulovému tlaku", "Vakuoměr kalibrovaný na dusík"], ans: 0,
      a: R`<p>Měří <b>silové působení plynu</b>, které závisí jen na koncentraci a teplotě, ne na druhu plynu. Není potřeba kalibrace, proto slouží jako <b>kalibrační</b> přístroje. Použitelné hlavně nad ~1 Pa.</p>` },
    { q: "Vyber absolutní vakuoměry.",
      opts: ["U-trubice (Torricelliho trubice)", "McLeodův kompresní vakuoměr", "Membránový (kapacitní) vakuoměr", "Bourdonův vakuoměr", "Piraniho vakuoměr", "Penningův vakuoměr"], ans: [0, 1, 2, 3],
      a: R`<p>Pirani (tepelná vodivost) a Penning (ionizace) závisí na druhu plynu a musí se kalibrovat.</p>` },
    { q: "Jaký tlak odpovídá sloupci rtuti 1 mm (ρ = 13 595 kg/m³)?", sym: "p", unit: "Pa", ans: 133.4,
      hint: "p = ρgh.", tex: R`p=\rho gh=13\,595\cdot9{,}81\cdot10^{-3}=133{,}4\ \mathrm{Pa}`, why: "Výška sloupce Hg v mm je tlak v Torrech." },
    { q: "Na jakém principu měří McLeodův vakuoměr?",
      kw: ["stlac|kompres", "boyl|pv|izoterm"],
      hint: "Co se stane s plynem v baňce, když do ní nateče rtuť, a který zákon platí?",
      a: R`<p>Známý objem $V$ plynu o neznámém tlaku se zvednutím rtuti oddělí a <b>izotermicky stlačí</b> do kapiláry (Boyle-Mariotte). Tlak vzroste natolik, že se změří jako výška sloupce: $p_x=\frac SVh^2$. Absolutní, ale nespojitý a páry při stlačení zkondenzují.</p>` }
  ]
},
{
  id: "vaf5-2", num: "5.2", kind: "Otázka", src: "Okruh VAF_5, ot. 2; skripta B, kap. 6.2", page: 36,
  img: "img/pirani.png", w: 1100, h: 398,
  title: "Tepelný vakuoměr: princip a uspořádání",
  task: "a) Vysvětlete princip tepelného vakuoměru. b) Načrtněte uspořádání tepelného vakuoměru a stručně (!) vysvětlete jeho činnost.",
  steps: [
    { q: "a) Na jaké vlastnosti plynu je tepelný vakuoměr založen?",
      kw: ["tepeln|vodiv|teplo"],
      hint: "Čím plyn ochlazuje vyhřívané vlákno?",
      a: R`<p>Na <b>tepelné vodivosti plynu</b>, která závisí na tlaku, jen když je střední volná dráha srovnatelná s průměrem vlákna nebo větší. Vyhřívané vlákno se ochlazuje plynem: čím nižší tlak, tím méně tepla plyn odvede a tím je vlákno teplejší.</p>` },
    { q: "b) Piraniho (odporový) vakuoměr: jak měří?",
      a: R`<p>Tenké <b>platinové vlákno</b> (měrka L) v jedné větvi <b>Wheatstoneova můstku</b> (L′ kompenzační v zatavené baňce, R₃, R₄, galvanometr G). Teplota vlákna mění jeho odpor a rozváží můstek. Výhodnější je udržovat <b>stálou teplotu</b> vlákna a měřit potřebný příkon (omezí se sálání ∝ T⁴, větší rozsah).</p>` },
    { q: "Jaký je rozsah tepelných vakuoměrů a čím je omezený?",
      opts: ["~100 Pa (s konvekcí ~10⁴ Pa) až 10⁻¹–10⁻² Pa; nahoře l̄ < průměr vlákna, dole vedení přívody a sálání", "10⁻³ až 10⁻⁸ Pa; omezení rentgenem", "jen nad 10⁴ Pa"], ans: 0,
      a: R`<p>Horní mez: když $\bar l$ klesne pod průměr vlákna (pro 0,1 mm asi 100 Pa), tepelná vodivost už na tlaku nezávisí; rozšíření konvekcí. Dolní mez: plyn odvádí tak málo tepla, že převládne vedení tepla držáky a sálání vlákna.</p>` },
    { q: "Termočlánkový vakuoměr: čím se liší od Piraniho?",
      a: R`<p>Vlákno je vyhřívané <b>stálým proudem</b> a jeho teplotu měří <b>přivařený termočlánek</b> (mV). S klesajícím tlakem se vlákno ohřívá a termonapětí roste. Rozsah podobný (~100 až 10⁻¹ Pa). Oba tepelné vakuoměry ukazují pro různé plyny různě (H₂, He vedou teplo lépe), kalibrace pro daný plyn.</p>` }
  ]
},
{
  id: "vaf5-3", num: "5.3", kind: "Otázka", src: "Okruh VAF_5, ot. 3; skripta B, kap. 6.4.1", page: 41,
  img: "img/penning.png", w: 1100, h: 460,
  title: "Penningův vakuoměr",
  task: "a) Načrtněte uspořádání Penningova vakuoměru. b) Stručně (!) vysvětlete jeho činnost.",
  steps: [
    { q: "a) Co musí být v náčrtu? Vyber všechny části.",
      opts: ["Anoda (prstenec nebo válec) mezi dvěma katodami", "Permanentní magnet s polem kolmým na elektrické pole", "Vysokonapěťový zdroj (2–7 kV) a ampérmetr proudu výboje", "Žhavená wolframová katoda", "Kolektor iontů z tenkého drátu"], ans: [0, 1, 2],
      a: R`<p>Penning je vakuoměr se <b>studenou katodou</b>; žhavené vlákno a kolektor iontů má trioda (Bayard-Alpert).</p>` },
    { q: "b) Proč výboj hoří i při velmi nízkém tlaku?",
      kw: ["magnet", "spiral|drah|prodlou|kolm"],
      hint: "Co udělá magnetické pole s drahou elektronu?",
      a: R`<p>Magnetické pole (~0,1 T) <b>kolmé k elektrickému</b> stočí elektrony Lorentzovou silou na spirálové dráhy; dráha elektronu se mnohonásobně prodlouží a pravděpodobnost ionizační srážky vzroste. Plazma zůstává pohromadě (menší ambipolární difúze ke stěnám).</p>` },
    { q: "b) Co je mírou tlaku?",
      opts: ["Proud výboje, nelineární funkce tlaku", "Napětí výboje", "Teplota katody", "Iontový proud při konstantním emisním proudu"], ans: 0,
      a: R`<p>Závislost $I=f(p)$ je nelineární, musí se kalibrovat v celém rozsahu, přesnost ~10 %, údaj závisí na plynu. Rozsah ~10⁻¹ (max ~1) Pa až 10⁻⁵–10⁻⁶ Pa. Dolní mez: výboj zhasne. Horní mez: odprašování katody a <b>paměťový efekt</b> (odprášené vrstvy pohltí plyn a pak ho uvolňují). Robustní, bez vlákna, nejpoužívanější vakuoměr pro vysoké vakuum.</p>` }
  ]
},
{
  id: "vaf5-4", num: "5.4", kind: "Otázka", src: "Okruh VAF_5, ot. 4; skripta B, kap. 6.4.2", page: 42,
  img: "img/trioda.png", w: 1100, h: 374,
  title: "Ionizační vakuoměr se žhavenou katodou",
  task: "a) Načrtněte uspořádání ionizačního vakuoměru se žhavenou katodou. b) Stručně (!) vysvětlete jeho činnost.",
  steps: [
    { q: "a) Jaké elektrody má triodový ionizační vakuoměr?",
      opts: ["Žhavená katoda, mřížka jako kolektor elektronů (+100 až +200 V), kolektor iontů (záporný)", "Dvě studené katody a anoda v magnetickém poli", "Jen vlákno v můstku"], ans: 0,
      a: R`<p>Uspořádání jako elektronka trioda: katoda K (wolfram nebo rhenium), mřížka K_E (kolektor elektronů), kolektor iontů K_I (−5 až −30 V proti katodě).</p>` },
    { q: "b) Jak vakuoměr měří?",
      a: R`<p>Elektrony z katody (termoemise) se urychlí k mřížce na energii <b>~100 eV</b> (optimum ionizace), oscilují kolem ní a cestou ionizují plyn. Kladné ionty se přitáhnou na záporný kolektor iontů. Při <b>stálém emisním proudu</b> je iontový proud úměrný tlaku: $I_i=K\,I_e\,p$. Závislost je <b>lineární</b> přes několik řádů: kalibrace v jednom bodě, rozsahy se přepínají po dekádách. Údaj závisí na plynu (citlivost K).</p>` },
    { q: "Rozsah triodového vakuoměru:",
      opts: ["asi 10⁻¹ až 10⁻⁶ Pa", "10⁵ až 1 Pa", "10² až 10⁻¹ Pa"], ans: 0,
      a: R`<p>Horní mez: oxidace a vypaření wolframového vlákna, nelinearita, výboj (rheniová katoda až ~10 Pa krátkodobě). Dolní mez: rentgenová fotoemise z kolektoru iontů, viz otázka 5.5. Před měřením se měrka odplyňuje ohřevem mřížky.</p>` }
  ]
},
{
  id: "vaf5-5", num: "5.5", kind: "Otázka", src: "Okruh VAF_5, ot. 5; skripta B, kap. 6.4.2", page: 44,
  img: "img/bayard.png", w: 1100, h: 449,
  title: "Minimální měřitelný tlak vakuoměru se žhavenou katodou",
  task: "a) Čím je omezený minimální měřitelný tlak u ionizačního vakuoměru se žhavenou katodou? b) Jak v tomto případě dosáhneme snížení minimálního měřitelného tlaku?",
  steps: [
    { q: "a) Co omezuje minimální měřitelný tlak?",
      kw: ["rentg|xray|foto"],
      hint: "Co vzniká, když elektrony se 100 eV dopadají na mřížku, a co to udělá s kolektorem iontů?",
      a: R`<p>Dopad elektronů na mřížku vyvolá měkké <b>rentgenové záření</b>. To z kolektoru iontů vyráží <b>fotoelektrony</b>; jejich odchod se v obvodu projeví jako proud stejného směru jako iontový. Tento proud nezávisí na tlaku (jen na emisním proudu). Při nízkém tlaku je větší než iontový proud, klasická trioda proto měří jen do ~10⁻⁶ Pa.</p>` },
    { q: "b) Jak snížit minimální měřitelný tlak? Vyber všechna řešení.",
      opts: ["Alpert-Bayard: kolektor iontů je tenký drát v ose mřížky (malá plocha pro rtg)", "Helmer-Hayward: ionty se extrahují na kolektor mimo dosah rtg záření", "Zvýšit emisní proud na dvojnásobek", "Zvětšit plochu kolektoru iontů"], ans: [0, 1],
      a: R`<p><b>Alpert-Bayard</b>: uspořádání naruby, katoda vně mřížky, kolektor iontů tenký drát uprostřed; fotoproud klesne úměrně ploše → do ~10⁻⁷ Pa (10⁻⁸). <b>Helmer-Hayward</b> (extraktorový): ionty se z ionizačního prostoru vytáhnou a stočí na kolektor, na který rtg nedopadne → pod 10⁻⁸ Pa. Zvýšení emisního proudu zvětší iontový i fotoproud stejně, poměr se nezlepší.</p>` }
  ]
},
{
  id: "vaf5-6", num: "5.6", kind: "Otázka", src: "Okruh VAF_5, ot. 6; skripta B, kap. 6", page: 32,
  img: "img/rozsahy.svg", w: 1000, h: 560,
  title: "Graf použitelnosti vakuoměrů v závislosti na tlaku",
  task: "Vytvořte grafické znázornění použitelnosti vakuoměrů v závislosti na tlaku. (Vodorovná osa v logaritmických souřadnicích a nad ní úsečky vyznačující rozsah měření jednotlivých vakuoměrů.)",
  steps: [
    { q: "Jak má graf vypadat?",
      a: R`<p>Vodorovná osa tlak v Pa, <b>logaritmicky</b> od 10⁵ (atmosféra, vlevo) do 10⁻¹⁰ Pa (vpravo), po dekádách. Nad ní pro každý vakuoměr úsečka od horní do dolní meze rozsahu. Seskup je: absolutní (mechanické), tepelné a viskózní, ionizační. Nákres je na obrázku.</p>` },
    { q: "Který vakuoměr změří tlak od atmosféry do 1 Pa?",
      opts: ["Membránový (kapacitní) vakuoměr", "Penningův", "Bayard-Alpert", "Helmer-Hayward"], ans: 0,
      a: R`<p>Kapacitní membránový: 10⁵ až ~10⁻² Pa (podle hlavice). Pirani s konvekcí zvládá ~10⁴ až 10⁻¹ Pa.</p>` },
    { q: "Který vakuoměr použiješ pro 10⁻⁸ Pa?",
      opts: ["Helmer-Hayward (nebo Bayard-Alpert na hranici rozsahu)", "Pirani", "Penning", "McLeod"], ans: 0,
      a: R`<p>Penning končí kolem 10⁻⁵–10⁻⁶ Pa, klasická trioda 10⁻⁶ Pa, Bayard-Alpert 10⁻⁷–10⁻⁸ Pa, Helmer-Hayward pod 10⁻⁸ Pa.</p>` },
    { q: "Napiš rozsahy, které do grafu patří.",
      a: R`<table class="tab"><tr><th>vakuoměr</th><th>rozsah [Pa]</th></tr>
<tr><td>Bourdonův (deformační)</td><td>10⁵ – 10³</td></tr>
<tr><td>U-trubice (Hg, olej)</td><td>10⁵ – 1</td></tr>
<tr><td>membránový kapacitní</td><td>10⁵ – 10⁻²</td></tr>
<tr><td>McLeod</td><td>10² – 10⁻³</td></tr>
<tr><td>Pirani (s konvekcí)</td><td>10⁴ – 10⁻²</td></tr>
<tr><td>termočlánkový</td><td>10² – 10⁻¹</td></tr>
<tr><td>viskózní (rotující kulička)</td><td>10² – 10⁻¹</td></tr>
<tr><td>Penning</td><td>1 – 10⁻⁶</td></tr>
<tr><td>trioda</td><td>10⁻¹ – 10⁻⁶</td></tr>
<tr><td>Bayard-Alpert</td><td>10⁻¹ – 10⁻⁸</td></tr>
<tr><td>Helmer-Hayward</td><td>10⁻² – 10⁻¹⁰</td></tr></table>
<p>Meze se v různých pramenech liší asi o řád; podstatné je pořadí a že žádný vakuoměr nepokryje celý rozsah, proto se kombinují (typicky Pirani + Penning nebo Pirani + Bayard-Alpert).</p>` }
  ]
},

/* ---------- Okruh 6: čerpací schéma TV + ROV (10 bodů za otázku) ---------- */
{
  id: "vaf6-1", num: "6.1", kind: "Otázka", src: "Okruh VAF_6, ot. 1a; skripta B, kap. 5.2.3", page: 13,
  img: "img/schema-a.svg", w: 900, h: 520,
  title: "Čerpací schéma 1a: TV přímo na aparatuře",
  task: "Navrhněte čerpací schéma pro aparaturu s turbomolekulární vývěvou (TV). Předvakuum pro TV je zajištěno rotační olejovou vývěvou (ROV). a) TV je zapojena přímo na aparaturu bez oddělovacího ventilu. ROV je zapojena za TV. Recipient se vždy čerpá přes TV.",
  steps: [
    { q: "Které ventily schéma 1a potřebuje? Vyber všechny.",
      opts: ["V1 předvakuový ventil mezi výstupem TV a ROV", "V2 zavzdušňovací ventil recipientu", "V3 zavzdušňovací ventil ROV (na jejím sání)", "Vysokovakuový ventil mezi recipientem a TV"], ans: [0, 1, 2],
      a: R`<p>Řada: <b>recipient → TV → V1 → ROV</b>. V2 zavzdušňuje recipient (a tím i TV), V3 zavzdušní sání ROV po jejím zastavení, aby olej nenatekl zpět do potrubí. Vysokovakuový ventil podle zadání chybí.</p>` },
    { q: "Proč smí ROV čerpat recipient z atmosféry přes stojící (rozbíhající se) TV?",
      a: R`<p>Turbomolekulární vývěva má otevřenou geometrii lopatek: když stojí, chová se jako potrubí s vodivostí, plyn jí projde viskózně. Ventil V1 se otevře, ROV čerpá recipient přes TV a TV se spustí současně nebo po dosažení předvakua (~10–100 Pa podle typu); otáčky naběhnou s klesajícím tlakem.</p>` },
    { q: "Jaké jsou výhody a nevýhody uspořádání 1a?",
      a: R`<p><b>Výhody</b>: jednoduché a levné (nejméně ventilů), TV připojená přímo velkou přírubou → <b>největší efektivní čerpací rychlost</b> (žádný ventil v cestě), nehrozí chyba v pořadí ventilů.</p>
<p><b>Nevýhody</b>: recipient nelze zavzdušnit, když TV běží; po každém zavzdušnění se TV musí zastavit a znovu roztočit (minuty), čerpání z atmosféry přes TV je pomalejší (malá vodivost stojící TV), nečistoty a prach z recipientu jdou přímo do TV.</p>` }
  ]
},
{
  id: "vaf6-2", num: "6.2", kind: "Otázka", src: "Okruh VAF_6, ot. 1b; skripta B, kap. 5.2.3", page: 13,
  img: "img/schema-b.svg", w: 900, h: 560,
  title: "Čerpací schéma 1b: ROV předčerpá recipient obtokem",
  task: "b) ROV čerpá recipient z atmosférického tlaku. Po dosažení pracovního tlaku TV se ROV odpojí od recipientu a přepne se na výstup TV. Vzájemné propojování vývěv je zajištěno pomocí ventilů. (Tento provoz může být zajištěn také dvěma ROV: pro čerpání recipientu ROV s velkou čerpací rychlostí a pro čerpání TV ROV s malou čerpací rychlostí.)",
  steps: [
    { q: "Které ventily schéma 1b potřebuje? Vyber všechny.",
      opts: ["V1 vysokovakuový ventil mezi recipientem a TV", "V2 obtokový (předčerpávací) ventil z recipientu přímo k ROV", "V3 předvakuový ventil mezi výstupem TV a ROV", "V4 zavzdušňovací ventil recipientu", "V5 zavzdušňovací ventil ROV"], ans: [0, 1, 2, 3, 4],
      a: R`<p>Vysokovakuová větev: recipient → V1 → TV → V3 → ROV. Obtok: recipient → V2 → ROV. V4 zavzdušní recipient, V5 sání ROV.</p>` },
    { q: "Při jakém tlaku se ROV přepne z recipientu na výstup TV?",
      opts: ["Když recipient dosáhne pracovního (startovacího) tlaku TV, řádově 1–10 Pa", "Hned při 10⁴ Pa", "Až při 10⁻⁴ Pa"], ans: 0,
      a: R`<p>Turbomolekulární vývěva pracuje od ~10⁻¹ Pa (snese krátce i jednotky Pa). Po předčerpání se zavře V2, otevře V3 a V1. Během předčerpání může TV běžet na plné otáčky oddělená ventily V1 a V3 (na krátkou dobu, objem jejího výstupu je malý), nebo ji čerpá druhá malá ROV.</p>` },
    { q: "Jaké jsou výhody uspořádání 1b?",
      a: R`<p>TV může <b>běžet trvale</b>: recipient se zavzdušní jen zavřením V1, při dalším čerpání TV nemusí znovu roztáčet → <b>krátké cykly</b> (výměna vzorků). Recipient se předčerpá rychleji velkou vodivostí obtoku. TV je chráněná před nárazem plynu a prachem při čerpání z atmosféry. Varianta se <b>dvěma ROV</b>: velká ROV jen na rychlé předčerpání recipientu, malá trvale za TV (šetří energii). Nevýhody: víc ventilů, vysokovakuový ventil zmenší efektivní čerpací rychlost, chyba v pořadí ventilů může TV poškodit (nutné blokování / automatika).</p>` }
  ]
},
{
  id: "vaf6-3", num: "6.3", kind: "Otázka", src: "Okruh VAF_6, ot. 2 (případ 1a)",
  img: "img/schema-a.svg", w: 900, h: 520,
  title: "Tabulka stavů ventilů pro schéma 1a",
  task: "Pro případ 1a vyznačte do tabulky stav jednotlivých ventilů (ventily očíslujte) pro provozní stavy: A) čerpání recipientu z atmosférického tlaku, B) čerpání na vysoké vakuum, C) zavzdušnění recipientu, D) ukončení práce, recipient pod vakuem, E) ukončení práce, zavzdušněný recipient. Ventily: V1 předvakuový (TV → ROV), V2 zavzdušnění recipientu, V3 zavzdušnění ROV.",
  steps: [
    { q: "A) Čerpání z atmosféry: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3"], ans: [0],
      a: R`<p>ROV běží a čerpá recipient přes TV (V1 otevřen). TV se spustí hned (rozbíhá se s klesajícím tlakem) nebo po dosažení předvakua. V2 a V3 zavřené.</p>` },
    { q: "B) Čerpání na vysoké vakuum: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3"], ans: [0],
      a: R`<p>Stejné ventily jako A, TV na plných otáčkách, ROV drží předvakuum na výstupu TV.</p>` },
    { q: "C) Zavzdušnění recipientu: které ventily jsou otevřené (po vypnutí TV a ROV)?",
      opts: ["V1", "V2", "V3"], ans: [1, 2],
      a: R`<p>Vypnout TV, zavřít V1, vypnout ROV a zavzdušnit její sání (V3). Když TV doběhne (nebo podle výrobce při poklesu otáček na ~50 %), otevřít V2: zavzdušní se recipient i TV. Zavzdušnění TV na plných otáčkách by poškodilo rotor.</p>` },
    { q: "D) Konec práce, recipient zůstane pod vakuem: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3"], ans: [2],
      a: R`<p>Zavřít V1 (oddělí ROV od TV, olej nemůže proniknout k TV), vypnout TV i ROV, sání ROV zavzdušnit V3. V2 zavřený. Recipient zůstane pod vakuem spolu se stojící TV (bez ventilu je nelze oddělit), tlak pomalu roste desorpcí a netěsnostmi.</p>` },
    { q: "E) Konec práce, zavzdušněný recipient: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3"], ans: [1, 2],
      a: R`<p>Jako C, vše vypnuté, V1 zavřený, V2 a V3 otevřené (nebo po zavzdušnění zase zavřít, aby do aparatury nešla vlhkost).</p>` },
    { q: "Shrň tabulku (O = otevřeno, Z = zavřeno).",
      a: R`<table class="tab"><tr><th>stav</th><th>V1</th><th>V2</th><th>V3</th><th>TV</th><th>ROV</th></tr>
<tr><td>A čerpání z atm.</td><td>O</td><td>Z</td><td>Z</td><td>rozbíhá</td><td>běží</td></tr>
<tr><td>B vysoké vakuum</td><td>O</td><td>Z</td><td>Z</td><td>běží</td><td>běží</td></tr>
<tr><td>C zavzdušnění</td><td>Z</td><td>O</td><td>O</td><td>vyp. (doběh)</td><td>vyp.</td></tr>
<tr><td>D konec, vakuum</td><td>Z</td><td>Z</td><td>O</td><td>vyp.</td><td>vyp.</td></tr>
<tr><td>E konec, zavzdušněno</td><td>Z</td><td>O</td><td>O</td><td>vyp.</td><td>vyp.</td></tr></table>
<p>Stav „zavzdušnění při provozu TV“ v 1a nejde: mezi recipientem a TV není ventil.</p>` }
  ]
},
{
  id: "vaf6-4", num: "6.4", kind: "Otázka", src: "Okruh VAF_6, ot. 2 (případ 1b)",
  img: "img/schema-b.svg", w: 900, h: 560,
  title: "Tabulka stavů ventilů pro schéma 1b",
  task: "Pro případ 1b vyznačte do tabulky stav ventilů pro provozní stavy A) čerpání z atmosférického tlaku, B) čerpání na vysoké vakuum, C) zavzdušnění recipientu, C′) zavzdušnění recipientu při současném provozu TV, D) ukončení práce, recipient pod vakuem, E) ukončení práce, zavzdušněný recipient. Ventily: V1 vysokovakuový, V2 obtok, V3 předvakuový, V4 zavzdušnění recipientu, V5 zavzdušnění ROV.",
  steps: [
    { q: "A) Čerpání z atmosféry: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3", "V4", "V5"], ans: [1],
      a: R`<p>ROV čerpá recipient obtokem V2. V1 a V3 zavřené, TV je oddělená (může běžet na otáčkách, nebo ji drží druhá malá ROV).</p>` },
    { q: "B) Čerpání na vysoké vakuum: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3", "V4", "V5"], ans: [0, 2],
      a: R`<p>Po dosažení ~1–10 Pa: zavřít V2, otevřít V3 (ROV na výstup TV), pak V1. Pořadí je důležité: nikdy neotevřít V1, dokud TV nemá předvakuum.</p>` },
    { q: "C) Zavzdušnění recipientu i TV (vše vypnuto): které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3", "V4", "V5"], ans: [0, 3, 4],
      a: R`<p>Vypnout TV, zavřít V3, vypnout ROV a zavzdušnit ji (V5). Po doběhu TV otevřít V4 s otevřeným V1: zavzdušní se recipient i TV. V2 zavřený.</p>` },
    { q: "C′) Zavzdušnění recipientu za provozu TV: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3", "V4", "V5"], ans: [2, 3],
      a: R`<p>Zavřít V1 (TV oddělená, dál běží a ROV ji čerpá přes V3), pak otevřít V4. Hlavní výhoda schématu 1b: po výměně vzorku se jen znovu předčerpá obtokem a otevře V1.</p>` },
    { q: "D) Konec práce, recipient pod vakuem: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3", "V4", "V5"], ans: [4],
      a: R`<p>Zavřít V1 (recipient zůstane pod vakuem), V2 a V3; vypnout TV a ROV, sání ROV zavzdušnit V5. TV zůstane pod vakuem mezi V1 a V3.</p>` },
    { q: "E) Konec práce, zavzdušněný recipient: které ventily jsou otevřené?",
      opts: ["V1", "V2", "V3", "V4", "V5"], ans: [3, 4],
      a: R`<p>Jako D, navíc otevřený V4. (TV může zůstat oddělená pod vakuem, nebo se zavzdušní s otevřeným V1 jako ve stavu C.)</p>` },
    { q: "Shrň tabulku (O = otevřeno, Z = zavřeno).",
      a: R`<table class="tab"><tr><th>stav</th><th>V1</th><th>V2</th><th>V3</th><th>V4</th><th>V5</th><th>TV</th><th>ROV</th></tr>
<tr><td>A čerpání z atm.</td><td>Z</td><td>O</td><td>Z</td><td>Z</td><td>Z</td><td>stojí / běží odděleně</td><td>běží</td></tr>
<tr><td>B vysoké vakuum</td><td>O</td><td>Z</td><td>O</td><td>Z</td><td>Z</td><td>běží</td><td>běží</td></tr>
<tr><td>C zavzdušnění (vše vyp.)</td><td>O</td><td>Z</td><td>Z</td><td>O</td><td>O</td><td>vyp. (doběh)</td><td>vyp.</td></tr>
<tr><td>C′ zavzdušnění, TV běží</td><td>Z</td><td>Z</td><td>O</td><td>O</td><td>Z</td><td>běží</td><td>běží</td></tr>
<tr><td>D konec, vakuum</td><td>Z</td><td>Z</td><td>Z</td><td>Z</td><td>O</td><td>vyp.</td><td>vyp.</td></tr>
<tr><td>E konec, zavzdušněno</td><td>Z</td><td>Z</td><td>Z</td><td>O</td><td>O</td><td>vyp.</td><td>vyp.</td></tr></table>
<p>Při dvou ROV: velká ROV na obtoku V2, malá trvale za V3; malá běží, dokud běží TV.</p>` }
  ]
},
{
  id: "vaf6-5", num: "6.5", kind: "Otázka", src: "Okruh VAF_6, ot. 3; skripta B, kap. 6",
  img: "img/schema-b.svg", w: 900, h: 560,
  title: "Měření tlaku v aparatuře s TV a ROV",
  task: "Pro případy 1a a 1b navrhněte měření tlaku (vakuoměry, rozsah tlaků) v příslušných částech aparatury. Musí být zajištěno pokrytí tlaku od atmosférického tlaku až po mezní tlak aparatury.",
  steps: [
    { q: "Jaký mezní tlak má aparatura s TV a ROV (bez vypékání)?",
      opts: ["řádově 10⁻⁵–10⁻⁶ Pa (TV sama až 10⁻⁷–10⁻⁸ Pa)", "asi 1 Pa", "pod 10⁻¹⁰ Pa"], ans: 0,
      a: R`<p>Aparatura s pryžovými těsněními bez vypékání skončí na desorpci kolem 10⁻⁵–10⁻⁶ Pa. Vakuoměry musí pokrýt 10⁵ až ~10⁻⁶ Pa (s rezervou 10⁻⁷ Pa).</p>` },
    { q: "Kterou dvojici vakuoměrů dáš na recipient, aby pokryla celý rozsah?",
      opts: ["Pirani (10⁵ s konvekcí / 10⁴ až 10⁻¹ Pa) + Penning nebo Bayard-Alpert (10⁻¹ až 10⁻⁶–10⁻⁷ Pa)", "Dva Piraniho vakuoměry", "Jen Penning", "McLeod + U-trubice"], ans: 0,
      a: R`<p>Rozsahy se musí <b>překrývat</b> kolem 10⁻¹ Pa. Ionizační vakuoměr se zapíná až když Pirani ukáže pod ~10⁻¹ Pa (Penning paměťový efekt, trioda by se spálila). Pro přesné měření od atmosféry lze přidat kapacitní membránový vakuoměr (10⁵–10⁻² Pa). Často se používá kombinovaná měrka Pirani + Penning (full range).</p>` },
    { q: "Proč a kde je potřeba vakuoměr i na předvakuové straně?",
      a: R`<p>Pirani (P3) <b>mezi výstupem TV a ROV</b>: hlídá tlak předvakua (TV smí pracovat jen do přípustného výstupního tlaku, typicky jednotky až desítky Pa), ukazuje stav ROV a netěsnosti, slouží pro blokování (TV se nespustí, ventil V1 se neotevře, dokud není předvakuum).</p>` },
    { q: "Shrň návrh pro 1a a 1b.",
      a: R`<table class="tab"><tr><th>místo</th><th>vakuoměr</th><th>rozsah [Pa]</th><th>1a</th><th>1b</th></tr>
<tr><td>recipient</td><td>P1 Pirani (konvekční) nebo kapacitní</td><td>10⁵ – 10⁻¹</td><td>ano</td><td>ano (hlídá předčerpání obtokem, kdy přepnout na TV)</td></tr>
<tr><td>recipient</td><td>P2 Penning nebo Bayard-Alpert</td><td>10⁻¹ – 10⁻⁶ (10⁻⁷)</td><td>ano</td><td>ano (za V1, na straně recipientu)</td></tr>
<tr><td>předvakuum TV→ROV</td><td>P3 Pirani</td><td>10⁵ – 10⁻¹</td><td>ano</td><td>ano (mezi V3 a ROV)</td></tr></table>
<p>V 1b musí být P1 a P2 na recipientu (ne mezi V1 a TV), aby ukazovaly tlak recipientu i při zavřeném V1.</p>` }
  ]
}

]);
})();

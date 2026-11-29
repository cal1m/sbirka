/* Kapitoly 11–14: vakuoměry, konstrukce aparatur, výboje a tenkovrstvé technologie.
   Podklady: Vacuum Technology B a C (Boušek 2025), Vakuová technika (Boušek 2005), McLeod, CVD/PVD, magnetron (tab_mag),
   staré zkoušky MVAF-A, MPA-VAF_B, MVAF-D. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([

/* ---------- 11. Vakuoměry pro nízké vakuum ---------- */
{
  id: "vaf11-1", num: "11.1", kind: "Otázka", src: "Skripta B, kap. 6.1; podklady McLeod", page: 33,
  img: "img/mcleod.png", w: 470, h: 515,
  title: "Absolutní vakuoměry: Torricelli, U-trubice, McLeod",
  task: "a) Vysvětli pojem absolutní vakuoměr a uveď příklady. b) Princip U-trubice a jak zvýšit její citlivost. c) Princip McLeodova kompresního vakuoměru.",
  steps: [
    { q: "Co je absolutní vakuoměr?",
      opts: ["Tlak se spočítá přímo z naměřených hodnot a parametrů vakuoměru, údaj nezávisí na druhu plynu", "Vakuoměr, který měří i absolutní nulu tlaku", "Vakuoměr kalibrovaný pro dusík"], ans: 0,
      a: R`<p>Měří silové působení plynu, které závisí jen na koncentraci a teplotě, ne na druhu plynu. Patří sem Torricelliho trubice, U-trubice, McLeodův kompresní vakuoměr, membránový (i kapacitní) a Bourdonův vakuoměr. Použitelné nad ~1 Pa (McLeod níž), slouží hlavně jako <b>kalibrační</b> přístroje.</p>` },
    { q: "Jaký tlak odpovídá sloupci rtuti 1 mm (ρ = 13 595 kg/m³)?", sym: "p", unit: "Pa", ans: 133.4,
      hint: "p = ρ g h.", tex: R`p=\rho gh=13\,595\cdot9{,}81\cdot10^{-3}=133{,}4\ \mathrm{Pa}`, why: "Výška rtuťového sloupce v mm je přímo tlak v Torrech." },
    { q: "Jak zvýšit citlivost U-trubice? (vyber všechny)",
      opts: ["Kapalina s menší hustotou (olej místo rtuti, ~15×)", "Skloněná měřicí trubice (~5×)", "Lupa pro odečet", "Voda jako náplň"], ans: [0, 1, 2],
      a: R`<p>Olej místo rtuti asi 15×, sklonění trubice asi 5×, kombinace téměř o dva řády. Kapalina musí mít malou tenzi par, <b>voda je nepoužitelná</b>; vhodné jsou silikonové oleje z difúzních vývěv. Uplatní se kapilární jevy.</p>` },
    { q: "Na jakém principu měří McLeodův vakuoměr?",
      kw: ["stlac|kompres", "boyl|pv|izoterm"],
      hint: "Co se stane s plynem v baňce, když do ní nateče rtuť? Který zákon platí?",
      a: R`<p>Velký objem $V$ plynu o neznámém tlaku $p_x$ se zvedáním hladiny rtuti oddělí (místo C) a <b>pomalu izotermicky stlačí</b> do měřicí kapiláry (Boyle-Mariotte, $pV$ = konst.). Tlak vzroste tak, že ho lze změřit jako výšku sloupce. Při zastavení rtuti ve srovnávací kapiláře na úrovni A (konec měřicí kapiláry): $p_xV=hSh$, tedy \[p_x=\frac{S}{V}h^2\] (kvadratická stupnice). Je absolutní, ale měří jen nekondenzující plyny (páry zkondenzují) a nespojitě.</p>` }
  ]
},
{
  id: "vaf11-2", num: "11.2", kind: "Výpočet", src: "Podklady McLeod",
  img: "img/mcleod.png", w: 470, h: 515,
  title: "McLeodův vakuoměr: výpočet tlaku",
  task: "Kompresní baňka McLeodova vakuoměru má objem 100 cm³, měřicí kapilára průměr 1 mm. Rtuť se zastavila ve srovnávací kapiláře na úrovni konce měřicí kapiláry a rozdíl hladin je h = 10 mm. Jaký je měřený tlak?",
  given: ["V = 100 cm³ = 10⁵ mm³", "d_kap = 1 mm", "h = 10 mm"],
  steps: [
    { q: "Průřez kapiláry", sym: "S", unit: "mm²", ans: 0.7854,
      hint: "S = π d²/4.", tex: R`S=\frac{\pi\cdot1^2}{4}=0{,}785\ \mathrm{mm^2}`, why: "" },
    { q: "Tlak v mm Hg (Torr)", sym: "p_x", unit: "×10⁻⁴ Torr", ans: 7.854,
      hint: "p_x = (S/V) h² s délkami v mm vyjde v mm Hg.", tex: R`p_x=\frac{S}{V}h^2=\frac{0{,}785}{10^{5}}\cdot10^2=7{,}85\cdot10^{-4}\ \mathrm{mm\,Hg}`, why: "" },
    { q: "Tlak v Pa", sym: "p", unit: "Pa", ans: 0.1047,
      hint: "× 133,3.", tex: R`p_x=7{,}85\cdot10^{-4}\cdot133{,}3=0{,}105\ \mathrm{Pa}`, why: "Kompresí 10⁴× se 0,1 Pa změní na 1,3 kPa, které už se změří výškou sloupce." }
  ],
  tk: [[R`p_x=\frac{S}{V}h^2`, "T", "McLeod, kvadratická stupnice"], [R`p=\rho gh`, "T"]]
},
{
  id: "vaf11-3", num: "11.3", kind: "Otázka", src: "Zkouška MPA-VAF_B, ot. 4; skripta B, kap. 6.2, př. 6.1", page: 36,
  img: "img/pirani.png", w: 1100, h: 398,
  title: "Piraniho (odporový) vakuoměr",
  task: "a) Vysvětli princip Piraniho vakuoměru. b) Jaký je nejmenší a největší měřitelný tlak Piraniho vakuoměru? Vysvětli proč.",
  steps: [
    { q: "a) Princip Piraniho vakuoměru:",
      a: R`<p>Tenké <b>platinové</b> vlákno je vyhřívané proudem; jeho teplota (a tedy odpor) závisí na odvodu tepla plynem. Tepelná vodivost plynu závisí na tlaku, když je střední volná dráha srovnatelná s průměrem vlákna. Odpor se měří v můstku (L měrka, L′ kompenzační v zatavené baňce, R₃, R₄, galvanometr G). Výhodnější je měřit <b>příkon potřebný k udržení konstantní teploty</b> vlákna: omezí se odvod tepla sáláním (∝ T⁴) a rozšíří rozsah. Platina: definovaná závislost odporu na teplotě a stálý povrch. Údaj závisí na druhu plynu (pro N₂, O₂ a vzduch stejně, H₂ a He úplně jinak) → kalibrace pro daný plyn.</p>` },
    { q: "b) Čím je omezen největší měřitelný tlak?",
      opts: ["Střední volná dráha se zmenší pod průměr vlákna, tepelná vodivost přestane záviset na tlaku", "Vlákno se při vyšším tlaku přepálí", "Zapálí se výboj", "Tepelné záření vlákna"], ans: 0,
      a: R`<p>Nad tlakem, kde $\bar l\lt$ průměr vlákna, je tepelná vodivost plynu nezávislá na tlaku. Pro vlákno 0,1 mm asi <b>100 Pa</b>. Rozšíření nahoru: co nejtenčí vlákno, nebo využít ochlazování prouděním plynu (konvekce) až do desítek kPa, elektronická linearizace stupnice.</p>` },
    { q: "Do jakého tlaku měří Pirani s vláknem 0,08 mm? (l̄ = 6,6 mm při 1 Pa)", sym: "p_max", unit: "Pa", ans: 82.5,
      hint: "Kdy je l̄ = 0,08 mm? p = 1 Pa · 6,6/0,08.", tex: R`p_{max}=1\ \mathrm{Pa}\cdot\frac{6{,}6}{0{,}08}=82{,}5\ \mathrm{Pa}`,
      why: "Citlivost neklesne skokem, funguje asi do 100 Pa, pak rychle klesá." },
    { q: "b) Čím je omezen nejmenší měřitelný tlak?",
      opts: ["Parazitním odvodem tepla vedením přívodů a držáků a tepelným zářením vlákna", "Rentgenovým zářením", "Uhasnutím výboje"], ans: 0,
      a: R`<p>Při nízkém tlaku plyn odvádí tak málo tepla, že převládne vedení tepla držáky a přívody a sálání povrchu vlákna. Mez asi <b>10⁻¹–10⁻² Pa</b>. Rozsah celkem zhruba 10⁴ (s konvekcí) až 10⁻² Pa. Kalibrace je nestálá: povrch vlákna se časem mění.</p>` }
  ]
},
{
  id: "vaf11-4", num: "11.4", kind: "Otázka", src: "Skripta B, kap. 6.2.2 a 6.3", page: 38,
  img: "img/termoclanek.png", w: 705, h: 507,
  title: "Termočlánkový a viskózní vakuoměr",
  task: "Popiš konstrukční uspořádání termočlánkového vakuoměru a vysvětli jeho činnost. Jak funguje viskózní vakuoměr s rotující kuličkou?",
  steps: [
    { q: "Jak funguje termočlánkový vakuoměr?",
      a: R`<p>Vlákno je vyhřívané stálým proudem (mA), na něm je přivařený termočlánek (mV). Se snižováním tlaku klesá odvod tepla plynem, vlákno se ohřeje a <b>termonapětí roste</b>. V běžných měrkách je několik termočlánků v sérii a vyhřívají se střídavým proudem zapojeným do můstku, aby se úbytek napětí žhavicího proudu nepromítl do měření. Rozsah podobně jako Pirani (~100 Pa až 10⁻¹ Pa).</p>` },
    { q: "Ukáže tepelný vakuoměr kalibrovaný na vzduch pro vodík správný tlak?",
      opts: ["Ne, vodík vede teplo mnohem lépe, údaj je jiný; přepočet korekčním faktorem", "Ano, údaj nezávisí na druhu plynu", "Ano, protože vodík a vzduch mají stejnou molekulovou hmotnost"], ans: 0,
      a: R`<p>Tepelná vodivost závisí na hmotnosti molekuly a počtu rotačních stupňů volnosti. Pro N₂, O₂ a vzduch je údaj skoro stejný, pro ostatní plyny se liší (faktory např. CH₄ 0,61, H₂ 0,67, CO₂ 0,86, He 1,31, Ar 1,56). Některé páry se na horkém vlákně rozkládají. Toho se využívá k hledání větších netěsností (ofukování lihem, H₂).</p>` },
    { q: "Viskózní vakuoměr: jak měří?",
      a: R`<p>Viskozita plynu se mění s tlakem stejně jako tepelná vodivost (když $\bar l$ ~ rozměr čidla). Kmitající vlákno má problém s vyššími harmonickými. Používá se <b>malá kulička v magnetickém závěsu</b> (jako u turbomolekulární vývěvy), roztočená na dané otáčky; tlak se určí z rychlosti poklesu otáček po vypnutí pohonu (brzdění dopady molekul). Přesný, ale drahý; rozsah podobně jako tepelné.</p>` }
  ]
},

/* ---------- 12. Ionizační vakuoměry ---------- */
{
  id: "vaf12-1", num: "12.1", kind: "Otázka", src: "Zkouška MVAF-A, ot. 3; skripta B, kap. 6.4.1", page: 41,
  img: "img/penning.png", w: 1100, h: 460,
  title: "Penningův vakuoměr",
  task: "a) Vysvětli princip Penningova vakuoměru. b) Co omezuje nejmenší a největší měřitelný tlak? c) Jaké úpravy měrky se používají a proč?",
  steps: [
    { q: "a) Princip Penningova vakuoměru:",
      a: R`<p>Vakuoměr se <b>studenou katodou</b>: mezi anodou (prstenec, válec) a katodami hoří doutnavý výboj, napětí 2–7 kV. Magnetické pole (permanentní magnet, ~0,1 T) <b>kolmé k elektrickému</b> stočí elektrony na spirálové dráhy (Lorentzova síla), dráha se mnohonásobně prodlouží a pravděpodobnost ionizace vzroste, takže výboj hoří i při velmi nízkém tlaku. Mírou tlaku je <b>proud výboje</b>, I = f(p) je nelineární. Měřicí obvod musí mít charakter proudového zdroje (velký výstupní odpor).</p>` },
    { q: "b) Co omezuje nejmenší měřitelný tlak?",
      opts: ["Výboj zhasne (zápalné napětí podle Paschenova zákona nestačí), asi 10⁻⁵–10⁻⁶ Pa", "Rentgenové záření z anody", "Tepelné záření katody", "Tenze par rtuti"], ans: 0,
      a: R`<p>Při velmi nízkém tlaku zdroj nestačí na udržení výboje (zápalné napětí podle Paschenovy křivky prudce roste) a vakuoměr přestane měřit: 10⁻⁴–10⁻⁵ Pa podle typu, novější konstrukce ~10⁻⁶ Pa.</p>` },
    { q: "b) Co omezuje největší měřitelný tlak?",
      kw: ["pamet|odpras|naprasov|sorp"],
      hint: "Co výboj při vyšším tlaku dělá s katodou a co pak ta vrstva s plynem?",
      a: R`<p>Při vysokém tlaku (nad ~10⁻¹ Pa, max. ~1 Pa) výboj intenzivně <b>odprašuje katodu</b>; odprášená vrstva se usazuje na anodě a částech katody a při růstu <b>pohlcuje měřený plyn</b>. Když tlak pak klesne, plyn se z vrstev desorbuje a ionizuje přímo v měrce: vakuoměr ukazuje mnohem vyšší tlak než skutečný = <b>paměťový efekt</b>. Proto se při vyšších tlacích zapíná jen na dobu odečtu. Výboj navíc přechází v nekontrolovaný doutnavý.</p>` },
    { q: "c) Jaké úpravy měrky se používají a proč?",
      a: R`<p><b>Nové uspořádání</b> (obrázek vpravo, typ obrácený magnetron): kolmost B a E je zaručená v celém objemu, katoda má mnohem menší plochu, stačí ~2 kV, paměťový efekt je malý, výboj zhasne až pod 10⁻⁵ Pa. Proud je velmi malý, proto elektronický zesilovač; elektronicky se upravuje stupnice (linearizace okrajů). Plášť je uzemněný.</p>
<p>Nevýhody Penninga: nelineární I = f(p) → kalibrace v celém rozsahu, přesnost max. ~10 %, údaj závisí na plynu. Přesto je to nejpoužívanější vakuoměr pro nízké tlaky (robustní, nemá vlákno).</p>` }
  ]
},
{
  id: "vaf12-2", num: "12.2", kind: "Otázka", src: "Zkouška MVAF-D, ot. 3; skripta B, kap. 6.4.2", page: 42,
  img: "img/trioda.png", w: 1100, h: 374,
  title: "Triodový ionizační vakuoměr",
  task: "a) Vysvětli princip triodového ionizačního vakuoměru. b) Čím je omezen nejmenší a největší měřitelný tlak? c) Jaké úpravy měrky se používají a proč?",
  steps: [
    { q: "a) Princip triodového ionizačního vakuoměru:",
      a: R`<p>Uspořádání jako elektronka trioda se <b>žhavenou katodou</b>. Elektrony z katody K se urychlí k mřížce = <b>kolektoru elektronů</b> K_E (~+100 V); kolem mřížky oscilují, než na ni dopadnou, tím se prodlouží jejich dráha. Energie ~100 eV je pro ionizaci optimální (viz graf). Vzniklé ionty se přitáhnou na „anodu“ = <b>kolektor iontů</b> K_I se záporným napětím (−5 V, zároveň brzdí elektrony). Iontový proud je úměrný tlaku při konstantním emisním proudu: $I_i\propto I_e\,p$. Emisní proud musí být velmi dobře stabilizovaný (regulace teploty vlákna, Richardson-Dushman).</p>` },
    { q: "Hlavní výhoda triody proti Penningovi:",
      opts: ["Lineární závislost proudu na tlaku: kalibrace stačí v jednom bodě, rozsahy se přepínají po řádech", "Nemá žhavené vlákno", "Nezávisí na druhu plynu", "Měří od atmosféry"], ans: 0,
      a: R`<p>Systém je lineární přes několik řádů. Přesnost se zvýší <b>odplyněním měrky</b> ohřevem kolektoru elektronů (průchodem proudu, nebo zvýšenými anodovými ztrátami při napětí několik set V).</p>` },
    { q: "b) Co omezuje nejmenší měřitelný tlak?",
      kw: ["rentg|xray|fotoem|foton"],
      hint: "Co vzniká, když elektrony se 100 eV dopadají na mřížku, a co to udělá s kolektorem iontů?",
      a: R`<p><b>Fotoemise z kolektoru iontů</b>: dopad elektronů ~100 eV na kolektor elektronů vyvolá měkké <b>rentgenové záření</b>, které z kolektoru iontů vyráží fotoelektrony. Jejich proud se přičte k iontovému a je stálý (konstantní emisní proud). Při nízkém tlaku je větší než iontový proud → klasická trioda měří jen do ~10⁻⁶ Pa.</p>` },
    { q: "b) Co omezuje největší měřitelný tlak?",
      a: R`<p>Kolem 10⁻¹ Pa: wolframová katoda se při vyšším tlaku (hlavně s kyslíkem, vodní párou) oxiduje, oxidy sublimují a vlákno se „vypaří“; ionty se srážejí s plynem a závislost přestane být lineární; hrozí zapálení výboje. S <b>rheniovou</b> katodou (odolnější vůči kyslíku) až ~10 Pa, ale při tlaku nad 10⁻¹ Pa jen na dobu měření. Wolfram také po mnoha cyklech zkřehne (rekrystalizace), výstupní práce 4,54 eV → vysoká pracovní teplota.</p>` },
    { q: "c) Jaké úpravy se používají pro nižší tlaky?",
      opts: ["Alpert-Bayard (tenký drát jako kolektor iontů) a Helmer-Hayward (kolektor mimo dosah rtg záření)", "Silnější magnet", "Rtuťová náplň", "Větší plocha kolektoru iontů"], ans: 0,
      a: R`<p><b>Alpert-Bayard</b>: kolektor iontů je tenký drát uprostřed mřížky, má malou plochu, takže zachytí málo rtg fotonů → až ~10⁻⁷ Pa (katoda je vně mřížky). <b>Helmer-Hayward</b>: ionty se extrahují z uzavřené ionizační komory na kolektor, který z komory není přímo vidět → fotoemise nulová, pod 10⁻⁸ Pa.</p>` }
  ]
},
{
  id: "vaf12-3", num: "12.3", kind: "Otázka", src: "Skripta B, kap. 6.4.2 a 6.4.3", page: 44,
  img: "img/bayard.png", w: 1100, h: 449,
  title: "Alpert-Bayard, Helmer-Hayward a měření v depozičních aparaturách",
  task: "Nakresli uspořádání ionizačního vakuoměru typu Alpert-Bayard a Helmer-Hayward a vysvětli. Lze měřit triodovým vakuoměrem tlak 10⁻²–10 Pa v magnetronu při reaktivním naprašování s kyslíkem?",
  steps: [
    { q: "Proč je u Alpert-Bayardovy měrky kolektor iontů tenký drát?",
      opts: ["Malá plocha zachytí málo rentgenových fotonů, fotoproud je malý", "Aby se rychleji ohřál při odplynění", "Aby měl menší odpor", "Kvůli magnetickému poli"], ans: 0,
      a: R`<p>Uspořádání naruby proti klasické triodě: kolektor elektronů je válcová spirála, katoda (vlákno) vně, kolektor iontů tenký drát v ose. Fotoproud klesne úměrně ploše kolektoru → měří do ~10⁻⁷ Pa.</p>` },
    { q: "Do jakého tlaku měří uspořádání Helmer-Hayward?",
      opts: ["pod 10⁻⁸ Pa", "do 10⁻⁴ Pa", "do 10⁻² Pa"], ans: 0,
      a: R`<p>Ionty se extrahují potenciálovým rozdílem (+80 V, −100 V…) a svazek se zahne na kolektor K_I, na který rtg z komory nedopadne.</p>` },
    { q: "Můžeš v aparatuře s kyslíkem měřit 10⁻²–10 Pa triodovým vakuoměrem?",
      a: R`<p>Běžná měrka s <b>wolframovou</b> katodou se v kyslíku rychle zničí. Lze použít měrku s <b>rheniovou</b> katodou, která je vůči kyslíku odolná; nad 10⁻¹ Pa ji ale zapínat jen na dobu měření. (Penning nebo kapacitní vakuoměr jsou alternativy.) Kdysi se používal i Alfatron (ionizace α zářičem), dnes ne kvůli radiaci.</p>` }
  ]
},

/* ---------- 13. Konstrukce vakuových aparatur ---------- */
{
  id: "vaf13-1", num: "13.1", kind: "Otázka", src: "Skripta B, kap. 5.1; Vakuová technika, dodatek 9.7.1; spoje a těsnění", page: 10,
  title: "Zásady konstrukce aparatury: mezní tlak, netěsnosti, desorpce",
  task: "a) Co ovlivňuje mezní tlak vakuové aparatury? b) Jaká opatření jsou obvykle nutná pro aparatury s mezním tlakem 10⁻² Pa, 10⁻⁴ Pa a 10⁻⁶ Pa?",
  steps: [
    { q: "a) Co určuje mezní tlak aparatury?",
      a: R`<p>$p_\infty=\frac{\sum q}{S_{ef}}$: součet všech proudů plynu, které musí vývěva trvale odčerpat, dělený efektivní čerpací rychlostí. Proudy: <b>netěsnosti</b> (makroskopické díry, svary, spoje), <b>permeace</b> (difúze plynu těsněním a stěnou; He sklem, H₂ kovy), <b>desorpce</b> z vnitřních povrchů (u dobře postavených aparatur hlavní složka), <b>tenze par</b> materiálů a pracovních médií, zpětné proudění z vývěv, plyn z technologického procesu. Čerpací rychlosti jsou stovky až tisíce l/s, ale proudy plynu se mění o mnoho řádů.</p>` },
    { q: "Co je pro 10⁻² Pa obvykle rozhodující?",
      opts: ["Netěsnosti; desorpce se uplatní velmi málo", "Desorpce z ploch, nutné vypékání", "Permeace helia sklem"], ans: 0,
      a: R`<p>10⁻² Pa: stačí běžná pryžová těsnění, rozhodují netěsnosti. 10⁻⁴ Pa: velmi dobré těsnění (Viton), dostatečná čerpací rychlost; u velkých složitých vestaveb už může být nutné odplynění. 10⁻⁶ Pa a níž: kovová těsnění, vypékání 300–350 °C, čisté vývěvy, materiály s malou desorpcí.</p>` },
    { q: "Vyber všechny zásady, které snižují desorpci a dobu čerpání po zavzdušnění.",
      opts: ["Zavzdušňovat suchým dusíkem nebo suchým vzduchem", "Před zavzdušněním ohřát vodou chlazené části nad rosný bod", "Malý a hladký (leštěný) vnitřní povrch, nerez, sklo, keramika", "Zavzdušňovat okolním vlhkým vzduchem", "Velká plocha pórovitých materiálů uvnitř komory"], ans: [0, 1, 2],
      a: R`<p>Plyny připuštěné při zavzdušnění se adsorbují přednostně a částečně zabrání adsorpci vodní páry. Vodou chlazená katoda magnetronu (10 °C) je při 25 °C pod rosným bodem: voda na ní zkondenzuje, proto ji před zavzdušněním ohřát teplou vodou v chladicím okruhu.</p>` },
    { q: "Jaké spoje a těsnění se ve vakuu používají?",
      a: R`<ul><li><b>Rozebíratelné</b>: příruby s pryžovým O-kroužkem (KF/ISO, Perbunan, Viton do ~150–200 °C), pro UHV kovové těsnění (měděný kroužek v CF přírubě, zlato, indium), vypékatelné do 450 °C.</li>
<li><b>Nerozebíratelné</b>: svařování (TIG, elektronovým svazkem, laserem; svar zevnitř, aby nevznikly uzavřené dutiny = virtuální netěsnosti), tvrdé pájení ve vakuu, zátavy sklo–kov (přizpůsobená roztažnost, např. kovar), keramika–kov.</li>
<li><b>Pohyb do vakua</b>: vlnovce (ohebné vakuově těsné spojení, přenos posuvu i rotace, tlumí vibrace), magnetické spojky, ferofluidní průchodky.</li></ul>` }
  ]
},
{
  id: "vaf13-2", num: "13.2", kind: "Výpočet", src: "Zkouška MVAF-D, př. 2",
  title: "Kotel 550 l: mezní tlak s desorpcí a netěsnostmi",
  task: "Kotel o obsahu 550 l je čerpán vývěvou s čerpací rychlostí 1000 l/s přes potrubí s vodivostí 1500 l/s. Celkový desorpční proud plynu z kotle je Q = 2·10⁻¹ Torr·l/s a proud plynu všemi netěsnostmi Q = 55 Pa·l/s. a) Jaký je mezní tlak aparatury? b) Jak dlouho bude trvat vyčerpání kotle z tlaku 1 Pa na 10⁻¹ Pa?",
  given: ["V = 550 l", "S_0 = 1000 l/s", "C = 1500 l/s", "Q_D = 2·10⁻¹ Torr·l/s", "Q_N = 55 Pa·l/s", "p_1 = 1 Pa, p_2 = 10⁻¹ Pa"],
  steps: [
    { q: "Efektivní čerpací rychlost", sym: "S_ef", unit: "l/s", ans: 600,
      hint: "S_ef = S_0 C/(S_0 + C).", tex: R`S_{ef}=\frac{1000\cdot1500}{2500}=600\ \mathrm{l/s}`, why: "" },
    { q: "Desorpční proud v Pa·l/s", sym: "Q_D", unit: "Pa·l/s", ans: 26.66,
      hint: "1 Torr = 133,3 Pa.", tex: R`Q_D=0{,}2\cdot133{,}3=26{,}7\ \mathrm{Pa\,l/s}`, why: "" },
    { q: "Celkový proud plynu", sym: "Q", unit: "Pa·l/s", ans: 81.66,
      hint: "Sečti desorpci a netěsnosti.", tex: R`Q=Q_D+Q_N=26{,}7+55=81{,}7\ \mathrm{Pa\,l/s}`, why: "" },
    { q: "a) Mezní tlak aparatury", sym: "p∞|p_inf", unit: "Pa", ans: 0.1361,
      hint: "p∞ = Q/S_ef.", tex: R`p_\infty=\frac{81{,}7}{600}=0{,}136\ \mathrm{Pa}`, why: "" },
    { q: "b) Lze kotel vyčerpat na 10⁻¹ Pa?",
      opts: ["Ne: mezní tlak 0,136 Pa je vyšší než 0,1 Pa, doba čerpání by byla nekonečná", "Ano, za V/S_ef · ln 10 = 2,1 s", "Ano, za 2,6 s"], ans: 0,
      a: R`<p>$t=\frac{V}{S_{ef}}\ln\frac{p_1-p_\infty}{p_2-p_\infty}$ a pro $p_2\le p_\infty$ je logaritmus nekonečný (záporný argument). Tlak se k 0,136 Pa jen asymptoticky blíží. Zjednodušený vztah $\frac VS\ln\frac{p_1}{p_2}=2{,}1$ s je tady <b>chyba</b>: platí jen pro $p_\infty\ll p_2$.</p>`,
      why: "Na zkoušce vždy nejdřív spočítej p∞ a porovnej s cílovým tlakem." },
    { q: "Navíc: za jak dlouho by se kotel vyčerpal na 0,2 Pa?", sym: "t", unit: "s", ans: 2.387,
      hint: "t = (V/S_ef) ln((p_1 − p∞)/(p_2 − p∞)).", tex: R`t=\frac{550}{600}\ln\frac{1-0{,}136}{0{,}2-0{,}136}=0{,}917\cdot2{,}60=2{,}39\ \mathrm s`, why: "" },
    { q: "Navíc: po utěsnění (jen desorpce) — doba čerpání z 1 Pa na 0,1 Pa", sym: "t_D", unit: "s", ans: 2.608,
      hint: "p∞ = 26,7/600 = 0,0444 Pa, pak přesný vztah.", tex: R`p_\infty=0{,}0444\ \mathrm{Pa},\quad t=0{,}917\ln\frac{1-0{,}0444}{0{,}1-0{,}0444}=0{,}917\cdot2{,}84=2{,}61\ \mathrm s`,
      why: "p∞ není zanedbatelný proti 0,1 Pa, zjednodušený vztah by dal 2,1 s." }
  ],
  tk: [[R`S_{ef}=\frac{S_0C}{S_0+C}`, "T"], [R`p_\infty=\frac{\sum Q}{S_{ef}}`, "T"], [R`t=\frac{V}{S}\ln\frac{p_1-p_\infty}{p_2-p_\infty}`, "T"]]
},
{
  id: "vaf13-3", num: "13.3", kind: "Výpočet", src: "Skripta B, př. 5.2", page: 8,
  title: "Kotel 800 l: potrubí 200 l/s nestačí",
  task: "Kotel o objemu 800 l čerpáme přes potrubí s vodivostí 200 l/s. Jakou čerpací rychlost musí mít vývěva, aby se dosáhlo mezního tlaku 10⁻³ Pa? Uvažuj jen desorpci Q_d = 0,6 Pa·l/s. Jak to vyjde s potrubím 2000 l/s?",
  given: ["V = 800 l", "C = 200 l/s (pak 2000 l/s)", "Q_d = 0,6 Pa·l/s", "p∞ = 10⁻³ Pa"],
  steps: [
    { q: "Potřebná efektivní čerpací rychlost", sym: "S_ef", unit: "l/s", ans: 600,
      hint: "S_ef = Q/p∞.", tex: R`S_{ef}=\frac{0{,}6}{10^{-3}}=600\ \mathrm{l/s}`, why: "Je větší než vodivost potrubí 200 l/s: s tímto potrubím 10⁻³ Pa nedosáhneš žádnou vývěvou." },
    { q: "Jmenovitá čerpací rychlost vývěvy s potrubím C = 2000 l/s", sym: "S_0", unit: "l/s", ans: 857.1,
      hint: "S_0 = S_ef C/(C − S_ef).", tex: R`S_0=\frac{600\cdot2000}{2000-600}=857\ \mathrm{l/s}`,
      why: "S C = 600 l/s by S_0 vyšla nekonečná. Rozumný kompromis je vodivost 1000–2000 l/s." }
  ],
  tk: [[R`S_0=\frac{S_{ef}C}{C-S_{ef}}`, "T"]]
},
{
  id: "vaf13-4", num: "13.4", kind: "Výpočet", src: "Skripta B, př. 5.3", page: 8,
  title: "Desorpce z technicky čistého povrchu",
  task: "Z technicky čistého povrchu je po hodině čerpání desorpční proud asi 10⁻¹ Pa·l·s⁻¹·m⁻². Čerpaný prostor má vnitřní plochu 300 cm². Jakou čerpací rychlost potřebujeme pro tlak 10⁻⁷ Pa? Jak to vyjde, když desorpci odplyněním snížíme o dva řády?",
  given: ["q_D = 10⁻¹ Pa·l·s⁻¹·m⁻²", "A = 300 cm²", "p = 10⁻⁷ Pa"],
  steps: [
    { q: "Desorpční proud z celé plochy", sym: "q", unit: "×10⁻³ Pa·l/s", ans: 3,
      hint: "q = q_D·A, A = 3·10⁻² m².", tex: R`q=10^{-1}\cdot300\cdot10^{-4}=3\cdot10^{-3}\ \mathrm{Pa\,l/s}`, why: "" },
    { q: "Potřebná čerpací rychlost", sym: "S", unit: "×10⁴ l/s", ans: 3,
      hint: "S = q/p.", tex: R`S=\frac{3\cdot10^{-3}}{10^{-7}}=3\cdot10^{4}\ \mathrm{l/s}`, why: "Takovou čerpací rychlost na tak malý prostor nepřipojíš." },
    { q: "Čerpací rychlost po odplynění (desorpce o 2 řády menší)", sym: "S_2", unit: "l/s", ans: 300,
      hint: "q = 3·10⁻⁵ Pa·l/s.", tex: R`S=\frac{3\cdot10^{-5}}{10^{-7}}=300\ \mathrm{l/s}`, why: "Proto se ultravakuové aparatury vypékají." }
  ]
},
{
  id: "vaf13-5", num: "13.5", kind: "Výpočet", src: "Skripta B, př. 5.6", page: 9,
  title: "Permeace plynu těsněním",
  task: "Těsnicí kroužek má průměr průřezu d = 5 mm, délku 1 m a permeační plochu A = 5·10⁻³ m². Permeační konstanty [Torr·l·s⁻¹·mm·m⁻²·atm⁻¹]: Perbunan 2·10⁻², Viton 4·10⁻⁴, silikonová pryž 4·10⁻¹. a) Kolik vzduchu proteče do aparatury? b) Jakou čerpací rychlost potřebujeme pro mezní tlak 10⁻⁴ Pa, je-li dán jen permeací?",
  given: ["A = 5·10⁻³ m²", "tloušťka (dráha) 5 mm", "Δp = 1 atm", "p∞ = 10⁻⁴ Pa"],
  steps: [
    { q: "Permeační proud Perbunanem", sym: "Q_P", unit: "×10⁻³ Pa·l/s", ans: 2.666,
      hint: "Q = P·A/l·Δp v Torr·l/s, pak ×133,3.", tex: R`Q=2\cdot10^{-2}\cdot\frac{5\cdot10^{-3}}{5}\cdot1=2\cdot10^{-5}\ \mathrm{Torr\,l/s}=2{,}67\cdot10^{-3}\ \mathrm{Pa\,l/s}`, why: "" },
    { q: "Potřebná čerpací rychlost pro Perbunan", sym: "S_P", unit: "l/s", ans: 26.66,
      hint: "S = Q/p∞.", tex: R`S=\frac{2{,}67\cdot10^{-3}}{10^{-4}}=26{,}7\ \mathrm{l/s}`, why: "" },
    { q: "Potřebná čerpací rychlost pro Viton", sym: "S_V", unit: "l/s", ans: 0.533,
      hint: "Q_V = 4·10⁻⁴·10⁻³·133,3.", tex: R`Q_V=5{,}33\cdot10^{-5}\ \mathrm{Pa\,l/s},\quad S=0{,}53\ \mathrm{l/s}`, why: "" },
    { q: "Potřebná čerpací rychlost pro silikonovou pryž", sym: "S_S", unit: "l/s", ans: 533.2,
      hint: "Q_S = 4·10⁻¹·10⁻³·133,3.", tex: R`Q_S=5{,}33\cdot10^{-2}\ \mathrm{Pa\,l/s},\quad S=533\ \mathrm{l/s}`,
      why: "Silikonová pryž se pro vysoké vakuum nehodí, Viton je o 3 řády lepší." }
  ],
  tk: [[R`Q=P\frac{A}{l}\Delta p`, "d"]]
},

/* ---------- 14. Výboje v plynu a tenkovrstvé technologie ---------- */
{
  id: "vaf14-1", num: "14.1", kind: "Otázka", src: "Skripta C, kap. 8.1 a 9.1–9.2", page: 30,
  img: "img/paschen.png", w: 951, h: 555,
  title: "Výboje v plynu: emise elektronů, ionizace, Paschenův zákon",
  task: "Příklady využití výbojů v plynu. Mechanismy emise elektronů, ionizace plynu. Paschenův zákon.",
  steps: [
    { q: "Vyber všechny mechanismy emise elektronů z elektrod.",
      opts: ["Termoemise (Richardson-Dushman)", "Sekundární emise po dopadu elektronů", "Emise po dopadu kladných iontů a excitovaných atomů", "Fotoemise", "Tunelová emise (silné pole na hrotech)", "Emise po dopadu neutrin"], ans: [0, 1, 2, 3, 4],
      a: R`<p><b>Termoemise</b>: $I_S=J_{AT}AT^2\exp\left(-\frac{qU_V}{kT}\right)$ (W: $J_{AT}=6\cdot10^5$ A·m⁻²K⁻², výstupní práce 4,54 eV). <b>Sekundární</b>: pružně odražené, nepružně odražené a vlastní sekundární elektrony (pod 20 eV). <b>Ionty a excitované atomy</b> předají i ionizační/excitační energii. <b>Fotoemise</b>: důležitá v první fázi zapálení. <b>Tunelová</b>: na ostrých hranách, velký gradient pole.</p>` },
    { q: "Proč energii z elektrického pole získávají hlavně elektrony?",
      a: R`<p>Elektron má malý srážkový průřez ($\pi r^2$ proti $\pi(2r)^2$ u molekul, 4× menší) a srazí se s prakticky stojícím terčem (molekuly se srážejí jako dva pohybující se, další faktor $\sqrt2$): jeho volná dráha je několikrát delší a na ní nabere víc energie. Při pružné srážce ztratí jen ~0,2 % energie (vodík, u těžších méně). Podmínka ionizace $W_1>W(1+m_1/m_2)$: pro elektron stačí $W_1>W$, pro stejně těžkou částici $2W$. Proto <b>nerovnovážné plazma</b>: horké elektrony (eV), studené těžké částice (stovky K).</p>` },
    { q: "Co říká Paschenův zákon?",
      opts: ["Zápalné napětí výboje je funkcí součinu p·d a má minimum", "Zápalné napětí roste lineárně s tlakem", "Proud výboje je úměrný tlaku", "Ionizace je úměrná teplotě"], ans: 0,
      a: R`<p>$p\cdot d\propto d/\bar l$ je měřítko počtu srážek elektronu mezi elektrodami. Vlevo od minima je srážek málo a na volné dráze je potřeba velké napětí; v minimu je energie z pole využitá optimálně ($d\approx\bar l$); vpravo je srážek moc, energie se ztrácí excitací. Důsledek: <b>izolace malou vzdáleností</b> (temný prostor): při nízkém tlaku výboj mezi blízkými plochami nezapálí. Townsend: lavina $H=e^{\alpha d}-1$, samostatný výboj když $\gamma(e^{\alpha d}-1)=1$.</p>` },
    { q: "Uveď příklady využití výbojů v plynu.",
      a: R`<p>Strojírenství: tvrdé, otěruvzdorné, tribologické vrstvy na nástrojích, povrchové úpravy, mikroobrábění. Elektrotechnika: výroba polovodičů (naprašování, suché leptání, PECVD), senzory, pasivní součástky, vypínače, výbojky. Velkoplošné depozice: zrcadla, displeje, architektonické sklo. Textil: úprava vláken (smáčivost, barvitelnost). Multivrstvy reaktivním magnetronovým naprašováním. Iontové zdroje (Kaufman), iontové a výbojové vývěvy, Penningův vakuoměr.</p>` }
  ]
},
{
  id: "vaf14-2", num: "14.2", kind: "Otázka", src: "Zkouška MVAF-A, ot. 8; skripta C, kap. 9.3", page: 37,
  title: "Katodové naprašování",
  task: "a) Charakterizuj technologii naprašování. b) Jaké jsou její výhody a nevýhody ve srovnání s ostatními technologiemi?",
  steps: [
    { q: "a) Jak naprašování funguje?",
      a: R`<p>Doutnavý výboj v pracovním plynu (obvykle <b>argon</b>) při <b>10⁻²–1 Pa</b>. Kladné ionty z plazmatu dopadají s energií stovek eV na <b>katodu = terč</b> (target) z nanášeného materiálu, předají hybnost mřížce a vyrazí povrchové atomy. Ty letí na substrát (energie jednotky eV) a rostou z nich vrstvy. Argon: inertní a hmotností blízký většině terčů (optimální přenos hybnosti). Jen malá část energie iontů jde na odprášení, zbytek je teplo → terč se musí chladit vodou (napěťové úrovně oddělené „vodními odpory“ v izolačních hadicích).</p>` },
    { q: "Proč nelze naprašovací rychlost diody zvyšovat libovolně tlakem nebo napětím?",
      a: R`<p>Vyšší tlak = víc iontů, ale kratší volná dráha: odprášené atomy se srážejí, ztrácejí energii a směr, kvalita a adheze vrstvy klesá. Vyšší napětí = vyšší energie iontů, ale výtěžnost odprašování při vysokých energiích klesá a vznikají radiační poruchy. Proto <b>zvýšit hustotu plazmatu</b> jinak: triodový systém (žhavená katoda, riziko kontaminace) nebo <b>magnetron</b>.</p>` },
    { q: "Proč se dielektrika naprašují vysokofrekvenčně (RF, 13,56 MHz)?",
      opts: ["Na izolačním terči se při DC nahromadí kladný náboj a zastaví dopad iontů; při RF se v kladné půlperiodě vybije elektrony", "RF má vyšší výkon", "Dielektrika nejsou vodivá pro magnetické pole"], ans: 0,
      a: R`<p>Elektrony jsou mnohem pohyblivější než ionty, takže na kapacitně oddělené elektrodě vznikne <b>záporné předpětí</b> (self-bias) a odprašuje se skoro celou periodu. Odprašovaná elektroda musí mít <b>menší plochu</b> než protielektroda (uzemněné stěny): $U_A/U_B=(F_B/F_A)^n$, n ≤ 4. RF umožní i nižší pracovní tlak.</p>` },
    { q: "b) Výhody a nevýhody naprašování proti napařování a CVD:",
      a: R`<p><b>Výhody</b>: lze nanášet prakticky cokoli (kovy, slitiny se zachováním složení, dielektrika RF, sloučeniny reaktivně v O₂/N₂), vysoká energie dopadajících částic (jednotky eV) → dobrá adheze a hustá vrstva i za nízké teploty substrátu (~300 K), dobrá reprodukovatelnost a řízení rychlosti, velké plochy, multivrstvy, čištění substrátu odprášením.</p>
<p><b>Nevýhody</b>: nižší depoziční rychlost (dioda), drahý terč a jeho malé využití, ohřev a nutné chlazení, zabudování pracovního plynu (Ar) do vrstvy, radiační poškození, horší pokrytí hlubokých struktur než CVD, u reaktivního otrávení terče a oblouky. Naprašování dnes skoro vytlačilo napařování.</p>` }
  ]
},
{
  id: "vaf14-3", num: "14.3", kind: "Otázka", src: "Zkouška MPA-VAF_B, ot. 8; skripta C, kap. 9.3.1; podklady magnetron", page: 38,
  img: "img/magnetron.png", w: 1100, h: 487,
  title: "Magnetronové naprašování proti napařování",
  task: "a) Charakterizuj technologii magnetronového naprašování. b) Jaké jsou její výhody a nevýhody ve srovnání s vakuovým napařováním?",
  steps: [
    { q: "a) Jak magnetron zvýší hustotu plazmatu?",
      kw: ["magnet", "kolm|zkriz|spiral|drah"],
      hint: "Jak jsou orientovaná pole a co to dělá s drahou elektronů?",
      a: R`<p>Za katodou (terčem) jsou permanentní magnety, nad terčem vznikne semitoroidní magnetické pole <b>kolmé na elektrické</b>. Elektrony ve zkříženém poli driftují po spirálách podél „závodní dráhy“, jejich dráha se mnohonásobně prodlouží a plyn ionizují velmi účinně. U povrchu terče je <b>plazma s velkou hustotou</b>, napětí výboje klesne pod 500 V a depoziční rychlost je srovnatelná s napařováním. Vzniká erozní žlábek, terč se využije jen zčásti.</p>` },
    { q: "Jaká je typická energie částic dopadajících na substrát?",
      opts: ["naprašování jednotky eV, napařování asi o řád méně (desetiny eV)", "obě stejně, desetiny eV", "napařování stovky eV"], ans: 0,
      a: R`<p>Při naprašování mají částice dost energie na <b>migraci po povrchu</b> do energeticky výhodných poloh: kompaktní vrstvy s dobrou adhezí i bez ohřevu substrátu. Napařené částice mají tepelnou energii (~0,1–0,3 eV), proto se substráty při napařování ohřívají na několik set °C, jinak vzniká „houbovitá“ struktura.</p>` },
    { q: "b) Výhody a nevýhody magnetronu proti napařování:",
      a: R`<p><b>Výhody magnetronu</b>: velká a reprodukovatelná depoziční rychlost, jednoduchá a spolehlivá konstrukce (průmysl), slitiny a sloučeniny se stejným složením jako terč, reaktivní depozice nitridů a oxidů (pulsní napájení 20–350 kHz proti otrávení terče a obloukům), lepší adheze a hustota vrstev, nízká teplota substrátu, libovolná poloha terče (i shora), velké plochy, multivrstvy; varianty nevyvážený magnetron (víc iontů na substrát), vysokovýkonový.</p>
<p><b>Nevýhody</b>: pracovní tlak 10⁻¹–1 Pa (Ar ve vrstvě, srážky), nehomogenní eroze a malé využití terče, drahé terče, intenzivní chlazení, nutný napájecí zdroj s charakterem proudového zdroje, složitější zařízení než prostý odporový výparník, u napařování zase vyšší čistota vrstev v UHV a velmi vysoké rychlosti (elektronový svazek).</p>` }
  ]
},
{
  id: "vaf14-4", num: "14.4", kind: "Otázka", src: "Zkouška MVAF-D, ot. 7; podklady EBE a CVD/PVD; skripta A, kap. 3.2", page: 43,
  title: "Vakuové napařování",
  task: "a) Charakterizuj technologii napařování. b) Jaké jsou její výhody a nevýhody ve srovnání s ostatními technologiemi? Při jakém tlaku smíš napařovat na substrát vzdálený 30 cm?",
  steps: [
    { q: "a) Princip napařování:",
      a: R`<p>Fyzikální depozice z plynné fáze (PVD): materiál se ve <b>vysokém vakuu</b> ohřeje tak, že se odpařuje (sublimuje), páry letí <b>bez srážek</b> přímočaře k substrátu a kondenzují na něm. Ohřev: odporový (lodička, spirála z W, Mo, Ta), <b>elektronovým svazkem</b> (EBE: elektrony 3–40 kV z vlákna mimo dohled, magnetickým polem stočené na kelímek chlazený vodou, ~85 % energie na teplo, i žáruvzdorné materiály a oxidy), indukční, laserem. Tloušťka se měří krystalovým oscilátorem. Substrát se ohřívá (~300 °C) pro adhezi a hustotu vrstvy.</p>` },
    { q: "Podmínka pro tlak při napařování:",
      opts: ["Střední volná dráha mnohem větší než vzdálenost zdroj–substrát (běžně p ≤ 10⁻³ Pa)", "Tlak alespoň 1 Pa argonu", "Tlak nezáleží"], ans: 0,
      a: R`<p>Částice musí doletět bez srážek (zachová se energie, směr a čistota). Zároveň malý tlak zbytkových plynů omezí jejich zabudování do vrstvy (doba vzniku monovrstvy z plynu musí být dlouhá proti depozici).</p>` },
    { q: "Tlak, při kterém je l̄ (vzduch) 10× větší než vzdálenost 30 cm", sym: "p", unit: "×10⁻³ Pa", ans: 2.2,
      hint: "l̄ = 3 m; p = 6,6·10⁻³ / l̄.", tex: R`p=\frac{6{,}6\cdot10^{-3}}{3}=2{,}2\cdot10^{-3}\ \mathrm{Pa}`, why: "" },
    { q: "b) Výhody a nevýhody napařování:",
      a: R`<p><b>Výhody</b>: jednoduché, levné, velká depoziční rychlost, vysoká čistota (žádný pracovní plyn), malé poškození substrátu, dobře definované, směrové (lift-off).</p>
<p><b>Nevýhody</b>: nízká energie částic (~0,1 eV) → horší adheze a houbovitá struktura, nutný ohřev substrátu; slitiny se rozkládají (frakcionace podle tenze par), sloučeniny se mohou disociovat; obtížné žáruvzdorné materiály (jen EBE); stínění a špatné pokrytí hran a stěn (přímočarý let); nerovnoměrná tloušťka na velkých plochách (kosinový zákon); kontaminace z výparníku; zdroj jen pod substrátem. Proto ho v průmyslu vytlačilo magnetronové naprašování.</p>` }
  ]
},
{
  id: "vaf14-5", num: "14.5", kind: "Otázka", src: "Skripta C, kap. 9.4; podklady CVD/PVD", page: 45,
  title: "Plazmochemie: suché leptání, PECVD, CVD, ALD",
  task: "Plazmochemické procesy: suché leptání a plazmatická depozice z plynné fáze. Srovnej CVD, LPCVD, PECVD a ALD.",
  steps: [
    { q: "Proč plazmochemické reakce probíhají za nízké teploty?",
      a: R`<p>V nerovnovážném plazmatu mají elektrony energii jednotek eV a disociují, excitují a ionizují molekuly. Částice s excitovanými vnitřními stupni volnosti (vibrace, rotace, radikály) jsou chemicky mnohem aktivnější, i když jejich kinetická teplota zůstává nízká. Reakce proto proběhnou za nízké teploty substrátu, nebo vůbec takové, které by jinak neproběhly.</p>` },
    { q: "Hlavní výhoda suchého (plazmatického) leptání proti mokrému:",
      opts: ["Anizotropie: strmé hrany, bez podleptání, velmi malé rozměry struktur", "Je levnější a nepotřebuje vakuum", "Leptá rychleji izotropně"], ans: 0,
      a: R`<p>Zařízení podobné naprašovacímu (planární RF elektrody), místo terče substráty na menší elektrodě se záporným předpětím; reaktivní plyny (fluoridy, chloridy) tvoří těkavé produkty, ionty urychlené kolmo k povrchu dodají směrovost. Mokré procesy v křemíkové technologii prakticky nahradilo.</p>` },
    { q: "Srovnej CVD, LPCVD, PECVD a ALD.",
      a: R`<ul><li><b>CVD</b>: tenká vrstva vzniká heterogenní reakcí adsorbovaných prekurzorů z plynné fáze na povrchu substrátu; vedlejší produkty musí desorbovat.</li>
<li><b>LPCVD</b>: 10–1000 Pa, horkostěnné trubkové reaktory, 425 °C (LTO SiO₂) až 740 °C (Si₃N₄) i nad 800 °C; SiO₂, Si₃N₄, polySi, velké dávky, výborná konformita.</li>
<li><b>PECVD</b>: plazma dodá energii reakcím → nižší teplota při stejné nebo vyšší rychlosti depozice; důležité, když substrát nesmí být dlouho horký (hotové struktury).</li>
<li><b>ALD</b>: reakce rozdělená na samoomezující kroky, prekurzor a reaktant se střídají v pulzech s proplachem; po jedné monovrstvě, přesná tloušťka a dokonalé pokrytí.</li>
<li>Proti tomu <b>PVD</b> = napařování a naprašování (fyzikální odpaření/odprášení).</li></ul>` }
  ]
}

]);
})();

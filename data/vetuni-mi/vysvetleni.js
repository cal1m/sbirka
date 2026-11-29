/* Vysvětlení pro režim Pochopit — jen pro otázky, které mají obrázek se zvýrazněním.
   Spojuje se s otázkou přes id = num. Souřadnice částí jsou v % šířky a výšky obrázku. */
(function () {
const R = String.raw;
window.NAI_EX = [

{
  id: "3.2",
  task: R`Projdi barvení dle Grama krok za krokem a podívej se, která vrstva stěny o výsledku rozhoduje.`,
  idea: R`Výsledek Gramovy reakce je dán <b>silou peptidoglykanu</b> a tím, zda je nad ním vnější membrána: silná vrstva komplex barviva zadrží, tenká ne.`,
  parts: {
    PGP:  { b: [7, 23, 35, 17], c: "p", t: "peptidoglykan 20 nm" },
    TEI:  { b: [8, 18, 34, 26], c: "k", t: "kyselina teichoová" },
    MEMP: { b: [7, 45.5, 35, 5.5], c: "y", t: "cytoplazmatická membrána" },
    LPS:  { b: [58, 17.8, 35, 5.2], c: "r", t: "LPS (O-antigen)" },
    OM:   { b: [58, 22.8, 35, 6.2], c: "r", t: "vnější membrána" },
    PGN:  { b: [58, 33.5, 35, 4.8], c: "p", t: "peptidoglykan 10 nm" },
    MEMN: { b: [58, 45.5, 35, 5.5], c: "y", t: "cytoplazmatická membrána" },
    STEP: { b: [7, 63.5, 86, 15.5], c: "b", t: "postup barvení" },
    RESP: { n: [19, 88], c: "p", t: "G+ modrofialová" },
    RESN: { n: [61, 88], c: "r", t: "G− růžová" }
  },
  steps: [
    { t: "Co v obou stěnách je",
      h: ["PGP", "PGN", "MEMP", "MEMN"],
      x: R`<p>Obě skupiny mají cytoplazmatickou membránu a nad ní <b>peptidoglykan (murein)</b> — síťovitý polymer, který buňku obklopuje a dává jí tvar. Je tvořen polysacharidovými řetězci (N-acetylglukosamin a N-acetylmuramová kyselina) propojenými peptidy; posledním krokem jeho tvorby je <b>transpeptidace</b>, která stěnu zpevní.</p>
<p>Rozdíl je v síle: u G+ asi <b>20 nm</b>, u G− asi <b>10 nm</b>.</p>`,
      m: R`Transpeptidace je cílem betalaktamových antibiotik — proto nefungují na bakterie, které stěnu nemají (mykoplazmata).` },
    { t: "Co má navíc G+ a co G−",
      h: ["TEI", "LPS", "OM"],
      x: R`<p>G+ stěna obsahuje <b>kyselinu teichoovou a lipoteichoovou</b> (řec. teichos = stěna).</p>
<p>G− má nad tenkým peptidoglykanem <b>vnější membránu</b> s <b>lipopolysacharidem (LPS)</b>. Z té vnější membrány vyplývá většina vlastností gramnegativních bakterií:</p>
<ul><li>LPS je endotoxin — po rozpadu buňky spustí zánětlivou odpověď až septický šok;</li>
<li>LPS je zároveň O-antigen, podle kterého se určují séroskupiny a sérovary;</li>
<li>vnější membrána je nepropustná pro část antibiotik a dezinfekcí → přirozená rezistence.</li></ul>`,
      w: R`Proto u G− infekcí tak často čteš „hemoragická septikémie“ a „toxický šok“.` },
    { t: "Postup barvení",
      h: ["STEP"],
      x: R`<p>Krystalová violeť 3 min → <b>moření</b> Lugolovým roztokem 2 min (vznikne nerozpustný komplex barviva s jodem) → odbarvení 95% etanolem → dobarvení zředěným karbolfuchsinem nebo safraninem 20–30 s.</p>
<p>Expresní modifikace (Norris a Swainová) zabere zkušenému pracovníkovi jen 15–20 sekund: barví se preparát ještě teplý ihned po fixaci a odbarvuje se směsí etanolu a acetonu 1:1.</p>`,
      m: R`Zředěný alkohol odbarvuje intenzivněji — pak se odbarvuje jen 10–15 sekund.` },
    { t: "Výsledek a výjimky",
      h: ["RESP", "RESN", "PGP", "PGN"],
      x: R`<p>G+ zadrží komplex v silném peptidoglykanu a zůstane <b>modrofialová</b>. Z G− se komplex vymyje, proto je nutné dobarvení — získá <b>červenou až růžovou</b> barvu.</p>
<p>Některé bakterie reagují podle fyziologického stavu buněk a označují se jako <b>gramlabilní</b> (např. <i>Acinetobacter</i>, který se dá zaměnit za G+ koky). Mykoplazmata se barví slabě gramnegativně, i když jsou geneticky blíž grampozitivním.</p>`,
      r: R`G+ = modrofialová · G− = růžová až červená` }
  ],
  res: R`Rozhodující je síla peptidoglykanu; vnější membrána s LPS dělá z G− bakterií to, čím jsou.`,
  tk: [[R`\text{G}^{+}: \text{PG} \approx 20\ \mathrm{nm},\quad \text{G}^{-}: \text{PG} \approx 10\ \mathrm{nm} + \text{OM}`, "T"]]
},

{
  id: "6.3",
  task: R`Pochop, proč některé bakterie vyrostou jen v zóně hemolýzy kolem stafylokoka a co se v místě styku dvou kultivačních čar děje.`,
  idea: R`Obojí stojí na tom, že <b>stafylokokový betatoxin rozpustí erytrocyty</b>: tím se buď uvolní růstový faktor (satelitní růst), nebo se potencuje hemolýza (CAMP efekt).`,
  parts: {
    ZONA:  { b: [22.5, 23, 5, 57.7], c: "y", t: "zóna hemolýzy" },
    STAF:  { b: [24.3, 24, 1.4, 55.8], c: "b", t: "čára S. aureus" },
    KOLO:  { n: [25, 52], c: "g", t: "satelitní kolonie" },
    MIMO:  { n: [12, 52], c: "r", t: "mimo zónu nic" },
    STAF2: { b: [59, 50.4, 30, 2.7], c: "b", t: "S. aureus (betatoxin)" },
    AKT:   { b: [73.3, 25, 1.4, 53.8], c: "o", t: "A. pleuropneumoniae (Apx)" },
    SIP:   { n: [74, 64], c: "g", t: "potenciace" }
  },
  steps: [
    { t: "Proč samotný krevní agar nestačí",
      h: ["MIMO"],
      x: R`<p><i>Haemophilus</i>, <i>A. pleuropneumoniae</i> biotyp 1, <i>Avibacterium paragallinarum</i>, <i>Taylorella</i> a <i>Francisella</i> si nedokážou vyrobit <b>NAD (faktor V)</b>. V neporušeném krevním agaru je NAD uvnitř erytrocytů, takže je bakteriím nedostupný a kultura nevyroste.</p>
<p>Hemin (faktor X) v půdě naopak je.</p>`,
      m: R`Pomůcka HA-TA-FRA-AVI + A. pleuropneumoniae biotyp 1.` },
    { t: "Dvě cesty, jak faktor uvolnit",
      h: ["STAF", "ZONA"],
      x: R`<p><b>Čokoládový agar:</b> krevní agar se zahřeje alespoň na 85 °C, erytrocyty se rozpadnou a NAD se uvolní do média (barva pak připomíná čokoládu).</p>
<p><b>Satelitní růst:</b> na krevní agar se rozočkuje vzorek a přes něj se inokuluje čára kmene <i>S. aureus</i>, který produkuje <b>betatoxin</b>. Ten rozpustí erytrocyty jen ve svém okolí — a tím vytvoří zónu, kde je NAD k dispozici.</p>` },
    { t: "Jak satelitní růst vypadá",
      h: ["KOLO", "ZONA", "MIMO"],
      x: R`<p>Po 2–3 dnech při 37 °C v mikroaerofilní atmosféře (asi 10 % CO₂) vyrostou <b>velmi drobné tečkovité bezbarvé až nažloutlé kolonie</b>, a to pouze v zóně hemolýzy kolem stafylokokové čáry. Dál od čáry nic neroste.</p>
<p>Typickým znakem kultur hemofilů je zápach po myšině. CAMP fenomén u nich nevzniká a většina netvoří hemolýzu.</p>`,
      r: R`Kolonie jen v zóně hemolýzy = závislost na faktoru V` },
    { t: "CAMP efekt: synergie dvou hemolyzinů",
      h: ["STAF2", "AKT", "SIP"],
      x: R`<p>Dvě kultury se naočkují jako <b>dvě čáry kolmo na sebe</b>. <i>S. aureus</i> dělá kolem své čáry neúplnou hemolýzu, <i>A. pleuropneumoniae</i> úzkou úplnou. V místě styku se obě látky (betatoxin a toxiny Apx) sčítají a vznikne nápadné projasnění.</p>
<p>Pozitivně reaguje i <i>A. equuli</i> ssp. <i>haemolyticus</i>. Stejná geometrie se používá u <b>dekapsulačního testu</b> (hyaluronidáza stafylokoka rozpustí pouzdro streptokoka) a u <b>CAMP testu streptokoků</b> při diagnostice mastitid.</p>`,
      m: R`Apx IV se tvoří jen in vivo, proto se hodí na ELISA monitoring stáda — ve vakcínách není.` }
  ],
  res: R`Satelitní růst = uvolněný NAD · CAMP efekt = sečtení dvou hemolytických látek.`
},

{
  id: "8.2",
  task: R`Nauč se číst TSI agar: čtyři údaje z jedné zkumavky.`,
  idea: R`Glukózy je v médiu málo a laktózy se sacharózou mnoho — proto <b>žlutý sloupec se červenou šikminou</b> znamená „jen glukóza“, kdežto žloutnutí obojího znamená „i laktóza nebo sacharóza“.`,
  parts: {
    ECOLI: { b: [14, 19, 6, 53.5], c: "o", t: "E. coli" },
    SALM:  { b: [37, 19, 6, 53.5], c: "r", t: "Salmonella" },
    YERS:  { b: [60, 19, 6, 53.5], c: "b", t: "Yersinia" },
    KONT:  { b: [83, 19, 6, 53.5], c: "s", t: "kontrola" },
    SIK:   { n: [19, 24], c: "y", t: "šikmina" },
    SLOUP: { n: [16, 45], c: "g", t: "sloupec" },
    H2S:   { n: [40, 50], c: "k", t: "černání = H₂S" },
    PLYN:  { n: [17, 37], c: "t", t: "plyn" }
  },
  steps: [
    { t: "Co je v médiu a jak se očkuje",
      h: ["KONT", "SIK", "SLOUP"],
      x: R`<p>TSI (triple sugar iron, Hajnova půda) obsahuje <b>glukózu, laktózu, sacharózu a železité soli</b>, indikátorem je fenolová červeň — původní barva média je červená. Rozlévá se jako šikmý agar a očkuje se jehlou <b>vpichem do sloupce a čárou na šikminu</b>.</p>
<p>Ve sloupci je prostředí bez kyslíku, na šikmině s kyslíkem — proto se obě části čtou zvlášť.</p>` },
    { t: "Jen glukóza, nebo i laktóza?",
      h: ["SALM", "ECOLI", "SIK"],
      x: R`<p>Zkvašení cukru médium okyselí a zbarví do žluta.</p>
<ul><li><b>Žlutý sloupec, červená šikmina</b> = kultura zkvašuje pouze glukózu. Té je málo, na šikmině se produkty oxidují a barva se vrátí — typicky <b>salmonely</b>.</li>
<li><b>Žlutý sloupec i šikmina</b> = kultura zkvašuje s glukózou i laktózu nebo sacharózu — typicky <b>E. coli</b>.</li></ul>`,
      r: R`Salmonella: G+ L− · E. coli: G+ L+` },
    { t: "Plyn a sirovodík",
      h: ["PLYN", "H2S"],
      x: R`<p><b>Plyn</b> ze štěpení glukózy se projeví bublinami a potrháním sloupce.</p>
<p><b>Sirovodík</b> vzniká odbouráváním aminokyselin s obsahem síry (cysteindesulfhydráza) a se železitými solemi dává černý sirník — <b>černání kolem vpichu</b>.</p>`,
      w: R`Černají i Proteus a Citrobacter, proto je TSI jen orientační a potvrzuje se dál (ureáza, indol, sérologie).` },
    { t: "Yersinie a odlišení Protea",
      h: ["YERS", "SALM"],
      x: R`<p><i>Yersinia enterocolitica</i> fermentuje glukózu <b>bez plynu</b> a laktózu nezkvašuje: žlutý sloupec, červená šikmina, bez bublin a bez černání.</p>
<p><i>Proteus</i> je H₂S + jako salmonela, ale navíc <b>ureáza +</b> (a <i>P. vulgaris</i> tvoří indol). <i>Morganella morganii</i> je ureáza +, ale H₂S −.</p>`,
      r: R`Yersinia: G+ L− plyn− H₂S−` }
  ],
  res: R`E. coli: G+ L+ plyn+ H₂S− · Salmonella: G+ L− plyn+ H₂S+ · Yersinia: G+ L− plyn− H₂S−`,
  tk: [[R`\text{TSI} = \text{glukóza} + \text{laktóza} + \text{plyn} + \mathrm{H_2S}`, "T", "čtyři údaje v jedné zkumavce"]]
},

{
  id: "11.3",
  task: R`Projdi replikační cyklus chlamydií a u každého stádia si všimni odolnosti a metabolické aktivity.`,
  idea: R`Chlamydie střídají dvě formy: <b>odolné infekční ET</b>, které se nemnoží, a <b>zranitelná aktivní RT</b>, která se množí, ale nenakazí další buňku.`,
  parts: {
    ET:   { n: [12, 55.6], c: "g", t: "ET (infekční)" },
    INK:  { n: [26.8, 55.6], c: "y", t: "inkluze" },
    RT:   { n: [42, 55.6], c: "r", t: "RT (aktivní)" },
    MNOZ: { n: [61, 55.6], c: "o", t: "množení RT" },
    ZPET: { n: [80, 55.6], c: "g", t: "zpět na ET" },
    ABER: { n: [61, 87], c: "p", t: "aberantní tělísko" }
  },
  steps: [
    { t: "Elementární tělísko",
      h: ["ET"],
      x: R`<p><b>ET</b> je asi 0,3 µm velké, <b>infekční</b>, extracelulární a metabolicky zdánlivě inaktivní. Jeho povrch tvoří síť proteinů spojených disulfidickými můstky, díky níž je <b>vysoce odolné</b> vůči vnějšímu prostředí.</p>
<p>Právě to odlišuje chlamydie (a koxiely) od rickettsií a anaplazmat: mají odolné extracelulární stádium, takže <b>nepotřebují vektor</b>.</p>` },
    { t: "Vstup do buňky a inkluze",
      h: ["INK"],
      x: R`<p>ET pronikne <b>endocytózou</b> do epiteliální buňky. Po připojení se spustí T3SS, který injikuje efektory zajišťující pohlcení a brzdící apoptózu.</p>
<p>Vznikne <b>inkluze</b> — modifikovaný endozom, který <b>nefúzuje s lysozomy</b>. Retikulární tělíska pak produkují Inc proteiny, které membránu inkluze dál upravují.</p>`,
      m: R`Jméno je od chlamys = plášť: inkluze je ten „plášť“ kolem bakterií.` },
    { t: "Přeměna na RT a množení",
      h: ["RT", "MNOZ"],
      x: R`<p>Za <b>6–8 hodin</b> se ET mění na <b>RT</b>, asi 1 µm velké, metabolicky vysoce aktivní, <b>neinfekční</b> a neodolné. RT se dělí a plní inkluzi.</p>
<p>Chlamydie jsou energetičtí parazité — na rozdíl od rickettsií jsou zcela závislé na ATP hostitelské buňky, které odebírají ATP/ADP translokázou.</p>` },
    { t: "Zpět na ET a lýza buňky",
      h: ["ZPET"],
      x: R`<p>Asi po <b>24 hodinách</b> se RT mění zpět na ET, buňka se lyzuje a infekční ET se uvolní.</p>
<p>Diagnostika: izolace na kuřecích embryích nebo McCoyových buňkách se v praxi nepoužívá — v naprosté většině sérologie (ELISA, reakce vazby komplementu) nebo PCR; přímo lze chlamydie zobrazit imunofluorescenčně nebo barvením dle Giemsy, Giménezem či Macchiavellem.</p>`,
      r: R`ET → (6–8 h) → RT → (24 h) → ET → lýza buňky` },
    { t: "Aberantní tělísko",
      h: ["ABER"],
      x: R`<p>Při nepříznivých podmínkách vznikne <b>aberantní tělísko</b> — velké neaktivní stádium, které je podstatou <b>perzistentních infekcí</b>. Experimentálně ho indukují betalaktamová antibiotika nebo interferon γ.</p>
<p>Chlamydie jsou k betalaktamům citlivé: peptidoglykan je u nich těžko detekovatelný, ale není zcela nepřítomný. Terapie proto trvá několik týdnů (doxycyklin, fluorochinolony).</p>`,
      w: R`Nezaměňuj s mykoplazmaty — ta buněčnou stěnu nemají vůbec, a k betalaktamům jsou proto rezistentní.` }
  ],
  res: R`ET = infekční a odolné, RT = aktivní a zranitelné, aberantní tělísko = perzistence.`
}

];
})();

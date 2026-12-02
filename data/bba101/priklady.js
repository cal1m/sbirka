/* BBA101: příklady k procvičování. Zdroj: ručně psané řešené příklady vyučujícího „Příklady 1–16“ (page = strana PDF).
   Výsledky přepočítané. Symbolická odvození mají kontrolu přes bezrozměrný koeficient (např. J/(mR²) = 0,5), kde to jde.
   Příklad 6 má v podkladech dvě strany, proto je rozdělený na 3.1 a 3.2. g = 9,81 m/s². */
(function () {
const R = String.raw;
const SRC = "Příklady 1–16";
window.MPC = [
  /* ---------- 1 · Kinematika hmotného bodu ---------- */
  {
    id: "p1-1", num: "1.1", kind: "Polohový vektor", page: 1, src: SRC,
    img: "img/1.1.svg", w: 640, h: 360,
    title: "Příklad 1: poloha, velikost a směrové kosiny",
    task: "Pohyb hmotného bodu je popsán polohovým vektorem r = [(2 + 3t) i + 4 j] m. Urči souřadnice polohového vektoru, jeho velikost a směrové kosiny obecně a pro čas t = 5 s.",
    given: ["r = [(2 + 3t) i + 4 j] m", "t = 5 s"],
    steps: [
      { q: "Obecně: velikost |r(t)| a směrové kosiny",
        hint: "|r| = √(r_x² + r_y² + r_z²), cos α = r_x / |r|.",
        tex: R`|\vec r| = \sqrt{(2+3t)^2+4^2} = \sqrt{9t^2+12t+20},\quad \cos\alpha = \frac{2+3t}{\sqrt{9t^2+12t+20}},\quad \cos\beta = \frac{4}{\sqrt{9t^2+12t+20}},\quad \cos\gamma = 0`,
        why: "Bod se pohybuje po přímce y = 4 m rovnoběžné s osou x, r_z = 0." },
      { q: "Souřadnice r_x v čase 5 s", sym: "r_x|x", unit: "m", ans: 17,
        hint: "Dosaď t = 5 s do r_x = 2 + 3t.",
        tex: R`r_x = 2 + 3\cdot5 = 17\ \mathrm{m}`, why: "" },
      { q: "Souřadnice r_y v čase 5 s", sym: "r_y|y", unit: "m", ans: 4,
        hint: "r_y na čase nezávisí.",
        tex: R`r_y = 4\ \mathrm{m},\quad r_z = 0\ \mathrm{m}`, why: "Složka u j je konstantní, u k chybí." },
      { q: "Velikost |r| v čase 5 s", sym: "r|abs_r", unit: "m", ans: 17.46,
        hint: "|r| = √(r_x² + r_y²).",
        tex: R`|\vec r| = \sqrt{17^2+4^2} = \sqrt{305} = 17{,}46\ \mathrm{m}`, why: "" },
      { q: "Úhel α s osou x", sym: "α|alpha", unit: "°", ans: 13.24, tolAbs: 0.2,
        hint: "cos α = r_x / |r|.",
        tex: R`\cos\alpha = \frac{17}{\sqrt{305}} = 0{,}973 \Rightarrow \alpha = 13{,}2^\circ \doteq 13^\circ15'`, why: "" },
      { q: "Úhel β s osou y", sym: "β|beta", unit: "°", ans: 76.76, tolAbs: 0.2,
        hint: "cos β = r_y / |r|.",
        tex: R`\cos\beta = \frac{4}{17{,}46} = 0{,}229 \Rightarrow \beta = 76{,}8^\circ \doteq 76^\circ45'`,
        why: "α + β = 90°, protože vektor leží v rovině xy." },
      { q: "Úhel γ s osou z", sym: "γ|gamma", unit: "°", ans: 90, tolAbs: 0.2,
        hint: "cos γ = r_z / |r|.",
        tex: R`\cos\gamma = \frac{0}{|\vec r|} = 0 \Rightarrow \gamma = 90^\circ`, why: "" }
    ]
  },
  {
    id: "p1-2", num: "1.2", kind: "Okrajové podmínky", page: 2, src: SRC,
    title: "Příklad 2: rychlost a poloha ze zrychlení",
    task: "Pohyb je určen zrychlením a = (2 i + 3 j) m/s². V čase t = 0 je v(0) = 4 i m/s a r(0) = (5 i − 4 j) m. Urči vektor rychlosti v a polohový vektor r.",
    given: ["a = (2 i + 3 j) m/s²", "v(0) = 4 i m/s", "r(0) = (5 i − 4 j) m"],
    steps: [
      { q: "Integrační konstanta v_x0 ve v_x(t) = 2t + v_x0", sym: "v_x0", unit: "m/s", ans: 4,
        hint: "v_x = ∫a_x dt, konstantu urči z v_x(0).",
        tex: R`v_x = \int 2\,dt = 2t + v_{x0},\quad v_x(0) = 4 = 2\cdot0 + v_{x0} \Rightarrow v_{x0} = 4\ \mathrm{m/s}`,
        why: "Okrajová (počáteční) podmínka v čase t = 0 určí konstantu po integraci." },
      { q: "Integrační konstanta v_y0 ve v_y(t) = 3t + v_y0", sym: "v_y0", unit: "m/s", ans: 0, tolAbs: 0.01,
        hint: "v(0) nemá složku j.",
        tex: R`v_y = \int 3\,dt = 3t + v_{y0},\quad 0 = 3\cdot0 + v_{y0} \Rightarrow v_{y0} = 0`,
        why: "" },
      { q: "Integrační konstanta r_x0 v r_x(t) = t² + 4t + r_x0", sym: "r_x0", unit: "m", ans: 5,
        hint: "r_x = ∫v_x dt, konstantu urči z r_x(0).",
        tex: R`r_x = \int (2t+4)\,dt = t^2 + 4t + r_{x0},\quad 5 = 0 + 0 + r_{x0} \Rightarrow r_{x0} = 5\ \mathrm{m}`, why: "" },
      { q: "Integrační konstanta r_y0 v r_y(t) = (3/2)t² + r_y0", sym: "r_y0", unit: "m", ans: -4,
        hint: "r_y = ∫v_y dt, konstantu urči z r_y(0).",
        tex: R`r_y = \int 3t\,dt = \tfrac32 t^2 + r_{y0},\quad -4 = 0 + r_{y0} \Rightarrow r_{y0} = -4\ \mathrm{m}`, why: "" },
      { q: "Zapiš v(t) a r(t)",
        hint: "Dosaď konstanty, z-ová složka je nulová.",
        tex: R`\vec v = \left[(2t+4)\,\vec i + 3t\,\vec j\right]\ \mathrm{m/s},\qquad \vec r = \left[(t^2+4t+5)\,\vec i + \left(\tfrac32 t^2-4\right)\vec j\right]\ \mathrm{m}`,
        why: "Obrácená úloha kinematiky: a → v → r integrací, každá integrace přidá konstantu z okrajových podmínek." }
    ],
    tk: [[R`\vec v = \int \vec a\,dt`, "T"], [R`\vec r = \int \vec v\,dt`, "T"], [R`\vec v = \vec a t + \vec v_0,\quad \vec r = \tfrac12\vec a t^2 + \vec v_0 t + \vec r_0`, "d", "pro a = konst."]]
  },
  {
    id: "p1-3", num: "1.3", kind: "Rovnoměrně zpomalený pohyb", page: 3, src: SRC,
    img: "img/1.3.svg", w: 640, h: 300,
    title: "Příklad 3: úhlové zpomalení kola auta",
    task: "Vypočti úhlové zrychlení (zpoždění) kola auta, které z rychlosti 45 km/h zastaví na trati 25 m dlouhé. Průměr kola je 8 dm. Za jak dlouho se zastaví?",
    given: ["v_0 = 45 km/h", "s = 25 m", "d = 8 dm (r = 0,4 m)"],
    steps: [
      { q: "Počáteční rychlost v_0 v m/s", sym: "v_0", unit: "m/s", ans: 12.5,
        hint: "1 km/h = 1/3,6 m/s.",
        tex: R`v_0 = \frac{45\,000\ \mathrm{m}}{3600\ \mathrm{s}} = 12{,}5\ \mathrm{m/s}`, why: "" },
      { q: "Zpomalení auta a", sym: "a", unit: "m/s²", ans: 3.125,
        hint: "Z v = v_0 − at = 0 vyjádři t a dosaď do s = v_0t − ½at².",
        tex: R`s = v_0\frac{v_0}{a} - \frac a2\frac{v_0^2}{a^2} = \frac{v_0^2}{2a} \Rightarrow a = \frac{v_0^2}{2s} = \frac{12{,}5^2}{2\cdot25} = 3{,}125\ \mathrm{m/s^2}`, why: "" },
      { q: "Doba brzdění t", sym: "t", unit: "s", ans: 4,
        hint: "0 = v_0 − at.",
        tex: R`t = \frac{v_0}{a} = \frac{12{,}5}{3{,}125} = 4\ \mathrm{s}`, why: "" },
      { q: "Počáteční úhlová rychlost kola ω_0", sym: "ω_0|omega_0", unit: "rad/s", ans: 31.25,
        hint: "Kolo se valí bez prokluzu: v = rω.",
        tex: R`\omega_0 = \frac{v_0}{r} = \frac{12{,}5}{0{,}4} = 31{,}25\ \mathrm{rad/s}`, why: "" },
      { q: "Úhlové zpoždění ε", sym: "ε|epsilon", unit: "s⁻²", ans: 7.81,
        hint: "ω = ω_0 − εt = 0.",
        tex: R`\varepsilon = \frac{\omega_0}{t} = \frac{v_0}{rt} = \frac{12{,}5}{0{,}4\cdot4} = 7{,}8\ \mathrm{s^{-2}}`,
        why: "Stejně tak ε = a/r: obvodové zrychlení kola je zpomalení auta." }
    ]
  },

  /* ---------- 2 · Dynamika hmotného bodu ---------- */
  {
    id: "p2-1", num: "2.1", kind: "Tření, extrém", page: 13, src: SRC,
    img: "img/2.1.svg", w: 640, h: 380,
    title: "Příklad 12: úhel tahu pro nejmenší sílu",
    task: "Pod jakým úhlem α je nutné táhnout břemeno, které se přesouvá konstantní rychlostí, aby tažná síla F byla minimální? Součinitel smykového tření je μ.",
    given: ["v = konst.", "μ", "G = mg"],
    steps: [
      { q: "Vyjádři tažnou sílu F(α)",
        hint: "Rozlož F na F_1 = F cos α a F_2 = F sin α. F_2 zmenšuje tlakovou sílu N.",
        a: R`\[F\cos\alpha - \mu N = 0,\quad N = G - F\sin\alpha \Rightarrow F = \frac{\mu G}{\cos\alpha + \mu\sin\alpha}\]`,
        why: "Konstantní rychlost znamená nulovou výslednici: tažná složka se rovná třecí síle." },
      { q: "Podmínka minima dF/dα = 0",
        hint: "Derivuj zlomek: čitatel je konstantní, stačí derivovat jmenovatel.",
        a: R`\[F' = \frac{0 - \mu G(-\sin\alpha + \mu\cos\alpha)}{(\cos\alpha+\mu\sin\alpha)^2} = 0 \Rightarrow -\sin\alpha + \mu\cos\alpha = 0 \Rightarrow \mu = \mathrm{tg}\,\alpha\]`,
        why: "Zlomek je nulový, když je nulový čitatel." },
      { q: "Nejmenší síla F_min",
        hint: "Dosaď μ = tg α do F(α).",
        a: R`\[F_{min} = \frac{\mathrm{tg}\,\alpha\, G\cos\alpha}{\cos^2\alpha+\sin^2\alpha} = G\sin\alpha = \frac{\mu G}{\sqrt{1+\mu^2}}\]`,
        why: "Tento krok v podkladech není, je dopočtený z jejich výsledku μ = tg α." }
    ]
  },

  /* ---------- 3 · Dynamika tuhého tělesa ---------- */
  {
    id: "p3-1", num: "3.1", kind: "Zákon zachování energie", page: 6, src: SRC,
    img: "img/3.1.svg", w: 420, h: 420,
    title: "Příklad 6: jojo (kladka na vlákně)",
    task: "Jojo (homogenní válec, J = ½mr²) se odvíjí z vlákna upevněného ke stropu. Urči zrychlení a jeho středu a tah vlákna T.",
    given: ["J = ½mr²", "v = rω", "h = ½at², v = at"],
    steps: [
      { q: "Napiš zákon zachování energie a vyjádři g pomocí a",
        hint: "Potenciální energie se mění na posuvnou i rotační kinetickou energii.",
        tex: R`mgh = \tfrac12 mv^2 + \tfrac12 J\omega^2 \Rightarrow mg\tfrac12at^2 = \tfrac12 m(at)^2 + \tfrac12\cdot\tfrac12 mr^2\frac{(at)^2}{r^2} \Rightarrow g = a + \tfrac12 a = \tfrac32 a`,
        why: "" },
      { q: "Poměr a/g", sym: "a/g", unit: "–", ans: 0.667,
        hint: "g = (3/2)a.",
        tex: R`a = \tfrac23 g \Rightarrow \frac ag = 0{,}667`, why: "Jojo padá pomaleji než volný pád, část energie jde do rotace." },
      { q: "Tah vlákna T/(mg)", sym: "T/mg|T", unit: "–", ans: 0.333,
        hint: "Pohybová rovnice středu: ma = mg − T.",
        tex: R`T = mg - ma = mg - \tfrac23 mg = \tfrac13 mg \Rightarrow \frac{T}{mg} = 0{,}333`,
        why: "V podkladech je u pohybu nahoru T = 5/3 mg. To by platilo, jen kdyby jojo zrychlovalo nahoru. Při navíjení (jojo stoupá a zpomaluje) míří zrychlení 2/3 g pořád dolů, takže T = mg/3 v obou směrech." }
    ]
  },
  {
    id: "p3-2", num: "3.2", kind: "Valení a smyk", page: 7, src: SRC,
    img: "img/3.2.svg", w: 760, h: 360,
    title: "Příklad 6 (pokračování): valení a smyk",
    task: "a) Válec (m_1, r_1) se valí po vodorovné desce, vlákno z jeho osy vede přes lehkou kladku k závaží m_2, které klesne o h. Urči zrychlení soustavy. b) Válec sjede z výšky h nakloněné roviny jednou valením (rychlost v_1, s třením) a jednou smykem bez tření a bez rotace (v_2). Porovnej rychlosti.",
    given: ["J_1 = ½m_1r_1²", "v = rω", "h = ½at², v = at"],
    steps: [
      { q: "a) Zrychlení soustavy válec + závaží",
        hint: "m_2gh = ½(m_1 + m_2)v² + ½J_1ω², dosaď v² = 2ah.",
        tex: R`m_2gh = \tfrac12(m_1+m_2)v^2 + \tfrac12\cdot\tfrac12 m_1r_1^2\frac{v^2}{r_1^2} = \tfrac12\left(m_2+\tfrac32m_1\right)2ah \Rightarrow a = \frac{m_2\,g}{m_2+\tfrac32 m_1}`,
        why: "Válec se posouvá i otáčí, závaží se jen posouvá. Výsledek a je dopočtený, v podkladech je jen rovnice energie." },
      { q: "b) Valení: v_1² / (gh)", sym: "v_1^2/gh|v1", unit: "–", ans: 1.333,
        hint: "mgh = ½mv² + ½Jω², J = ½mr², ω = v/r.",
        tex: R`mgh = \tfrac12 mv_1^2 + \tfrac14 mv_1^2 = \tfrac34 mv_1^2 \Rightarrow v_1^2 = \tfrac43 gh`,
        why: "Při valení třecí síla nekoná práci (bod dotyku stojí), ale roztáčí válec." },
      { q: "b) Smyk bez tření: v_2² / (gh)", sym: "v_2^2/gh|v2", unit: "–", ans: 2,
        hint: "Žádná rotace: mgh = ½mv².",
        tex: R`mgh = \tfrac12 mv_2^2 \Rightarrow v_2^2 = 2gh`, why: "" },
      { q: "Poměr v_1 / v_2", sym: "v_1/v_2", unit: "–", ans: 0.816,
        hint: "Odmocni poměr v_1² / v_2².",
        tex: R`\frac{v_1}{v_2} = \sqrt{\frac{4/3}{2}} = \sqrt{\tfrac23} = 0{,}816`,
        why: "Valící se válec je dole pomalejší, třetina energie zůstane v rotaci. Válec (J = ½mr²) je předpoklad, podklady tvar tělesa neuvádějí." }
    ],
    tk: [[R`E_k = \tfrac12 mv^2 + \tfrac12 J\omega^2`, "T", "Königova věta"], [R`v = r\omega`, "T"]]
  },
  {
    id: "p3-3", num: "3.3", kind: "Moment setrvačnosti", page: 8, src: SRC,
    img: "img/3.3.svg", w: 640, h: 260,
    title: "Příklad 7: moment setrvačnosti tenké tyče",
    task: "Urči moment setrvačnosti tenké tyče (hmotnost m, délka l, průřez S) vzhledem k ose O_1 kolmé k tyči a procházející jejím středem a k ose O_2 procházející jejím koncem.",
    given: ["m = Sρl", "J = ∫r² dm"],
    steps: [
      { q: "Element hmotnosti dm a integrál pro osu O_1",
        hint: "Element délky dx ve vzdálenosti x od osy, integruj od −l/2 do l/2.",
        tex: R`dm = S\rho\,dx,\quad J_1 = \int_{-l/2}^{l/2} x^2 S\rho\,dx = S\rho\left[\frac{x^3}{3}\right]_{-l/2}^{l/2} = S\rho\left(\frac{l^3}{24}+\frac{l^3}{24}\right)`, why: "" },
      { q: "Koeficient J_1 / (ml²) pro osu středem", sym: "J_1/ml^2|J_1", unit: "–", ans: 0.0833,
        hint: "Sρl = m.",
        tex: R`J_1 = \frac{1}{12}(S\rho l)\,l^2 = \frac{1}{12}ml^2 \Rightarrow \frac{J_1}{ml^2} = 0{,}0833`, why: "" },
      { q: "Koeficient J_2 / (ml²) pro osu koncem (Steinerova věta)", sym: "J_2/ml^2|J_2", unit: "–", ans: 0.333,
        hint: "J_2 = J_1 + ma², a = l/2.",
        tex: R`J_2 = \frac{1}{12}ml^2 + m\left(\frac l2\right)^2 = \left(\frac1{12}+\frac14\right)ml^2 = \frac13 ml^2`, why: "" },
      { q: "Ověř J_2 přímou integrací",
        hint: "Integruj od 0 do l.",
        tex: R`J_2 = \int_0^l x^2 S\rho\,dx = S\rho\frac{l^3}{3} = \frac13 ml^2`,
        why: "Oba postupy musí dát stejný výsledek." }
    ]
  },
  {
    id: "p3-4", num: "3.4", kind: "Moment setrvačnosti", page: 9, src: SRC,
    img: "img/3.4.svg", w: 640, h: 360,
    title: "Příklad 8: moment setrvačnosti válce",
    task: "Urči moment setrvačnosti plného válce (hmotnost m, poloměr R, výška h) vzhledem k jeho ose. Válec rozděl na tenké trubky (v půdorysu prstence).",
    given: ["m = πR²hρ", "J = ∫r² dm"],
    steps: [
      { q: "Element dm tenké trubky",
        hint: "Plocha prstence dS = 2πx·dx, objem dV = dS·h.",
        tex: R`dm = (2\pi x\,dx)\,h\,\rho`, why: "Všechny body tenké trubky mají od osy stejnou vzdálenost x." },
      { q: "Koeficient J / (mR²)", sym: "J/mR^2|J", unit: "–", ans: 0.5,
        hint: "J = ∫_0^R x²·2πxhρ dx.",
        tex: R`J = 2\pi h\rho\int_0^R x^3\,dx = 2\pi h\rho\frac{R^4}{4} = \frac12(\pi R^2h\rho)R^2 = \frac12 mR^2`, why: "" }
    ],
    tk: [[R`J = \int r^2\,dm`, "T"], [R`J_{\text{válec}} = \tfrac12 mR^2`, "T"]]
  },
  {
    id: "p3-5", num: "3.5", kind: "Moment setrvačnosti", page: 10, src: SRC,
    img: "img/3.5.svg", w: 640, h: 440,
    title: "Příklad 9: kruhová deska, osa kolmá k desce",
    task: "Urči moment setrvačnosti kruhové desky (hmotnost m, poloměr R, tloušťka t) vzhledem k ose O_1 procházející středem kolmo k desce. Element volíme jako výsek mezikruží.",
    given: ["m = πR²tρ", "dm = (x dφ)·dx·t·ρ"],
    steps: [
      { q: "Element dm a dvojný integrál",
        hint: "Výsek mezikruží má rozměry x·dφ a dx.",
        tex: R`J = \int r^2 dm = \int_0^{2\pi}\!\!\int_0^R x^2\cdot x\,d\varphi\,dx\,t\rho = \int_0^{2\pi} d\varphi\cdot t\rho\int_0^R x^3\,dx`, why: "Vzdálenost elementu od osy je přímo x." },
      { q: "Úhlový integrál ∫dφ přes celou desku", sym: "I_φ", unit: "rad", ans: 6.283,
        hint: "Celý kruh: φ od 0 do 2π (v podkladech 2·∫_0^π).",
        tex: R`\int_0^{2\pi} d\varphi = 2\left[\varphi\right]_0^{\pi} = 2\pi \doteq 6{,}283`, why: "" },
      { q: "Koeficient J / (mR²)", sym: "J/mR^2|J", unit: "–", ans: 0.5,
        hint: "πR²tρ = m.",
        tex: R`J = 2\pi\,t\rho\frac{R^4}{4} = \frac12(\pi R^2 t\rho)R^2 = \frac12 mR^2`,
        why: "Stejně jako u válce: válec je jen „vysoká“ deska." }
    ]
  },
  {
    id: "p3-6", num: "3.6", kind: "Moment setrvačnosti", page: 11, src: SRC,
    img: "img/3.6.svg", w: 640, h: 440,
    title: "Příklad 10: kruhová deska, osa v rovině desky",
    task: "Urči moment setrvačnosti kruhové desky (m, R, t) vzhledem k ose O_2, která prochází středem a leží v rovině desky.",
    given: ["m = πR²tρ", "dm = (x dφ)·dx·t·ρ"],
    steps: [
      { q: "Vzdálenost elementu od osy a integrál",
        hint: "Element ve vzdálenosti x od středu pod úhlem φ má od osy O_2 vzdálenost r = x cos φ.",
        tex: R`J_2 = \int r^2 dm = 2\int_0^{\pi} x^2\cos^2\varphi\,d\varphi\int_0^R x\,t\rho\,dx`, why: "Poloměr otáčení už není x, ale jeho průmět kolmo na osu." },
      { q: "Integrál ∫_0^π cos²φ dφ", sym: "I_φ", unit: "–", ans: 1.571,
        hint: "cos²φ = ½(1 + cos 2φ).",
        tex: R`\int_0^{\pi}\cos^2\varphi\,d\varphi = \left[\tfrac12\left(\varphi + \tfrac{\sin2\varphi}{2}\right)\right]_0^{\pi} = \frac\pi2 \doteq 1{,}571`, why: "" },
      { q: "Koeficient J_2 / (mR²)", sym: "J_2/mR^2|J_2", unit: "–", ans: 0.25,
        hint: "J_2 = 2·(π/2)·tρ·R⁴/4.",
        tex: R`J_2 = \pi\,t\rho\frac{R^4}{4} = \frac14(\pi R^2t\rho)R^2 = \frac14 mR^2`,
        why: "Kontrola: pro tenkou desku platí J_1 = J_x + J_y = 2J_2, tedy ½mR² = 2·¼mR²." }
    ]
  },
  {
    id: "p3-7", num: "3.7", kind: "Valení, pohybové rovnice", page: 12, src: SRC,
    img: "img/3.7.svg", w: 560, h: 380,
    title: "Příklad 11: válec tažený silou F",
    task: "Popiš pohyb homogenního válce, který se valí bez klouzání po vodorovné rovině x působením síly F v ose. Urči sílu F potřebnou pro zrychlení a_x.",
    given: ["J = ½mr²", "a = rε", "valení bez klouzání"],
    steps: [
      { q: "Napiš pohybové rovnice",
        hint: "Posuvný pohyb ve směru x a y, otáčivý pohyb kolem osy válce (moment dává jen tření T).",
        tex: R`ma_x = F - T,\quad ma_y = G - N = 0,\quad J\varepsilon = rT`,
        why: "Bez tření by se válec nevalil, jen klouzal." },
      { q: "Třecí síla T/(ma_x)", sym: "T/ma|T", unit: "–", ans: 0.5,
        hint: "Dosaď J = ½mr² a ε = a_x/r do Jε = rT.",
        tex: R`\tfrac12 mr^2\frac{a_x}{r} = rT \Rightarrow T = \tfrac12 ma_x`, why: "" },
      { q: "Potřebná síla F/(ma_x)", sym: "F/ma|F", unit: "–", ans: 1.5,
        hint: "Dosaď T do ma_x = F − T.",
        tex: R`ma_x = F - \tfrac12 ma_x \Rightarrow F = \tfrac32 ma_x`,
        why: "Valení „zvyšuje setrvačnost“ válce na 3/2 m." }
    ]
  },

  /* ---------- 4 · Hydromechanika ---------- */
  {
    id: "p4-1", num: "4.1", kind: "Archimédův zákon, práce", page: 14, src: SRC,
    img: "img/4.1.svg", w: 560, h: 420,
    title: "Příklad 13: vytažení dřevěného válce z vody",
    task: "Dřevěný váleček ponořený do 2/3 své výšky vytáhneme z vody. Jakou práci vykonáme? Poloměr válečku je 10 cm, výška 60 cm, hustota dřeva 600 kg/m³. Předpokládej, že hladina vody v nádobě se nemění.",
    given: ["r = 0,1 m", "h = 0,6 m", "ρ_D = 600 kg/m³", "ρ_v = 1000 kg/m³", "g = 9,81 m/s²"],
    steps: [
      { q: "Hloubka ponoru d", sym: "d", unit: "m", ans: 0.4,
        hint: "d = (2/3)h.",
        tex: R`d = \tfrac23\cdot0{,}6 = 0{,}4\ \mathrm{m}`, why: "Tolik se váleček musí zvednout, aby byl celý nad hladinou." },
      { q: "Tíha válečku G", sym: "G", unit: "N", ans: 110.9,
        hint: "G = πr²hρ_D g.",
        tex: R`G = \pi r^2 h\rho_D g = \pi\cdot0{,}1^2\cdot0{,}6\cdot600\cdot9{,}81 = 110{,}9\ \mathrm{N}`, why: "" },
      { q: "Vztlaková síla na začátku F_vz0", sym: "F_vz0|F_vz", unit: "N", ans: 123.3,
        hint: "F_vz = πr²dρ_v g.",
        tex: R`F_{vz0} = \pi r^2 d\rho_v g = \pi\cdot0{,}01\cdot0{,}4\cdot1000\cdot9{,}81 = 123{,}3\ \mathrm{N}`,
        why: "Na začátku je vztlak větší než tíha: váleček je potřeba nejdřív držet dole, síla F je zpočátku záporná." },
      { q: "Práce proti tíze W_G", sym: "W_G", unit: "J", ans: 44.38,
        hint: "Tíha je konstantní, W_G = G·d.",
        tex: R`W_G = Gd = 110{,}9\cdot0{,}4 = 44{,}4\ \mathrm{J}`, why: "" },
      { q: "Práce vztlakové síly W_vz", sym: "W_vz", unit: "J", ans: 24.66,
        hint: "Vztlak klesá lineárně z F_vz0 na 0: W_vz = ∫ πr²(d − y)ρ_v g dy.",
        tex: R`W_{vz} = \int_0^d \pi r^2(d-y)\rho_v g\,dy = \tfrac12 F_{vz0}\,d = \tfrac12\cdot123{,}3\cdot0{,}4 = 24{,}7\ \mathrm{J}`, why: "" },
      { q: "Vykonaná práce W", sym: "W", unit: "J", ans: 19.72, alt: [20.1],
        hint: "W = ∫(G − F_vz) dy = W_G − W_vz.",
        tex: R`W = \int_0^{d}(G - F_{vz})\,dy = \pi r^2 h^2 g\,\tfrac23\left(\rho_D - \tfrac13\rho_v\right) = 0{,}0314\cdot0{,}36\cdot9{,}81\cdot\tfrac23\cdot266{,}7 = 19{,}7\ \mathrm{J}`,
        why: "V podkladech je W ≐ 20,1 J. Tato hodnota odpovídá g = 10 m/s², s g = 9,81 m/s² vychází 19,7 J. Přijímají se obě." }
    ]
  },
  {
    id: "p4-2", num: "4.2", kind: "Torricelli, vodorovný vrh", page: 15, src: SRC,
    img: "img/4.2.svg", w: 600, h: 460,
    title: "Příklad 14: nádoba se dvěma otvory",
    task: "Ve svislé stěně nádoby s vodou jsou nad sebou dva otvory ve výškách h_1 a h_2 ode dna. Jak vysoko musí být voda v nádobě, aby z obou otvorů stříkala voda na vodorovnou rovinu dna do téhož místa?",
    given: ["h_1, h_2 (výšky otvorů)", "h = hloubka horního otvoru pod hladinou"],
    steps: [
      { q: "Výtokové rychlosti v_1 a v_2",
        hint: "Bernoulliho rovnice: hρg = ½ρv² (Torricelli).",
        a: R`\[h\rho g = \tfrac12\rho v^2 \Rightarrow v = \sqrt{2gh},\quad v_1 = \sqrt{2g(h_2-h_1+h)},\quad v_2 = \sqrt{2gh}\]`, why: "" },
      { q: "Dolet vodorovného vrhu z výšky H",
        hint: "x = vt, y = H − ½gt², dopad y = 0.",
        a: R`\[y = H - \tfrac12 g\frac{x^2}{v^2} = 0 \Rightarrow x_1^2 = \frac{2h_1v_1^2}{g},\quad x_2^2 = \frac{2h_2v_2^2}{g}\]`,
        why: "Proud vody je parabola vodorovného vrhu." },
      { q: "Podmínka x_1 = x_2 a výška hladiny",
        hint: "Dosaď v_1², v_2² do x_1² = x_2².",
        a: R`\[h_1\cdot2g(h_2-h_1+h) = h_2\cdot2gh \Rightarrow h_1h_2 - h_1^2 + h_1h = h_2h \Rightarrow h = h_1,\quad H = h_2 + h_1\]`,
        why: "Hladina musí být ve výšce h_1 + h_2 ode dna (horní otvor je pod hladinou tak hluboko, jak vysoko je dolní otvor nade dnem)." }
    ]
  },

  /* ---------- 5 · Kmity ---------- */
  {
    id: "p5-1", num: "5.1", kind: "Matematické kyvadlo", page: 4, src: SRC,
    img: "img/5.1.svg", w: 480, h: 460,
    title: "Příklad 4: matematické kyvadlo ze zákona zachování energie",
    task: "Odvoď pohybovou rovnici a dobu kmitu matematického kyvadla (bod o hmotnosti m na vlákně délky l) ze zákona zachování energie.",
    given: ["ds = l dφ", "v = lφ'", "y = l − l cos φ"],
    steps: [
      { q: "Celková energie kyvadla",
        hint: "E_k = ½mv², E_p = mgy.",
        a: R`\[E_c = \tfrac12 ml^2(\varphi')^2 + mgl - mgl\cos\varphi = \mathrm{konst.}\]`, why: "" },
      { q: "Derivace podle času",
        hint: "((φ')²)' = 2φ'φ'', vyděl ml²φ'.",
        a: R`\[ml^2\varphi'\varphi'' + mgl\sin\varphi\cdot\varphi' = 0 \Rightarrow \varphi'' + \frac gl\sin\varphi = 0\]`, why: "Derivace konstanty je nula." },
      { q: "Malé výchylky a doba kmitu",
        hint: "Pro φ < 5° je sin φ ≐ φ.",
        a: R`\[\varphi'' + \omega^2\varphi = 0,\quad \omega^2 = \frac gl,\quad \omega = \frac{2\pi}{T} \Rightarrow T = 2\pi\sqrt{\frac lg}\]`,
        why: "Rovnice volných harmonických kmitů, řešení y = A sin(ωt + φ_0). Doba kmitu nezávisí na hmotnosti ani na amplitudě." }
    ],
    tk: [[R`\varphi'' + \omega^2\varphi = 0`, "T"], [R`T = 2\pi\sqrt{l/g}`, "T"]]
  },
  {
    id: "p5-2", num: "5.2", kind: "Matematické kyvadlo", page: 5, src: SRC,
    img: "img/5.1.svg", w: 480, h: 460,
    title: "Příklad 5: matematické kyvadlo z II. pohybové rovnice",
    task: "Odvoď pohybovou rovnici matematického kyvadla pomocí II. pohybové rovnice M = db/dt.",
    given: ["M = r × F", "b = r × p = r × mv", "ω = φ'"],
    steps: [
      { q: "Moment síly a moment hybnosti",
        hint: "Moment má jen tečná složka tíhy, vlákno je kolmé na rychlost.",
        a: R`\[|\vec M| = -l\,mg\sin\varphi,\qquad |\vec b| = l\cdot mv = l\cdot m\omega l = ml^2\omega\]`,
        why: "Znaménko minus: moment vrací kyvadlo do rovnovážné polohy." },
      { q: "Pohybová rovnice a doba kmitu",
        hint: "M = db/dt, ω = φ', vyděl ml².",
        a: R`\[-lmg\sin\varphi = \frac{d(ml^2\varphi')}{dt} \Rightarrow \varphi'' + \frac gl\varphi = 0 \Rightarrow T = 2\pi\sqrt{\frac lg}\]`,
        why: "Stejný výsledek jako z energie (příklad 4), pro sin φ ≐ φ." }
    ],
    tk: [[R`\vec M = \frac{d\vec b}{dt}`, "T", "II. pohybová rovnice"]]
  },
  {
    id: "p5-3", num: "5.3", kind: "Harmonický kmit", page: 16, src: SRC,
    img: "img/5.3.svg", w: 640, h: 320,
    title: "Příklad 15: rovnice kmitavého pohybu",
    task: "Napiš rovnici kmitavého pohybu hmotného bodu, jestliže maximální zrychlení je a_max = 50 cm/s² a perioda kmitů T = 2 s. Vzdálenost kmitajícího bodu od rovnovážné polohy je v čase t = 0 rovna 2,5 cm.",
    given: ["a_max = 50 cm/s²", "T = 2 s", "y(0) = 2,5 cm"],
    steps: [
      { q: "Úhlová frekvence ω", sym: "ω|omega", unit: "s⁻¹", ans: 3.142,
        hint: "ω = 2π / T.",
        tex: R`\omega = \frac{2\pi}{T} = \frac{2\pi}{2} = \pi\ \mathrm{s^{-1}}`, why: "" },
      { q: "Amplituda A", sym: "A", unit: "×10⁻² m", ans: 5.07, alt: [5],
        hint: "a = −ω²A sin(ωt + φ), takže a_max = ω²A.",
        tex: R`A = \frac{a_{max}}{\omega^2} = \frac{0{,}5}{\pi^2} = 0{,}0507\ \mathrm{m} \doteq 5\cdot10^{-2}\ \mathrm{m}`, why: "" },
      { q: "Počáteční fáze φ", sym: "φ|phi", unit: "rad", ans: 0.524, alt: [0.516],
        hint: "y(0) = A sin φ.",
        tex: R`\sin\varphi = \frac{y(0)}{A} = \frac{2{,}5\cdot10^{-2}}{5\cdot10^{-2}} = \frac12 \Rightarrow \varphi = 30^\circ = \frac\pi6`,
        why: "S nezaokrouhlenou A = 5,07 cm vyjde φ = 0,516 rad, přijímají se obě hodnoty." },
      { q: "Zapiš rovnici výchylky y(t)",
        hint: "y = A sin(ωt + φ).",
        tex: R`y = 5\cdot10^{-2}\,\mathrm{m}\cdot\sin\left(\pi\,\mathrm{s^{-1}}\,t + \frac\pi6\right)`, why: "" }
    ]
  },
  {
    id: "p5-4", num: "5.4", kind: "Harmonický kmit", page: 17, src: SRC,
    img: "img/5.4.svg", w: 640, h: 320,
    title: "Příklad 16: kdy je výchylka polovinou amplitudy",
    task: "Těleso koná harmonický pohyb, doba periody je T = 6 s, počáteční fáze je 0. Za jak dlouho od počátku pohybu je výchylka z rovnovážné polohy rovna polovině amplitudy?",
    given: ["T = 6 s", "φ = 0", "y(t_x) = A/2"],
    steps: [
      { q: "Úhlová frekvence ω", sym: "ω|omega", unit: "s⁻¹", ans: 1.047,
        hint: "ω = 2π / T.",
        tex: R`\omega = \frac{2\pi}{6} = \frac\pi3\ \mathrm{s^{-1}} \doteq 1{,}047\ \mathrm{s^{-1}}`, why: "" },
      { q: "Čas t_x", sym: "t_x|t", unit: "s", ans: 0.5,
        hint: "½A = A sin(ωt_x), sin(π/6) = ½.",
        tex: R`\tfrac12 = \sin\left(\frac\pi3 t_x\right) = \sin\frac\pi6 \Rightarrow \frac\pi3 t_x = \frac\pi6 \Rightarrow t_x = \tfrac12\ \mathrm{s}`,
        why: "Je to první okamžik. Výchylka je A/2 znovu v čase T/2 − t_x = 2,5 s, kdy bod jde zpět." }
    ],
    tk: [[R`y = A\sin(\omega t + \varphi)`, "T"], [R`\omega = \frac{2\pi}{T}`, "T"]]
  }
];
})();

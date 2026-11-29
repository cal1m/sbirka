/* BBA101: vysvětlení pro režim Pochopit (příklady se schématem). Spojuje se s příkladem přes id = num.
   Souřadnice částí jsou v % šířky a výšky obrázku (obrázky jsou SVG v img/). */
(function () {
const R = String.raw;
window.NAI_EX = [
  {
    id: "1.1",
    idea: R`Polohový vektor rozložíme do složek; velikost je délka vektoru a směrové kosiny jsou podíly složek a velikosti.`,
    parts: {
      TRAJ: { b: [16.6, 46.7, 77.9, 6.6], c: "r", t: "trajektorie" },
      RV: { a: [[9.4, 83.3], [81.1, 50.0]], c: "b", t: "r(5 s)" },
      RX: { a: [[9.4, 83.3], [81.1, 83.3]], c: "o", t: "složka x" },
      RY: { a: [[81.1, 83.3], [81.1, 50.0]], c: "g", t: "složka y" },
      AL: { n: [18.8, 80.0], c: "p", t: "α" },
      P5: { n: [81.1, 50.0], c: "k", t: "t = 5 s" }
    },
    steps: [
      { t: "Souřadnice", h: ["RX", "RY", "TRAJ", "P5"],
        x: R`<p>Složky polohového vektoru jsou souřadnice bodu. Složka $y$ je stále 4 m, bod se tedy pohybuje po přímce $y = 4$ m.</p>`,
        g: [R`\vec r = r_x\vec i + r_y\vec j + r_z\vec k`],
        eq: [R`r_x = 2+3\cdot5 = 17\ \mathrm{m},\quad r_y = 4\ \mathrm{m},\quad r_z = 0`],
        r: R`$r_x = 17$ m, $r_y = 4$ m` },
      { t: "Velikost", h: ["RV"],
        x: R`<p>Velikost je délka šipky z počátku do bodu (Pythagorova věta).</p>`,
        g: [R`|\vec r| = \sqrt{r_x^2+r_y^2+r_z^2}`],
        eq: [R`|\vec r| = \sqrt{9t^2+12t+20} = \sqrt{305} = 17{,}46\ \mathrm{m}`],
        r: R`$|\vec r| = 17{,}46$ m` },
      { t: "Směrové kosiny", h: ["AL", "RV", "RX"],
        x: R`<p>Kosinus úhlu mezi vektorem a osou je podíl příslušné složky a velikosti.</p>`,
        g: [R`\cos\alpha = \frac{r_x}{|\vec r|},\ \cos\beta = \frac{r_y}{|\vec r|},\ \cos\gamma = \frac{r_z}{|\vec r|}`],
        eq: [R`\cos\alpha = 0{,}973\Rightarrow\alpha = 13{,}2^\circ,\quad \cos\beta = 0{,}229\Rightarrow\beta = 76{,}8^\circ,\quad \gamma = 90^\circ`],
        r: R`$\alpha = 13{,}2°$, $\beta = 76{,}8°$, $\gamma = 90°$`,
        m: R`$\cos^2\alpha+\cos^2\beta+\cos^2\gamma = 1$` }
    ],
    res: R`$|\vec r(5)| = 17{,}46$ m, $\alpha = 13{,}2°$, $\beta = 76{,}8°$, $\gamma = 90°$`,
    tk: [[R`|\vec r| = \sqrt{r_x^2+r_y^2+r_z^2}`, "T"], [R`\cos\alpha = \frac{r_x}{|\vec r|}`, "T"]]
  },
  {
    id: "1.3",
    idea: R`Auto brzdí rovnoměrně zpomaleně; kolo se valí bez prokluzu, takže úhlové veličiny dostaneme dělením poloměrem.`,
    parts: {
      W1: { b: [10.6, 39.3, 16.3, 34.7], c: "b", t: "kolo" },
      V0: { a: [[18.8, 31.7], [35.9, 31.7]], c: "r", t: "v₀" },
      OM: { n: [11.7, 41.7], c: "g", t: "ω₀" },
      S: { a: [[18.8, 87.3], [81.2, 87.3]], c: "o", t: "s = 25 m" },
      W2: { b: [73.1, 39.3, 16.3, 34.7], c: "p", t: "stop" }
    },
    steps: [
      { t: "Zpomalení auta", h: ["V0", "S"],
        x: R`<p>Z rychlosti $v_0 = 12{,}5$ m/s zastaví na dráze 25 m. Z $v = v_0 - at = 0$ vyjádříme čas a dosadíme do dráhy.</p>`,
        g: [R`s = v_0t - \tfrac12at^2,\quad v = v_0 - at`],
        eq: [R`a = \frac{v_0^2}{2s} = \frac{12{,}5^2}{50} = 3{,}125\ \mathrm{m/s^2}`],
        r: R`$a = 3{,}125$ m/s²` },
      { t: "Doba brzdění", h: ["W1", "W2"],
        x: R`<p>Auto stojí, když $v = 0$.</p>`,
        eq: [R`t = \frac{v_0}{a} = 4\ \mathrm{s}`],
        r: R`$t = 4$ s` },
      { t: "Úhlové zpoždění kola", h: ["W1", "OM"],
        x: R`<p>Bod na obvodu kola má rychlost $v = r\omega$. Kolo i úhlová rychlost se zastaví za stejný čas.</p>`,
        g: [R`\omega = \omega_0 - \varepsilon t,\quad v = r\omega`],
        eq: [R`\omega_0 = \frac{12{,}5}{0{,}4} = 31{,}25\ \mathrm{rad/s},\quad \varepsilon = \frac{\omega_0}{t} = 7{,}8\ \mathrm{s^{-2}}`],
        r: R`$\varepsilon = 7{,}8$ s⁻²`,
        w: R`Do $v = r\omega$ patří poloměr (0,4 m), ne průměr.` }
    ],
    res: R`$t = 4$ s, $\varepsilon = 7{,}8$ s⁻²`,
    tk: [[R`s = \frac{v_0^2}{2a}`, "d"], [R`\varepsilon = \frac{a}{r}`, "T"]]
  },
  {
    id: "2.1",
    idea: R`Šikmý tah zmenší přítlačnou sílu a tím i tření; optimum najdeme derivací $F(\alpha)$.`,
    parts: {
      BL: { b: [28.1, 47.4, 31.3, 31.5], c: "s", t: "břemeno" },
      F: { a: [[43.8, 47.4], [75.0, 21.1]], c: "r", t: "F" },
      F1: { a: [[43.8, 47.4], [73.4, 47.4]], c: "b", t: "F₁" },
      F2: { a: [[43.8, 47.4], [43.8, 23.7]], c: "g", t: "F₂" },
      G: { a: [[46.9, 63.2], [46.9, 90.8]], c: "k", t: "G" },
      N: { a: [[35.9, 78.9], [35.9, 56.6]], c: "t", t: "N" },
      FT: { a: [[28.9, 76.8], [14.8, 76.8]], c: "o", t: "Fₜ (tření)" },
      AL: { n: [53.9, 43.4], c: "p", t: "α" }
    },
    steps: [
      { t: "Rozklad tažné síly", h: ["F", "F1", "F2", "AL"],
        x: R`<p>Vodorovná složka táhne, svislá složka nadlehčuje břemeno.</p>`,
        g: [R`F_1 = F\cos\alpha,\quad F_2 = F\sin\alpha`] },
      { t: "Rovnováha sil", h: ["F1", "FT", "N", "G"],
        x: R`<p>Při konstantní rychlosti je výslednice nulová. Tlaková síla na podložku je $N = G - F\sin\alpha$.</p>`,
        eq: [R`F\cos\alpha - \mu(G - F\sin\alpha) = 0 \Rightarrow F = \frac{\mu G}{\cos\alpha+\mu\sin\alpha}`] },
      { t: "Minimum síly", h: ["F", "AL"],
        x: R`<p>$F$ je nejmenší, když je jmenovatel největší: $dF/d\alpha = 0$.</p>`,
        eq: [R`-\sin\alpha + \mu\cos\alpha = 0 \Rightarrow \mu = \mathrm{tg}\,\alpha`],
        r: R`$\mathrm{tg}\,\alpha = \mu$, $F_{min} = G\sin\alpha$`,
        m: R`Stejný vztah $\mu = \mathrm{tg}\,\alpha$ slouží k měření součinitele tření na nakloněné rovině.` }
    ],
    res: R`$\mathrm{tg}\,\alpha = \mu$`,
    tk: [[R`F_t = \mu N`, "T"], [R`\frac{dF}{d\alpha} = 0`, "d", "podmínka extrému"]]
  },
  {
    id: "3.1",
    idea: R`Potenciální energie jojo se dělí mezi posuvný a otáčivý pohyb; z energie plyne zrychlení, z pohybové rovnice tah vlákna.`,
    parts: {
      STR: { b: [32.9, 7.1, 5.7, 47.7], c: "s", t: "vlákno" },
      T: { a: [[35.7, 45.2], [35.7, 26.2]], c: "r", t: "T" },
      DISK: { b: [35.7, 38.1, 33.3, 33.3], c: "b", t: "jojo J = ½mr²" },
      G: { a: [[56.0, 54.8], [56.0, 82.1]], c: "k", t: "mg" },
      A: { a: [[78.6, 47.6], [78.6, 71.4]], c: "g", t: "a" },
      OM: { n: [65.5, 44.0], c: "o", t: "ω = v/r" },
      H: { b: [89.3, 54.8, 5.9, 40.4], c: "p", t: "h" }
    },
    steps: [
      { t: "Zákon zachování energie", h: ["DISK", "H", "OM"],
        x: R`<p>Na dráze $h$ se úbytek potenciální energie mění na $\tfrac12mv^2 + \tfrac12J\omega^2$. Vlákno se odvíjí bez klouzání: $v = r\omega$.</p>`,
        g: [R`mgh = \tfrac12mv^2 + \tfrac12J\omega^2`],
        eq: [R`mg\tfrac12at^2 = \tfrac12m(at)^2 + \tfrac14m(at)^2 \Rightarrow g = \tfrac32a`] },
      { t: "Zrychlení", h: ["A"],
        eq: [R`a = \tfrac23 g`],
        r: R`$a/g = 0{,}667$` },
      { t: "Tah vlákna", h: ["T", "G"],
        x: R`<p>Pohybová rovnice středu: $ma = mg - T$.</p>`,
        eq: [R`T = m(g-a) = \tfrac13mg`],
        r: R`$T/(mg) = 0{,}333$`,
        w: R`Při stoupání jojo zpomaluje, zrychlení míří stále dolů a tah je zase $mg/3$. Hodnota $5/3\,mg$ z podkladů by platila jen při zrychlování nahoru.` }
    ],
    res: R`$a = \tfrac23g$, $T = \tfrac13mg$`,
    tk: [[R`mgh = \tfrac12mv^2 + \tfrac12J\omega^2`, "T"], [R`J_{\text{válec}} = \tfrac12mr^2`, "T"]]
  },
  {
    id: "3.3",
    idea: R`Tyč rozdělíme na elementy $dm = S\rho\,dx$ a sečteme $x^2dm$; pro osu koncem stačí Steinerova věta.`,
    parts: {
      ROD: { b: [12.5, 42.3, 75.0, 15.4], c: "s", t: "tyč m, l" },
      O1: { a: [[50.0, 86.5], [50.0, 17.3]], c: "b", t: "O₁" },
      O2: { a: [[12.5, 86.5], [12.5, 17.3]], c: "r", t: "O₂" },
      DX: { b: [68.8, 41.5, 3.1, 17.0], c: "g", t: "dm = Sρ dx" },
      X: { a: [[50.0, 71.2], [68.8, 71.2]], c: "o", t: "x" }
    },
    steps: [
      { t: "Element tyče", h: ["DX", "X", "O1"],
        x: R`<p>Element délky $dx$ ve vzdálenosti $x$ od osy má hmotnost $dm = S\rho\,dx$.</p>`,
        g: [R`J = \int r^2\,dm`] },
      { t: "Osa středem", h: ["ROD", "O1"],
        eq: [R`J_1 = \int_{-l/2}^{l/2}x^2S\rho\,dx = S\rho\frac{l^3}{12} = \frac1{12}ml^2`],
        r: R`$J_1 = \tfrac1{12}ml^2$` },
      { t: "Osa koncem", h: ["O2", "O1"],
        x: R`<p>Osa $O_2$ je rovnoběžná s osou $O_1$ těžištěm ve vzdálenosti $a = l/2$.</p>`,
        g: [R`J_2 = J_1 + ma^2`],
        eq: [R`J_2 = \frac1{12}ml^2 + \frac14ml^2 = \frac13ml^2`],
        r: R`$J_2 = \tfrac13ml^2$`,
        w: R`Steinerova věta platí jen od osy procházející těžištěm.` }
    ],
    res: R`$J_1 = \tfrac1{12}ml^2$, $J_2 = \tfrac13ml^2$`,
    tk: [[R`J = \int r^2\,dm`, "T"], [R`J' = J_T + ma^2`, "T", "Steinerova věta"]]
  },
  {
    id: "3.7",
    idea: R`Valení = posuvný pohyb těžiště + otáčení; otáčí jen třecí síla v bodě dotyku a vazba $a = r\varepsilon$ spojí obě rovnice.`,
    parts: {
      CYL: { b: [32.1, 26.3, 35.8, 52.6], c: "s", t: "válec m, r" },
      F: { a: [[21.4, 52.6], [48.9, 52.6]], c: "r", t: "F" },
      T: { a: [[50.0, 77.1], [28.6, 77.1]], c: "o", t: "T (tření)" },
      N: { a: [[52.7, 78.9], [52.7, 18.4]], c: "g", t: "N" },
      G: { a: [[47.9, 54.2], [47.9, 96.1]], c: "k", t: "G" },
      EPS: { n: [65.2, 36.8], c: "b", t: "ε = aₓ/r" },
      AX: { a: [[71.4, 63.2], [85.7, 63.2]], c: "s", t: "aₓ" },
      CT: { n: [50.0, 78.9], c: "y", t: "dotyk" }
    },
    steps: [
      { t: "Síly na válec", h: ["F", "T", "N", "G"],
        x: R`<p>Ve směru $y$ se válec nepohybuje, $N = G$. Ve směru $x$ táhne $F$ a brzdí tření $T$.</p>`,
        eq: [R`ma_x = F - T,\quad 0 = G - N`] },
      { t: "Otáčení", h: ["T", "EPS", "CT"],
        x: R`<p>$F$ a $G$ působí v ose, moment vzhledem k ose má jen tření $T$ na rameni $r$.</p>`,
        g: [R`J\varepsilon = rT,\quad \varepsilon = \frac{a_x}{r}`],
        eq: [R`\tfrac12mr^2\frac{a_x}{r} = rT \Rightarrow T = \tfrac12ma_x`] },
      { t: "Potřebná síla", h: ["F", "AX"],
        eq: [R`ma_x = F - \tfrac12ma_x \Rightarrow F = \tfrac32ma_x`],
        r: R`$F = \tfrac32ma_x$` }
    ],
    res: R`$T = \tfrac12ma_x$, $F = \tfrac32ma_x$`,
    tk: [[R`M = J\varepsilon`, "T"], [R`a = r\varepsilon`, "T"]]
  },
  {
    id: "4.1",
    idea: R`Síla potřebná k tahu je tíha minus vztlak; vztlak klesá lineárně s vytahováním, proto práci spočítáme integrálem.`,
    parts: {
      CYL: { b: [44.6, 28.6, 10.8, 57.1], c: "s", t: "váleček r, h" },
      SUB: { b: [44.6, 47.6, 10.8, 38.1], c: "b", t: "ponořená část" },
      F: { a: [[50.0, 28.6], [50.0, 8.3]], c: "r", t: "F" },
      G: { a: [[50.0, 57.1], [50.0, 81.0]], c: "k", t: "G" },
      D: { b: [60.5, 47.6, 3.8, 38.1], c: "p", t: "d" },
      WAT: { b: [11.1, 47.6, 77.8, 45.3], c: "t", t: "voda" }
    },
    steps: [
      { t: "Ponořená část", h: ["SUB", "D"],
        x: R`<p>Ponořené jsou 2/3 výšky, váleček musíme zvednout o $d = 0{,}4$ m.</p>`,
        r: R`$d = 0{,}4$ m` },
      { t: "Tíha a vztlak", h: ["G", "F", "WAT", "SUB"],
        x: R`<p>Tíha je stálá, vztlak je úměrný ponořenému objemu (Archimédův zákon).</p>`,
        g: [R`G = \pi r^2h\rho_Dg,\quad F_{vz} = \pi r^2(d-y)\rho_vg`],
        eq: [R`G = 110{,}9\ \mathrm{N},\quad F_{vz0} = 123{,}3\ \mathrm{N}`] },
      { t: "Práce", h: ["F", "D"],
        x: R`<p>Sečteme $dW = (G - F_{vz})\,dy$ po celé dráze $d$.</p>`,
        g: [R`W = \int_0^d (G - F_{vz})\,dy = Gd - \tfrac12F_{vz0}d`],
        eq: [R`W = 44{,}4 - 24{,}7 = 19{,}7\ \mathrm{J}`],
        r: R`$W = 19{,}7$ J`,
        w: R`Podklady uvádějí 20,1 J, to odpovídá $g = 10$ m/s².` }
    ],
    res: R`$W = \pi r^2h^2g\,\tfrac23(\rho_D - \tfrac13\rho_v) = 19{,}7$ J`,
    tk: [[R`F_{vz} = V\rho g`, "T", "Archimédův zákon"], [R`W = \int F\,dy`, "T"]]
  },
  {
    id: "4.2",
    idea: R`Výtoková rychlost plyne z Bernoulliho (Torricelliho) rovnice, dolet z vodorovného vrhu; oba dolety položíme sobě rovny.`,
    parts: {
      J1: { a: [[40.0, 73.9], [62.1, 78.3], [84.2, 91.3]], c: "o", t: "otvor 1" },
      J2: { a: [[40.0, 43.5], [62.1, 55.4], [84.2, 91.3]], c: "g", t: "otvor 2" },
      H: { b: [25.8, 26.1, 6.7, 17.4], c: "p", t: "h" },
      H1: { b: [10.7, 73.9, 4.3, 17.4], c: "o", t: "h₁" },
      H2: { b: [6.7, 43.5, 4.0, 47.8], c: "g", t: "h₂" },
      HC: { b: [1.3, 26.1, 4.4, 65.2], c: "r", t: "H = h₁ + h₂" },
      LAND: { n: [84.2, 91.3], c: "k", t: "dopad" }
    },
    steps: [
      { t: "Výtokové rychlosti", h: ["H", "H1", "H2"],
        x: R`<p>Rychlost výtoku závisí na hloubce otvoru pod hladinou: horní otvor je v hloubce $h$, dolní v hloubce $h + h_2 - h_1$.</p>`,
        g: [R`v = \sqrt{2gh}`],
        eq: [R`v_1 = \sqrt{2g(h_2-h_1+h)},\quad v_2 = \sqrt{2gh}`] },
      { t: "Vodorovný vrh", h: ["J1", "J2", "LAND"],
        x: R`<p>Proud z otvoru ve výšce $h_i$ je vodorovný vrh, dopadne do vzdálenosti $x_i$.</p>`,
        g: [R`y = H - \tfrac12g\frac{x^2}{v^2}`],
        eq: [R`x_i^2 = \frac{2h_iv_i^2}{g}`] },
      { t: "Stejné místo dopadu", h: ["HC", "LAND"],
        eq: [R`h_1(h_2-h_1+h) = h_2h \Rightarrow h = h_1`],
        r: R`$H = h_1 + h_2$`,
        m: R`Dolet z otvoru: $x^2 = 4\,z\,(H-z)$, kde $z$ je výška otvoru. Je symetrický kolem $H/2$.` }
    ],
    res: R`Hladina ve výšce $H = h_1 + h_2$ ode dna.`,
    tk: [[R`\tfrac12\rho v^2 + h\rho g + p = \mathrm{konst.}`, "T", "Bernoulliho rovnice"], [R`v = \sqrt{2gh}`, "d"]]
  },
  {
    id: "5.3",
    idea: R`Z periody je $\omega$, z maximálního zrychlení amplituda a z výchylky v $t = 0$ počáteční fáze.`,
    parts: {
      AMP: { b: [10.9, 16.2, 36.0, 5.0], c: "o", t: "A" },
      Y0: { n: [10.9, 35.9], c: "r", t: "y(0)" },
      T: { b: [10.9, 51.2, 36.0, 3.8], c: "g", t: "T = 2 s" },
      CUR: { b: [10.9, 18.8, 82.9, 68.7], c: "b", t: "y(t)" }
    },
    steps: [
      { t: "Úhlová frekvence", h: ["T"],
        g: [R`\omega = \frac{2\pi}{T}`],
        eq: [R`\omega = \pi\ \mathrm{s^{-1}}`],
        r: R`$\omega = \pi$ s⁻¹` },
      { t: "Amplituda", h: ["AMP"],
        x: R`<p>Zrychlení $a = -\omega^2 A\sin(\omega t+\varphi)$ je největší, když je sinus roven ±1.</p>`,
        g: [R`a_{max} = \omega^2A`],
        eq: [R`A = \frac{0{,}5}{\pi^2} = 0{,}0507\ \mathrm{m}\doteq 5\ \mathrm{cm}`],
        r: R`$A \doteq 5$ cm` },
      { t: "Počáteční fáze", h: ["Y0", "AMP"],
        eq: [R`\sin\varphi = \frac{y(0)}{A} = \frac12 \Rightarrow \varphi = \frac\pi6`],
        r: R`$\varphi = \pi/6$` },
      { t: "Rovnice výchylky", h: ["CUR"],
        eq: [R`y = 5\cdot10^{-2}\sin\left(\pi t + \frac\pi6\right)\ \mathrm{m}`] }
    ],
    res: R`$y = 5\cdot10^{-2}\sin(\pi t + \pi/6)$ m`,
    tk: [[R`y = A\sin(\omega t+\varphi)`, "T"], [R`a = -\omega^2 y`, "T"]]
  }
];
})();

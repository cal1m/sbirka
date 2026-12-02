/* BBA101: stránka „Co na tahák“ podle listu „Typy příkladů ke zkoušce“ z podkladů (Příklady 1–16, str. 18).
   Na zkoušce je list A4 se vzorci (obrázek, rovnice, max. 2 řádky textu na příklad). */
(function () {
const R = String.raw;
window.TAHAK_K = { t: "Konstanty", c: [["g", "9,81 m/s²"], ["ρ<sub>vody</sub>", "1000 kg/m³"]] };
window.TAHAK = [
  { p: "★★★", n: "Zrychlení → rychlost → poloha",
    f: [R`\vec v = \int\vec a\,dt + \vec v_0`, R`\vec r = \int\vec v\,dt + \vec r_0`],
    d: R`Typ 1 ze zkouškového listu ($\vec a = 3t\,\vec i + 2t\,\vec j$, urči $\vec v$ a $\vec r$). Integrační konstanty z okrajových podmínek v $t = 0$.`,
    ex: ["1.1", "1.2"] },
  { p: "★★★", n: "Pohyby: volný pád, vodorovný a šikmý vrh",
    f: [R`s = h - \tfrac12gt^2`, R`x = v_0t,\ y = h - \tfrac12g\frac{x^2}{v_0^2}`, R`y = x\,\mathrm{tg}\,\alpha - \frac{g x^2}{2v_0^2\cos^2\alpha}`],
    d: R`Typ 2. Pohyb rozlož do os: vodorovně rovnoměrný, svisle rovnoměrně zrychlený.`,
    ex: ["1.3", "4.2"] },
  { p: "★★★", n: "Zákon zachování energie",
    f: [R`\tfrac12mv^2 + mgh = \mathrm{konst.}`],
    d: R`Typ 3. U těles, která se otáčejí, přidej rotační energii (viz Königova věta).`,
    ex: ["3.1", "3.2", "5.1"] },
  { p: "★★★", n: "II. pohybová rovnice",
    f: [R`\frac{d\vec b}{dt} = \vec M`, R`J\varepsilon = M`],
    d: R`Typ 4. Moment síly mění moment hybnosti; pro tuhé těleso $M = J\varepsilon$.`,
    ex: ["3.7", "5.2"] },
  { p: "★★☆", n: "Kinetická energie tuhého tělesa",
    f: [R`E_k = \tfrac12mv^2 + \tfrac12J\omega^2`],
    d: R`Typ 5, Königova věta: posuvný pohyb těžiště + otáčení kolem těžiště. Valení: $v = r\omega$.`,
    ex: ["3.1", "3.2"] },
  { p: "★★☆", n: "Momenty setrvačnosti",
    f: [R`J = \int r^2\,dm`, R`J_{\text{tyč}} = \tfrac1{12}ml^2,\ J_{\text{válec}} = \tfrac12mR^2,\ J_{\text{deska}} = \tfrac12mR^2`],
    d: R`Typ 6: tenká tyč, válec, kruhová deska. Pro jinou rovnoběžnou osu Steinerova věta $J' = J_T + ma^2$.`,
    ex: ["3.3", "3.4", "3.5", "3.6"] },
  { p: "★★☆", n: "Kontinuita a Bernoulli",
    f: [R`S_1v_1 = S_2v_2`, R`\tfrac12\rho v^2 + h\rho g + p = \mathrm{konst.}`],
    d: R`Typ 7. Výtok z otvoru v hloubce $h$: $v = \sqrt{2gh}$.`,
    ex: ["4.1", "4.2"] },
  { p: "★★☆", n: "Kmity",
    f: [R`y = A\sin(\omega t + \varphi)`, R`\omega = \frac{2\pi}{T},\ a_{max} = \omega^2A`],
    d: R`Typ 8. Z periody $\omega$, z počátečních podmínek amplituda a fáze.`,
    ex: ["5.3", "5.4"] }
];
})();

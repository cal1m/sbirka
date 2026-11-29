/* BBA101: panel „Vzorce a konstanty“. Vzorce z přednášek (Kinematika HB, Dynamika HB a TT, Hydromechanika, Kmity). */
(function () {
const R = String.raw;
window.VZORCE = [
  { g: "Kinematika", f: [
    ["rychlost, zrychlení", R`\vec v = \frac{d\vec r}{dt},\quad \vec a = \frac{d\vec v}{dt}`],
    ["směrové kosiny", R`\cos\alpha = \frac{r_x}{|\vec r|}`],
    ["a = konst.", R`\vec v = \vec at + \vec v_0,\ \ \vec r = \tfrac12\vec at^2 + \vec v_0t + \vec r_0`],
    ["kruhový pohyb", R`v = r\omega,\ \ a_t = r\varepsilon,\ \ a_n = \frac{v^2}{r} = r\omega^2`],
    ["ε = konst.", R`\omega = \varepsilon t + \omega_0,\ \ \varphi = \tfrac12\varepsilon t^2 + \omega_0t + \varphi_0`]
  ]},
  { g: "Dynamika", f: [
    ["2. Newtonův zákon", R`\vec F = \frac{d\vec p}{dt} = m\vec a`],
    ["II. pohybová rovnice", R`\vec M = \frac{d\vec b}{dt} = J\vec\varepsilon`],
    ["moment síly, hybnosti", R`\vec M = \vec r\times\vec F,\ \ \vec b = \vec r\times\vec p`],
    ["energie", R`E_k = \tfrac12mv^2 + \tfrac12J\omega^2,\ \ E_p = mgh`],
    ["tření", R`F_t = \mu N,\ \ \mu_0 = \mathrm{tg}\,\alpha_0`]
  ]},
  { g: "Momenty setrvačnosti", f: [
    ["definice", R`J = \int r^2\,dm`],
    ["Steinerova věta", R`J' = J_T + ma^2`],
    ["tyč (osa středem / koncem)", R`\tfrac1{12}ml^2\ /\ \tfrac13ml^2`],
    ["válec, deska (osa kolmá)", R`\tfrac12mR^2`],
    ["deska (osa v rovině)", R`\tfrac14mR^2`]
  ]},
  { g: "Hydromechanika", f: [
    ["hydrostatický tlak", R`p_h = h\rho g`],
    ["Archimédův zákon", R`F_{vz} = V\rho g`],
    ["rovnice kontinuity", R`S_1v_1 = S_2v_2`],
    ["Bernoulliho rovnice", R`\tfrac12\rho v^2 + h\rho g + p = \mathrm{konst.}`],
    ["výtok z otvoru", R`v = \sqrt{2gh}`]
  ]},
  { g: "Kmity", f: [
    ["výchylka", R`y = A\sin(\omega t + \varphi)`],
    ["rychlost, zrychlení", R`v = A\omega\cos(\omega t+\varphi),\ \ a = -\omega^2y`],
    ["perioda", R`\omega = \frac{2\pi}{T} = 2\pi f`],
    ["pružina, kyvadlo", R`T = 2\pi\sqrt{\frac mk},\ \ T = 2\pi\sqrt{\frac lg}`],
    ["energie", R`E = \tfrac12m\omega^2A^2`]
  ]},
  { g: "Konstanty", f: [
    ["tíhové zrychlení", R`g = 9{,}81\ \mathrm{m/s^2}`],
    ["hustota vody", R`\rho_v = 1000\ \mathrm{kg/m^3}`]
  ]}
];
})();

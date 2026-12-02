/* Stránka „Co na tahák“: podle okruhů VAF_1–10 a osnovy TAHAK_VAKUOVKA.
   Řazeno od toho, co se nejhůř pamatuje (vzorce, čísla, rozsahy), po popisné otázky. ex = čísla otázek. */
(function () {
const R = String.raw;

window.TAHAK_K = { t: "Čísla a rozsahy, které se ptají", c: [
  ["R*, k, N<sub>A</sub>", "8,314·10³ J/(kmol·K), 1,38·10⁻²³ J/K, 6,022·10²⁶ kmol⁻¹"],
  ["1 Torr / 1 mbar / 1 atm", "133,3 Pa / 100 Pa / 760 Torr = 1,013·10⁵ Pa"],
  ["Volná dráha, vzduch 300 K", "6,6 mm při 1 Pa (N₂ 8,4 mm)"],
  ["v̄ N₂ při 300 K", "476 m/s (vzduch 468, H₂ 1782, Ar 398)"],
  ["v<sub>p</sub> : v̄ : v<sub>ef</sub>", "1 : 1,13 : 1,22"],
  ["γ₁ vzduch", "1,16·10⁻⁵ kg·m⁻³·Pa⁻¹"],
  ["Monovrstva", "t ≈ 3,2·10⁻⁴ / p [s; Pa]"],
  ["Oblasti tlaku", "hrubé 10⁵–10⁻¹, střední 10⁻¹–10⁻³, vysoké 10⁻³–10⁻⁶, UHV pod 10⁻⁶ Pa"],
  ["Proudění (vzduch)", "molekulární l̄ > d (3 cm: pod 0,22 Pa), viskózní l̄ ≪ d (3 cm: nad ~2 Pa)"],
  ["Rotační olejová / Rootsova", "10⁵ → ~1 Pa / maximum S kolem 1–10 Pa"],
  ["Turbomolekulární / difúzní", "10⁻¹ → 10⁻⁸ Pa, 30–90 tis. ot/min / ~1 → 10⁻⁶ Pa"],
  ["Ti sublimační / kryosorpční / kryo", "10⁻⁴–10⁻⁷ Pa / 10⁵ → 10⁻¹ Pa / pod 10⁻¹⁰ Pa"],
  ["Pirani, termočlánek", "~100 Pa (konvekce 10⁴) → 10⁻¹–10⁻² Pa"],
  ["Penning / trioda / B-A / H-H", "1 → 10⁻⁶ / 10⁻¹ → 10⁻⁶ / 10⁻⁷–10⁻⁸ / pod 10⁻⁸ Pa"],
  ["Naprašování", "Ar, 10⁻²–1 Pa, ionty stovky eV, částice na substrátu jednotky eV"],
  ["RF a mikrovlny", "13,56 MHz; ECR 2,45 GHz ↔ B = 0,0875 T"],
  ["Kaufman", "výboj ~50 V, 1–2 A, tlak pod 10⁻¹ Pa, 1–2 mA/cm², ionizace ~10 %"]
] };

window.TAHAK = [
  { p: "★★★", n: "Efektivní čerpací rychlost (příklad 7.1)", f: [R`S_{ef}=\frac{S_0C}{S_0+C}`, R`C=\frac{S_{ef}S_0}{S_0-S_{ef}}`, R`S_0=\frac{S_{ef}C}{C-S_{ef}}`],
    d: "Odvození z C = q/(p₁ − p₀) a q = p₁S₁ = p₀S₀. Příklad 7.1: 30 l/s na 30 % → C = 12,86 l/s.",
    ex: ["3.5", "3.6"] },
  { p: "★★★", n: "Vodivost trubice: kritéria a vzorce", f: [R`C_H=\frac{\pi d^4}{128\eta L}p_m`, R`C_M=\frac{d^3}{6L}\sqrt{\frac{2\pi R^*T}{M}}\approx12{,}1\frac{d^3}{L}`],
    d: "Molekulární d &lt; l̄ &lt; L, viskózní l̄ ≪ d. Trubice 4 mm × 600 mm: C<sub>M</sub> = 0,0129 l/s, C<sub>H</sub> = 5,8·10⁻⁴·p<sub>m</sub> l/s, stejné při 22 Pa.",
    ex: ["7.2", "7.3", "10.6"] },
  { p: "★★★", n: "Měření čerpací rychlosti", f: [R`S=\frac{V}{\Delta t}\ln\frac{p_1-p_\infty}{p_2-p_\infty}`, R`S=\frac{q}{p},\ q=\frac{p_{atm}V}{t}`],
    d: "Konstantní objem: nádoba V, vakuoměr, ventil, vývěva, stopky. Konstantní tlak: dávkovací ventil, byreta nebo plynoměr, vakuoměr v místě měření.",
    ex: ["10.4", "10.5"] },
  { p: "★★★", n: "Čerpací schéma TV + ROV", f: [],
    d: "1a: recipient–TV–V1–ROV, zavzdušnit jen se zastavenou TV. 1b: V1 vysokovakuový, V2 obtok, V3 předvakuový; zavzdušnění za chodu TV zavřením V1. Vakuoměry Pirani + Penning/B-A na recipientu, Pirani na předvakuu.",
    ex: ["6.1", "6.2", "6.3", "6.4", "6.5"] },
  { p: "★★★", n: "Stavová rovnice, konstanty, γ₁", f: [R`R^*=\frac{p_0V_m}{T_0}`, R`k=\frac{R^*}{N_A}`, R`\gamma_1=\frac{M}{R^*T}`, R`q_m=\gamma_1q`],
    d: "Odvození číselných hodnot R* a k, měrná hmotnost při 1 Pa, přepočet objemového a hmotnostního proudu.",
    ex: ["1.5", "1.6", "2.6", "3.2"] },
  { p: "★★★", n: "Kinetická teorie", f: [R`\bar l=\frac{kT}{\sqrt2\pi d^2p}=\frac{1}{\sqrt2\pi d^2N_V}`, R`N_{St}=\tfrac14N_V\bar v`, R`p=\tfrac13N_V\mu v_{ef}^2`],
    d: "Při 1 Pa dopadne na 1 mm² asi 2,8·10¹⁶ molekul za sekundu. Maxwell: vyšší T nebo menší M posune maximum doprava a dolů.",
    ex: ["2.1", "2.2", "2.3", "2.4", "2.5"] },
  { p: "★★", n: "Sonda, plovoucí potenciál, perveance, ECR", f: [R`\frac{kT_e}{e}=\frac{\Delta V}{\Delta\ln I_e}`, R`I\propto V^{3/2}`, R`f_c=\frac{eB}{2\pi m_e}`],
    d: "Charakteristika: A iontový proud, V<sub>f</sub> nulový proud, B exponenciála, V<sub>p</sub> zlom, C elektronové nasycení. Kaufman: stínicí, extrakční, brzdicí mřížka.",
    ex: ["9.1", "9.2", "9.3", "9.4", "9.5"] },
  { p: "★★", n: "Hmotnostní spektrometr", f: [R`R=\frac{m}{\Delta m}`, R`m=\frac{2qUt^2}{L^2}`],
    d: "Zdroj iontů, analyzátor, detektor. Tvrdá ionizace fragmentuje, měkká ne. Příklad TOF: 75 cm, 65,7 µs, 30 V → M = 44 (CO₂).",
    ex: ["10.1", "10.2", "10.3"] },
  { p: "★★", n: "Plazma a naprašování", f: [R`\frac{U_A}{U_B}=\left(\frac{F_B}{F_A}\right)^n`],
    d: "Nerovnovážné plazma: horké elektrony, studené těžké částice. Argon: inertní a hmotnost blízká terči. Self-bias vznikne, protože elektrony jsou pohyblivější. Planární reaktor RIE i plazmatické leptání, barelový jen plazmatické (rezist).",
    ex: ["8.1", "8.3", "8.4", "8.5", "8.6"] },
  { p: "★★", n: "Vývěvy: princip a rozsah", f: [],
    d: "Gasbalast proti kondenzaci par; Roots S(p) s maximem kolem 1–10 Pa; řez DOV; lopatky TV s opačným sklonem statoru; Ti getr; zeolit adsorpce při 77 K, kryo kondenzace pod 20 K.",
    ex: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6"] },
  { p: "★★", n: "Vakuoměry", f: [R`p_x=\frac SVh^2`, R`I_i=KI_ep`],
    d: "Absolutní = nezávisí na plynu (U-trubice, McLeod, membránový). Trioda omezena rtg fotoemisí → Bayard-Alpert, Helmer-Hayward. Graf rozsahů na log ose.",
    ex: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6"] },
  { p: "★", n: "Povrchy, páry, transportní jevy", f: [R`\ln p=A-\frac BT`, R`\frac{p_1}{p_2}=\sqrt{\frac{T_1}{T_2}}`, R`\eta\propto\frac{\sqrt{MT}}{d^2}`],
    d: "Henry (lineární, vysoká T) a Langmuir (nasycení monovrstvou). Viskozita a tepelná vodivost nezávisí na tlaku, dokud l̄ ≪ rozměr. Vypékání 350 °C kvůli desorpci vody.",
    ex: ["1.2", "7.1", "7.4", "7.5", "7.6", "9.6"] },
  { p: "★", n: "Termodynamická teplota, jednotky, oblasti vakua", f: [R`V=V_0\alpha_TT`, R`1\ \mathrm{Torr}=133{,}3\ \mathrm{Pa}`],
    d: "α<sub>T</sub> = 1/273,15; 451 Pa = 3,38 Torr = 4,51 mbar. Kritérium proveditelnosti procesu: volná dráha, monovrstva, koncentrace zbytkového plynu.",
    ex: ["1.1", "1.3", "1.4"] }
];
})();

/* Panel „Vzorce a konstanty“: osnova taháku TAHAK_VAKUOVKA, vztahy ze skript A a B. */
(function () {
const R = String.raw;
window.VZORCE = [
  { g: "Konstanty a jednotky", f: [
    ["univerzální plynová konstanta", R`R^*=8{,}314\cdot10^{3}\ \mathrm{J\,kmol^{-1}K^{-1}}`],
    ["Boltzmannova konstanta", R`k=\frac{R^*}{N_A}=1{,}38\cdot10^{-23}\ \mathrm{J/K}`],
    ["Avogadrova konstanta", R`N_A=6{,}022\cdot10^{26}\ \mathrm{kmol^{-1}}`],
    ["Loschmidtovo číslo, objem kilomolu", R`N_L\approx2{,}7\cdot10^{25}\ \mathrm{m^{-3}},\ V_m=22{,}4\ \mathrm{m^3/kmol}`],
    ["normální podmínky", R`p_0=101\,325\ \mathrm{Pa},\ T_0=273{,}15\ \mathrm K`],
    ["jednotky tlaku", R`1\ \mathrm{Torr}=133{,}3\ \mathrm{Pa},\ 1\ \mathrm{mbar}=100\ \mathrm{Pa},\ 1\ \mathrm{atm}=760\ \mathrm{Torr}`],
    ["sccm", R`1\ \mathrm{sccm}\approx1{,}67\ \mathrm{Pa\,l/s}`]
  ]},
  { g: "Stavová rovnice", f: [
    ["makroskopicky", R`pV=nR^*T=\frac{m}{M}R^*T=mRT`],
    ["pro částice", R`p=N_VkT`],
    ["hustota při jednotkovém tlaku", R`\gamma_1=\frac{M}{R^*T}\ \mathrm{[kg\,m^{-3}Pa^{-1}]}`],
    ["tlak z kinetické teorie", R`p=\tfrac13N_V\mu v_{ef}^2`]
  ]},
  { g: "Kinetická teorie", f: [
    ["Maxwellovo rozdělení", R`f(v)=4\pi\left(\frac{1}{2\pi RT}\right)^{3/2}v^2e^{-v^2/2RT}`],
    ["pravděpodobná, střední, efektivní", R`\sqrt{2RT}:\sqrt{8RT/\pi}:\sqrt{3RT}=1:1{,}13:1{,}22`],
    ["střední rychlost", R`\bar v=\sqrt{\frac{8R^*T}{\pi M}}\ \ (\mathrm{N_2,\ 300\ K}:\ 476\ \mathrm{m/s})`],
    ["částicový déšť (efúzní vztah)", R`N_{St}=\tfrac14N_V\bar v`],
    ["střední volná dráha", R`\bar l=\frac{1}{\sqrt2\pi d^2N_V}=\frac{kT}{\sqrt2\pi d^2p}`],
    ["vzduch, 300 K", R`\bar l\approx\frac{6{,}6\cdot10^{-3}}{p}\ \mathrm{[m;\,Pa]}`],
    ["monovrstva", R`t\approx\frac{3{,}2\cdot10^{-4}}{p}\ \mathrm{[s;\,Pa]},\ 1\ \mathrm L=10^{-6}\ \mathrm{Torr\,s}`]
  ]},
  { g: "Transportní jevy", f: [
    ["viskozita", R`\eta=\tfrac13N_V\mu\bar v\bar l=\frac{\mu\bar v}{3\sqrt2\pi d^2}`],
    ["tepelná vodivost", R`\lambda\approx2{,}5\,\eta\,\tfrac32R+f_{rot}\tfrac12R`],
    ["difúzní koeficient", R`D=\tfrac13\bar l\bar v\propto\frac1p`]
  ]},
  { g: "Proudění a vodivost", f: [
    ["Ohmův zákon", R`C=\frac{q}{p_1-p_2}`],
    ["sériově, paralelně", R`\frac1C=\sum\frac1{C_i},\quad C=\sum C_i`],
    ["Reynoldsovo číslo", R`Re=\frac{d\,v_p\,\rho}{\eta}>2200\Rightarrow\text{turbulence}`],
    ["viskózní", R`C_H=\frac{\pi r^4}{8\eta L}p_m`],
    ["molekulární", R`C_M=\frac{4\sqrt{2\pi}}{3}\sqrt{RT}\frac{r^3}{L}\approx12{,}1\frac{D^3}{L}\ \mathrm{[l/s;\,cm]}`],
    ["efúzní", R`C_E=\tfrac14A\bar v\ \ (\mathrm{vzduch}:\ 11{,}7\ \mathrm{l/s\ na\ cm^2})`],
    ["efúzní paradox", R`\frac{p_1}{p_2}=\sqrt{\frac{T_1}{T_2}}`]
  ]},
  { g: "Čerpání", f: [
    ["objemový a hmotnostní proud", R`q=\frac{pV}{t}=pS,\quad q_m=\gamma_1q`],
    ["rovnice kontinuity", R`p_1S_1=p_2S_2=q`],
    ["efektivní čerpací rychlost", R`S_{ef}=\frac{S_0C}{S_0+C}`],
    ["potřebná vodivost, potřebná vývěva", R`C=\frac{S_{ef}S_0}{S_0-S_{ef}},\quad S_0=\frac{S_{ef}C}{C-S_{ef}}`],
    ["mezní tlak", R`p_\infty=\frac{\sum q}{S_{ef}}`],
    ["doba čerpání", R`t=\frac{V}{S}\ln\frac{p_1-p_\infty}{p_2-p_\infty}`]
  ]},
  { g: "Vakuoměry, povrchy, páry", f: [
    ["sloupec kapaliny", R`p=\rho gh`],
    ["McLeod", R`p_x=\frac{S}{V}h^2`],
    ["triodový vakuoměr", R`I_i=K\,I_e\,p`],
    ["Augustova rovnice", R`\ln p=A-\frac BT`],
    ["Langmuirova izoterma (Henry pro pβ ≪ 1)", R`\frac{M_1}{M_{max}}=\frac{p\beta}{1+p\beta}`]
  ]},
  { g: "Plazma, sondy, iontové zdroje", f: [
    ["Richardson-Dushman", R`I_S=J_{AT}AT^2e^{-qU_V/kT}`],
    ["iontový proud sondy, koncentrace", R`I_S=\tfrac14eN_i\bar v_iS\ \Rightarrow\ N_i=\frac{4I_S}{e\bar v_iS}`],
    ["teplota elektronů ze sklonu", R`\frac{kT_e}{e}=\frac{\Delta V}{\Delta\ln I_e}`],
    ["RF self-bias", R`\frac{U_A}{U_B}=\left(\frac{F_B}{F_A}\right)^n,\ n\le4`],
    ["Child-Langmuir (jeden otvor)", R`I=\frac{\pi\varepsilon_0}{9}\sqrt{\frac{2q}{m}}\left(\frac{d_s}{l_e}\right)^2V^{3/2}`],
    ["perveance", R`P=\frac{I}{V^{3/2}}\ \ (\mathrm{Ar^+}:\ 6{,}79\cdot10^{-9}\ \mathrm{A\,V^{-3/2}})`],
    ["cyklotronová frekvence (ECR)", R`f_c=\frac{eB}{2\pi m_e}\ \ (2{,}45\ \mathrm{GHz}\Rightarrow0{,}0875\ \mathrm T)`],
    ["ambipolární difúze", R`D_a\approx D_i\left(1+\frac{T_e}{T_i}\right)`]
  ]},
  { g: "Hmotnostní spektrometrie a měření", f: [
    ["rozlišovací schopnost", R`R=\frac{m}{\Delta m}\ \mathrm{(FWHM)}`],
    ["sektorový spektrometr", R`r=\frac1B\sqrt{\frac{2mU}{q}}`],
    ["průletový spektrometr", R`t=L\sqrt{\frac{m}{2qU}},\quad m=\frac{2qU t^2}{L^2}`],
    ["metoda konstantního objemu", R`S=\frac{V}{t_2-t_1}\ln\frac{p_1-p_\infty}{p_2-p_\infty}`],
    ["metoda konstantního tlaku", R`q=\frac{p_{atm}V}{t},\quad S=\frac{q}{p}`],
    ["měření vodivosti", R`C=\frac{q}{p_1-p_2},\quad p_m=\frac{p_1+p_2}{2}`]
  ]}
];
})();

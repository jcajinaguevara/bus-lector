// Biblioteca de ilustraciones SVG originales, estilo infantil plano.
// Cada figura se dibuja centrada en (0,0) con ~100 px de alto (la base en y≈50).
// Una escena es { bg, items:[{k, x, y, s, flip, c}] } sobre un lienzo 400×260.

const OUT = '#3b2f2f';
const sw = 'stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

const eyes = (x1, x2, y, r = 4) =>
  `<circle cx="${x1}" cy="${y}" r="${r}" fill="${OUT}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${OUT}"/>` +
  `<circle cx="${x1 + 1.3}" cy="${y - 1.5}" r="1.3" fill="#fff"/><circle cx="${x2 + 1.3}" cy="${y - 1.5}" r="1.3" fill="#fff"/>`;
const smile = (x, y, w = 8) => `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none" ${sw}/>`;
const cheeks = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="4.5" fill="#ff9aa2" opacity=".7"/><circle cx="${x2}" cy="${y}" r="4.5" fill="#ff9aa2" opacity=".7"/>`;

const F = {
  // ───── Animales ─────
  cat: (c = '#ffb347') => `
    <path d="M-28 50 Q-34 10 -20 0 L20 0 Q34 10 28 50 Z" fill="${c}" ${sw}/>
    <path d="M28 40 Q55 35 48 5" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
    <path d="M28 40 Q55 35 48 5" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="-18" r="28" fill="${c}" ${sw}/>
    <path d="M-24 -32 L-22 -54 L-6 -42 Z M24 -32 L22 -54 L6 -42 Z" fill="${c}" ${sw}/>
    ${eyes(-10, 10, -20)}${cheeks(-17, 17, -10)}
    <path d="M-3 -11 L3 -11 L0 -7 Z" fill="#ff6f91"/>${smile(0, -5, 5)}
    <path d="M-14 -9 L-34 -13 M-14 -6 L-34 -4 M14 -9 L34 -13 M14 -6 L34 -4" stroke="${OUT}" stroke-width="1.5"/>`,
  dog: (c = '#c8945a') => `
    <path d="M-28 50 Q-32 8 0 4 Q32 8 28 50 Z" fill="${c}" ${sw}/>
    <path d="M26 30 Q46 20 40 6" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
    <path d="M26 30 Q46 20 40 6" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="-18" r="27" fill="${c}" ${sw}/>
    <ellipse cx="-27" cy="-18" rx="9" ry="20" fill="#7a5230" ${sw}/>
    <ellipse cx="27" cy="-18" rx="9" ry="20" fill="#7a5230" ${sw}/>
    <ellipse cx="0" cy="-6" rx="14" ry="10" fill="#f3dcc0"/>
    ${eyes(-10, 10, -22)}<ellipse cx="0" cy="-10" rx="5" ry="3.5" fill="${OUT}"/>${smile(0, -4, 5)}
    <path d="M-3 0 Q0 9 3 0" fill="#ff6f91" stroke="${OUT}" stroke-width="1.5"/>`,
  duck: (c = '#ffd93d') => `
    <ellipse cx="4" cy="26" rx="34" ry="24" fill="${c}" ${sw}/>
    <path d="M10 22 Q24 12 30 26" fill="none" ${sw}/>
    <circle cx="-14" cy="-12" r="22" fill="${c}" ${sw}/>
    <path d="M-34 -8 Q-52 -6 -34 2 Z" fill="#ff9f1c" ${sw}/>
    ${eyes(-20, -6, -16, 3.5)}${cheeks(-26, -2, -6)}
    <path d="M-10 50 L-14 56 M10 50 L14 56" ${sw}/>`,
  rabbit: (c = '#f5f0ea') => `
    <ellipse cx="0" cy="26" rx="28" ry="26" fill="${c}" ${sw}/>
    <ellipse cx="-12" cy="-62" rx="8" ry="24" fill="${c}" ${sw}/><ellipse cx="-12" cy="-60" rx="3.5" ry="16" fill="#ffc6d0"/>
    <ellipse cx="12" cy="-62" rx="8" ry="24" fill="${c}" ${sw}/><ellipse cx="12" cy="-60" rx="3.5" ry="16" fill="#ffc6d0"/>
    <circle cx="0" cy="-16" r="25" fill="${c}" ${sw}/>
    ${eyes(-9, 9, -18)}${cheeks(-15, 15, -8)}
    <path d="M-3 -10 L3 -10 L0 -6 Z" fill="#ff6f91"/>${smile(0, -4, 4)}
    <circle cx="28" cy="36" r="7" fill="#fff" ${sw}/>`,
  bear: (c = '#9c6b3f') => `
    <ellipse cx="0" cy="24" rx="32" ry="28" fill="${c}" ${sw}/>
    <ellipse cx="0" cy="28" rx="18" ry="16" fill="#d9b48f"/>
    <circle cx="-22" cy="-38" r="10" fill="${c}" ${sw}/><circle cx="22" cy="-38" r="10" fill="${c}" ${sw}/>
    <circle cx="0" cy="-16" r="28" fill="${c}" ${sw}/>
    <ellipse cx="0" cy="-6" rx="12" ry="9" fill="#d9b48f"/>
    ${eyes(-11, 11, -22)}<ellipse cx="0" cy="-10" rx="5" ry="3.5" fill="${OUT}"/>${smile(0, -4, 5)}`,
  turtle: (c = '#7bc96f') => `
    <ellipse cx="-42" cy="20" rx="14" ry="12" fill="#a8e08f" ${sw}/>
    ${eyes(-46, -36, 16, 3)}${smile(-41, 23, 4)}
    <rect x="-28" y="34" width="12" height="16" rx="5" fill="#a8e08f" ${sw}/>
    <rect x="16" y="34" width="12" height="16" rx="5" fill="#a8e08f" ${sw}/>
    <path d="M-32 38 Q-30 -6 0 -6 Q30 -6 32 38 Z" fill="${c}" ${sw}/>
    <path d="M-14 8 L0 0 L14 8 L14 24 L0 32 L-14 24 Z" fill="#5aa650" stroke="${OUT}" stroke-width="2"/>`,
  mouse: (c = '#b8b8c8') => `
    <ellipse cx="0" cy="30" rx="22" ry="20" fill="${c}" ${sw}/>
    <path d="M20 40 Q44 46 40 24" fill="none" stroke="#ff9aa2" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-17" cy="-20" r="13" fill="${c}" ${sw}/><circle cx="-17" cy="-20" r="7" fill="#ffc6d0"/>
    <circle cx="17" cy="-20" r="13" fill="${c}" ${sw}/><circle cx="17" cy="-20" r="7" fill="#ffc6d0"/>
    <circle cx="0" cy="0" r="20" fill="${c}" ${sw}/>
    ${eyes(-7, 7, -2, 3.2)}<circle cx="0" cy="7" r="3" fill="#ff6f91"/>
    <path d="M-6 8 L-22 5 M6 8 L22 5" stroke="${OUT}" stroke-width="1.3"/>`,
  bird: (c = '#4cc9f0') => `
    <ellipse cx="0" cy="10" rx="26" ry="22" fill="${c}" ${sw}/>
    <path d="M-6 10 Q6 -6 18 14 Q4 20 -6 10 Z" fill="#3a9fc0" ${sw}/>
    <path d="M-24 2 L-38 7 L-24 12 Z" fill="#ff9f1c" ${sw}/>
    <circle cx="-12" cy="0" r="3.5" fill="${OUT}"/><circle cx="-10.8" cy="-1.4" r="1.2" fill="#fff"/>
    <path d="M26 6 L40 -2 L38 14 Z" fill="${c}" ${sw}/>
    <path d="M-4 32 L-6 42 M6 32 L8 42" ${sw}/>`,
  fish: (c = '#ff7b54') => `
    <path d="M28 0 L48 -16 L48 16 Z" fill="${c}" ${sw}/>
    <ellipse cx="0" cy="0" rx="32" ry="20" fill="${c}" ${sw}/>
    <path d="M4 -18 Q12 -30 22 -14" fill="${c}" ${sw}/>
    <circle cx="-16" cy="-4" r="4" fill="${OUT}"/>${smile(-20, 6, 4)}
    <path d="M0 -10 Q6 0 0 10 M10 -12 Q16 0 10 12" fill="none" stroke="${OUT}" stroke-width="1.5" opacity=".5"/>`,
  frog: (c = '#6bcB77') => `
    <ellipse cx="0" cy="26" rx="32" ry="24" fill="${c}" ${sw}/>
    <circle cx="-15" cy="-4" r="12" fill="${c}" ${sw}/><circle cx="15" cy="-4" r="12" fill="${c}" ${sw}/>
    <circle cx="-15" cy="-5" r="6" fill="#fff"/><circle cx="15" cy="-5" r="6" fill="#fff"/>
    <circle cx="-14" cy="-5" r="3.5" fill="${OUT}"/><circle cx="16" cy="-5" r="3.5" fill="${OUT}"/>
    <path d="M-18 18 Q0 32 18 18" fill="none" ${sw}/>${cheeks(-22, 22, 20)}
    <ellipse cx="-26" cy="48" rx="12" ry="5" fill="${c}" ${sw}/><ellipse cx="26" cy="48" rx="12" ry="5" fill="${c}" ${sw}/>`,
  cow: (c = '#ffffff') => `
    <rect x="-36" y="0" width="72" height="38" rx="18" fill="${c}" ${sw}/>
    <ellipse cx="-12" cy="14" rx="10" ry="8" fill="${OUT}"/><ellipse cx="18" cy="24" rx="8" ry="6" fill="${OUT}"/>
    <rect x="-28" y="34" width="9" height="16" fill="${c}" ${sw}/><rect x="20" y="34" width="9" height="16" fill="${c}" ${sw}/>
    <path d="M-50 -34 Q-56 -44 -46 -44 M-28 -34 Q-22 -44 -32 -44" fill="none" ${sw}/>
    <ellipse cx="-39" cy="-16" rx="18" ry="22" fill="${c}" ${sw}/>
    <ellipse cx="-39" cy="-2" rx="15" ry="10" fill="#ffc6d0" ${sw}/>
    <circle cx="-44" cy="-2" r="2" fill="${OUT}"/><circle cx="-34" cy="-2" r="2" fill="${OUT}"/>
    ${eyes(-46, -32, -20, 3)}`,
  owl: (c = '#a47148') => `
    <ellipse cx="0" cy="10" rx="30" ry="38" fill="${c}" ${sw}/>
    <ellipse cx="0" cy="22" rx="18" ry="22" fill="#e8c9a0"/>
    <path d="M-26 -22 L-20 -42 L-8 -28 Z M26 -22 L20 -42 L8 -28 Z" fill="${c}" ${sw}/>
    <circle cx="-12" cy="-10" r="11" fill="#fff" ${sw}/><circle cx="12" cy="-10" r="11" fill="#fff" ${sw}/>
    <circle cx="-12" cy="-10" r="5" fill="${OUT}"/><circle cx="12" cy="-10" r="5" fill="${OUT}"/>
    <path d="M-4 2 L4 2 L0 9 Z" fill="#ff9f1c" ${sw}/>
    <path d="M-10 48 L-12 54 M10 48 L12 54" ${sw}/>`,
  butterfly: (c = '#f15bb5') => `
    <ellipse cx="-16" cy="-8" rx="16" ry="14" fill="${c}" ${sw}/><ellipse cx="16" cy="-8" rx="16" ry="14" fill="${c}" ${sw}/>
    <ellipse cx="-12" cy="12" rx="11" ry="10" fill="#fee440" ${sw}/><ellipse cx="12" cy="12" rx="11" ry="10" fill="#fee440" ${sw}/>
    <rect x="-3" y="-18" width="6" height="38" rx="3" fill="${OUT}"/>
    <path d="M-2 -18 Q-8 -30 -12 -30 M2 -18 Q8 -30 12 -30" fill="none" stroke="${OUT}" stroke-width="2"/>`,
  lion: (c = '#f4a261') => `
    <ellipse cx="0" cy="26" rx="30" ry="24" fill="${c}" ${sw}/>
    <circle cx="0" cy="-16" r="38" fill="#c8682c" ${sw}/>
    <circle cx="0" cy="-16" r="26" fill="${c}" ${sw}/>
    ${eyes(-10, 10, -22)}${cheeks(-16, 16, -10)}<ellipse cx="0" cy="-10" rx="5" ry="3.5" fill="${OUT}"/>${smile(0, -4, 5)}`,

  croc: (c = '#5a9e4b') => `
    <path d="M-60 30 Q-62 6 -30 4 L40 4 Q70 6 70 24 L70 34 L-60 34 Z" fill="${c}" ${sw}/>
    <path d="M40 4 Q60 -6 74 10 L74 24 L40 24 Z" fill="${c}" ${sw}/>
    <path d="M44 24 L48 30 L52 24 L56 30 L60 24 L64 30 L68 24" fill="#fff" stroke="${OUT}" stroke-width="1.5"/>
    <circle cx="44" cy="-2" r="8" fill="#fff" ${sw}/><circle cx="46" cy="-2" r="3.5" fill="${OUT}"/>
    ${[-40, -20, 0, 20].map((x) => `<path d="M${x} 4 l6 -8 l6 8" fill="${c}" ${sw}/>`).join('')}
    <path d="M-60 26 L-90 34 L-60 34 Z" fill="${c}" ${sw}/>
    <rect x="-40" y="32" width="12" height="14" rx="4" fill="${c}" ${sw}/><rect x="20" y="32" width="12" height="14" rx="4" fill="${c}" ${sw}/>`,
  goat: (c = '#f8f9fa') => `
    <rect x="-34" y="0" width="64" height="34" rx="16" fill="${c}" ${sw}/>
    <rect x="-26" y="30" width="8" height="18" fill="${c}" ${sw}/><rect x="16" y="30" width="8" height="18" fill="${c}" ${sw}/>
    <path d="M-40 -34 Q-50 -54 -30 -52 M-26 -34 Q-20 -56 -12 -46" fill="none" stroke="#a0612c" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="-36" cy="-18" rx="15" ry="20" fill="${c}" ${sw}/>
    <path d="M-40 2 L-36 16 L-32 2" fill="#ddd" ${sw}/>
    ${eyes(-42, -30, -22, 3)}<path d="M-40 -8 Q-36 -4 -32 -8" fill="none" ${sw}/>
    <path d="M30 6 Q40 0 36 -6" fill="none" ${sw}/>`,
  bee: () => `<ellipse cx="0" cy="0" rx="18" ry="13" fill="#ffd60a" ${sw}/>
    <path d="M-6 -12 L-6 12 M6 -12 L6 12" stroke="${OUT}" stroke-width="5"/>
    <ellipse cx="-4" cy="-18" rx="9" ry="7" fill="#e0f4ff" ${sw} opacity=".9"/><ellipse cx="8" cy="-18" rx="9" ry="7" fill="#e0f4ff" ${sw} opacity=".9"/>
    <circle cx="-12" cy="-2" r="2.5" fill="${OUT}"/>`,
  cricket: (c = '#70b85c') => `<ellipse cx="0" cy="0" rx="26" ry="11" fill="${c}" ${sw}/>
    <circle cx="-26" cy="-4" r="10" fill="${c}" ${sw}/><circle cx="-29" cy="-6" r="2.5" fill="${OUT}"/>
    <path d="M-30 -12 Q-40 -40 -10 -44 M-24 -13 Q-24 -40 6 -38" fill="none" stroke="${OUT}" stroke-width="1.8"/>
    <path d="M6 4 L24 -18 L34 14" fill="none" ${sw}/><path d="M-10 8 L-16 22 M0 10 L-2 22" ${sw}/>
    <path d="M30 -30 q4 -6 8 0 q4 6 8 0" fill="none" stroke="#9b5de5" stroke-width="2.5"/>`,
  cheese: () => `<path d="M-30 14 L30 14 L30 -6 L-30 -20 Z" fill="#ffd166" ${sw}/><path d="M-30 -20 L30 -6" ${sw}/>
    <circle cx="-14" cy="2" r="4" fill="#e9b949"/><circle cx="10" cy="6" r="5" fill="#e9b949"/>`,

  // ───── Personas (estilo muñeco) ─────
  kid: (c = '#ff6b6b', hair = '#3b2f2f', skin = '#f1c27d') => `
    <path d="M-20 50 L-16 4 Q0 -2 16 4 L20 50 Z" fill="${c}" ${sw}/>
    <rect x="-16" y="40" width="10" height="12" fill="#3d5a80" ${sw}/><rect x="6" y="40" width="10" height="12" fill="#3d5a80" ${sw}/>
    <circle cx="0" cy="-20" r="22" fill="${skin}" ${sw}/>
    <path d="M-22 -24 Q-20 -46 0 -44 Q20 -46 22 -24 Q10 -34 -22 -24 Z" fill="${hair}" ${sw}/>
    ${eyes(-8, 8, -20, 3.2)}${cheeks(-13, 13, -12)}${smile(0, -11, 5)}`,
  girl: (c = '#f15bb5', hair = '#5a3825', skin = '#e0ac69') => `
    <path d="M-26 50 L-14 4 Q0 -2 14 4 L26 50 Z" fill="${c}" ${sw}/>
    <path d="M-22 -26 Q-36 0 -24 14 L-18 -10 Z M22 -26 Q36 0 24 14 L18 -10 Z" fill="${hair}" ${sw}/>
    <circle cx="0" cy="-20" r="22" fill="${skin}" ${sw}/>
    <path d="M-22 -22 Q-20 -46 0 -44 Q20 -46 22 -22 Q4 -36 -22 -22 Z" fill="${hair}" ${sw}/>
    <circle cx="16" cy="-38" r="6" fill="#fee440" ${sw}/>
    ${eyes(-8, 8, -20, 3.2)}${cheeks(-13, 13, -12)}${smile(0, -11, 5)}`,
  mom: (c = '#9b5de5', hair = '#2b2118', skin = '#c68642') => `
    <path d="M-28 60 L-16 0 Q0 -6 16 0 L28 60 Z" fill="${c}" ${sw}/>
    <path d="M-24 -30 Q-40 4 -22 18 L-18 -14 Z M24 -30 Q40 4 22 18 L18 -14 Z" fill="${hair}" ${sw}/>
    <circle cx="0" cy="-24" r="23" fill="${skin}" ${sw}/>
    <path d="M-24 -26 Q-22 -52 0 -50 Q22 -52 24 -26 Q0 -40 -24 -26 Z" fill="${hair}" ${sw}/>
    ${eyes(-8, 8, -24, 3.2)}${cheeks(-14, 14, -15)}${smile(0, -14, 6)}`,
  dad: (c = '#00bbf9', hair = '#2b2118', skin = '#f1c27d') => `
    <path d="M-28 44 L-24 0 Q0 -8 24 0 L28 44 Z" fill="${c}" ${sw}/>
    <rect x="-22" y="42" width="18" height="18" fill="#3d5a80" ${sw}/><rect x="4" y="42" width="18" height="18" fill="#3d5a80" ${sw}/>
    <circle cx="0" cy="-24" r="24" fill="${skin}" ${sw}/>
    <path d="M-24 -28 Q-22 -52 0 -50 Q22 -52 24 -28 Q12 -40 -24 -28 Z" fill="${hair}" ${sw}/>
    ${eyes(-9, 9, -24, 3.2)}<path d="M-10 -12 Q0 -8 10 -12" fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"/>${smile(0, -10, 5)}`,
  grandma: (c = '#f4a261', hair = '#e5e5e5', skin = '#f1c27d') => `
    <path d="M-28 60 L-18 0 Q0 -6 18 0 L28 60 Z" fill="${c}" ${sw}/>
    <circle cx="0" cy="-24" r="23" fill="${skin}" ${sw}/>
    <path d="M-24 -24 Q-22 -50 0 -48 Q22 -50 24 -24 Q0 -38 -24 -24 Z" fill="${hair}" ${sw}/>
    <circle cx="0" cy="-50" r="10" fill="${hair}" ${sw}/>
    <circle cx="-9" cy="-24" r="7" fill="none" stroke="${OUT}" stroke-width="2"/><circle cx="9" cy="-24" r="7" fill="none" stroke="${OUT}" stroke-width="2"/>
    <circle cx="-9" cy="-24" r="2.5" fill="${OUT}"/><circle cx="9" cy="-24" r="2.5" fill="${OUT}"/>${cheeks(-15, 15, -14)}${smile(0, -12, 6)}`,

  // ───── Objetos y naturaleza ─────
  sun: () => `<g>${Array.from({ length: 10 }, (_, i) => `<rect x="-3" y="-44" width="6" height="14" rx="3" fill="#ffb703" transform="rotate(${i * 36})"/>`).join('')}
    <circle r="26" fill="#ffd60a" ${sw}/>${eyes(-8, 8, -4, 3)}${smile(0, 5, 6)}</g>`,
  moon: () => `<path d="M10 -32 A34 34 0 1 0 10 32 A26 26 0 1 1 10 -32 Z" fill="#fff3b0" ${sw}/>`,
  star: (c = '#ffd60a') => `<path d="M0 -20 L6 -6 L20 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-20 -6 L-6 -6 Z" fill="${c}" ${sw}/>`,
  cloud: () => `<path d="M-40 14 Q-48 -6 -26 -8 Q-22 -28 0 -24 Q18 -36 30 -16 Q50 -14 42 14 Z" fill="#fff" ${sw}/>`,
  raincloud: () => `<path d="M-40 4 Q-48 -16 -26 -18 Q-22 -38 0 -34 Q18 -46 30 -26 Q50 -24 42 4 Z" fill="#cfd8e3" ${sw}/>
    ${[-26, -8, 10, 28].map((x, i) => `<path d="M${x} ${16 + (i % 2) * 8} l-4 10" stroke="#4cc9f0" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
  tree: (c = '#52b788') => `<rect x="-9" y="0" width="18" height="50" fill="#8d5524" ${sw}/>
    <circle cx="0" cy="-26" r="32" fill="${c}" ${sw}/><circle cx="-26" cy="-6" r="20" fill="${c}" ${sw}/><circle cx="26" cy="-6" r="20" fill="${c}" ${sw}/>`,
  fruittree: (c = '#52b788') => F.tree(c) + [[-14, -30], [12, -20], [-28, -4], [26, -6], [2, -44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ff595e" ${sw}/>`).join(''),
  flower: (c = '#ff595e') => `<path d="M0 0 L0 50" stroke="#2d6a4f" stroke-width="5"/><path d="M0 30 Q14 18 20 28 Q10 36 0 30" fill="#52b788" ${sw}/>
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-13" rx="8" ry="12" fill="${c}" ${sw} transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#ffd60a" ${sw}/>`,
  house: (c = '#ffcad4') => `<rect x="-44" y="-10" width="88" height="60" fill="${c}" ${sw}/>
    <path d="M-54 -8 L0 -56 L54 -8 Z" fill="#e63946" ${sw}/>
    <rect x="-10" y="18" width="20" height="32" rx="3" fill="#8d5524" ${sw}/>
    <rect x="-36" y="4" width="18" height="18" fill="#a2d2ff" ${sw}/><rect x="18" y="4" width="18" height="18" fill="#a2d2ff" ${sw}/>`,
  school: () => `<rect x="-60" y="-14" width="120" height="64" fill="#ffd166" ${sw}/>
    <path d="M-68 -12 L0 -52 L68 -12 Z" fill="#ef476f" ${sw}/>
    <circle cx="0" cy="-26" r="9" fill="#fff" ${sw}/><path d="M0 -26 L0 -31 M0 -26 L4 -24" stroke="${OUT}" stroke-width="2"/>
    <rect x="-12" y="18" width="24" height="32" fill="#06d6a0" ${sw}/>
    ${[-46, -28, 22, 40].map((x) => `<rect x="${x}" y="0" width="12" height="14" fill="#a2d2ff" ${sw}/>`).join('')}
    <path d="M40 -40 L40 -70 L58 -64 L40 -58" fill="#06d6a0" ${sw}/>`,
  bus: (c = '#ffbe0b') => `<rect x="-60" y="-30" width="120" height="60" rx="14" fill="${c}" ${sw}/>
    ${[-48, -20, 8].map((x) => `<rect x="${x}" y="-20" width="22" height="20" rx="4" fill="#a2d2ff" ${sw}/>`).join('')}
    <rect x="36" y="-20" width="16" height="36" rx="3" fill="#a2d2ff" ${sw}/>
    <rect x="-60" y="8" width="120" height="6" fill="#fb5607"/>
    <circle cx="-34" cy="32" r="12" fill="#333" ${sw}/><circle cx="-34" cy="32" r="4" fill="#ccc"/>
    <circle cx="34" cy="32" r="12" fill="#333" ${sw}/><circle cx="34" cy="32" r="4" fill="#ccc"/>
    <circle cx="56" cy="18" r="4" fill="#fff3b0" ${sw}/>`,
  car: (c = '#e63946') => `<path d="M-50 20 L-50 0 L-30 -2 L-18 -24 L22 -24 L36 -2 L50 2 L50 20 Z" fill="${c}" ${sw}/>
    <path d="M-12 -18 L-2 -18 L-2 -2 L-24 -2 Z M4 -18 L18 -18 L28 -2 L4 -2 Z" fill="#a2d2ff" ${sw}/>
    <circle cx="-28" cy="22" r="11" fill="#333" ${sw}/><circle cx="28" cy="22" r="11" fill="#333" ${sw}/>`,
  train: (c = '#06d6a0') => `<rect x="-60" y="-20" width="70" height="40" rx="6" fill="${c}" ${sw}/>
    <rect x="12" y="-36" width="44" height="56" rx="6" fill="#ef476f" ${sw}/><rect x="22" y="-28" width="24" height="18" fill="#a2d2ff" ${sw}/>
    <rect x="-4" y="-44" width="12" height="24" fill="#333" ${sw}/>
    ${[-44, -16, 22, 46].map((x) => `<circle cx="${x}" cy="24" r="10" fill="#333" ${sw}/>`).join('')}`,
  boat: (c = '#ff595e') => `<path d="M-50 10 L50 10 L36 36 L-36 36 Z" fill="${c}" ${sw}/>
    <path d="M0 6 L0 -50" ${sw}/><path d="M4 -46 L38 0 L4 0 Z" fill="#fff" ${sw}/><path d="M-4 -36 L-30 0 L-4 0 Z" fill="#ffd60a" ${sw}/>`,
  ball: (c = '#ff595e') => `<circle r="22" fill="${c}" ${sw}/><path d="M-22 0 Q0 12 22 0 M0 -22 Q-12 0 0 22" fill="none" stroke="#fff" stroke-width="4"/><circle r="22" fill="none" ${sw}/>`,
  kite: (c = '#9b5de5') => `<path d="M0 -40 L26 -6 L0 34 L-26 -6 Z" fill="${c}" ${sw}/><path d="M0 -40 L0 34 M-26 -6 L26 -6" stroke="${OUT}" stroke-width="2"/>
    <path d="M0 34 Q12 50 -4 62 Q-16 74 4 86" fill="none" stroke="${OUT}" stroke-width="2"/>
    <path d="M2 56 l8 -4 l-2 8 Z M-2 76 l-8 -4 l2 8 Z" fill="#fee440"/>`,
  balloon: (c = '#ef476f') => `<ellipse cx="0" cy="-20" rx="20" ry="26" fill="${c}" ${sw}/><path d="M-4 6 L4 6 L0 1 Z" fill="${c}" ${sw}/><path d="M0 6 Q8 24 -2 40 Q-8 50 0 60" fill="none" stroke="${OUT}" stroke-width="2"/><ellipse cx="-7" cy="-30" rx="5" ry="8" fill="#fff" opacity=".5"/>`,
  cake: () => `<rect x="-36" y="0" width="72" height="36" rx="6" fill="#ffafcc" ${sw}/><rect x="-36" y="-14" width="72" height="18" rx="6" fill="#fff" ${sw}/>
    ${[-18, 0, 18].map((x) => `<rect x="${x - 3}" y="-36" width="6" height="22" fill="#a2d2ff" ${sw}/><path d="M${x} -46 Q${x + 6} -40 ${x} -36 Q${x - 6} -40 ${x} -46 Z" fill="#ffb703"/>`).join('')}
    <circle cx="-20" cy="18" r="4" fill="#e63946"/><circle cx="0" cy="22" r="4" fill="#06d6a0"/><circle cx="20" cy="18" r="4" fill="#ffd60a"/>`,
  apple: (c = '#e63946') => `<path d="M0 -14 Q20 -26 26 0 Q26 26 0 24 Q-26 26 -26 0 Q-20 -26 0 -14 Z" fill="${c}" ${sw}/><path d="M0 -14 L2 -26" ${sw}/><path d="M2 -24 Q14 -32 16 -22 Q6 -18 2 -24" fill="#52b788" ${sw}/>`,
  pineapple: () => `<path d="M0 -24 L-10 -46 L-2 -34 L0 -52 L4 -34 L12 -46 Z" fill="#52b788" ${sw}/>
    <ellipse cx="0" cy="2" rx="20" ry="28" fill="#ffb703" ${sw}/>
    <path d="M-16 -12 L14 18 M-18 4 L4 26 M-6 -24 L18 2 M16 -12 L-14 18 M18 4 L-4 26 M6 -24 L-18 2" stroke="#b5651d" stroke-width="2"/>`,
  banana: () => `<path d="M-30 -10 Q-20 30 30 20 Q34 14 28 12 Q-6 18 -22 -14 Z" fill="#ffd60a" ${sw}/>`,
  bread: () => `<path d="M-34 14 Q-40 -18 0 -18 Q40 -18 34 14 Z" fill="#e9a35b" ${sw}/><path d="M-16 -8 l6 10 M0 -10 l6 10 M16 -8 l6 10" stroke="#a0612c" stroke-width="3" stroke-linecap="round"/>`,
  soup: () => `<path d="M-40 -6 L40 -6 Q36 30 0 30 Q-36 30 -40 -6 Z" fill="#ef476f" ${sw}/><ellipse cx="0" cy="-6" rx="40" ry="8" fill="#ffb703" ${sw}/>
    <path d="M-12 -22 Q-6 -30 -12 -38 M6 -22 Q12 -30 6 -38" fill="none" stroke="#aaa" stroke-width="3" stroke-linecap="round"/>`,
  cup: (c = '#4cc9f0') => `<path d="M-20 -20 L20 -20 L16 24 L-16 24 Z" fill="${c}" ${sw}/><path d="M20 -10 Q36 -8 32 6 Q28 14 18 12" fill="none" ${sw}/><ellipse cx="0" cy="-20" rx="20" ry="5" fill="#fff" ${sw}/>`,
  table: () => `<rect x="-60" y="-6" width="120" height="12" rx="4" fill="#c8945a" ${sw}/><rect x="-52" y="6" width="9" height="44" fill="#a0612c" ${sw}/><rect x="43" y="6" width="9" height="44" fill="#a0612c" ${sw}/>`,
  bed: () => `<rect x="-60" y="0" width="120" height="30" rx="6" fill="#a2d2ff" ${sw}/><rect x="-66" y="-30" width="12" height="80" rx="4" fill="#c8945a" ${sw}/><rect x="54" y="-6" width="12" height="56" rx="4" fill="#c8945a" ${sw}/><ellipse cx="-38" cy="-4" rx="16" ry="9" fill="#fff" ${sw}/>`,
  book: (c = '#06d6a0') => `<path d="M0 -20 Q-20 -28 -40 -20 L-40 20 Q-20 12 0 20 Z" fill="#fff" ${sw}/><path d="M0 -20 Q20 -28 40 -20 L40 20 Q20 12 0 20 Z" fill="#fff" ${sw}/>
    <path d="M-40 20 Q-20 12 0 20 Q20 12 40 20 L40 26 Q20 18 0 26 Q-20 18 -40 26 Z" fill="${c}" ${sw}/>
    <path d="M-32 -10 L-8 -10 M-32 0 L-8 0 M8 -10 L32 -10 M8 0 L32 0" stroke="#999" stroke-width="2"/>`,
  umbrella: (c = '#f15bb5') => `<path d="M-44 0 Q-44 -40 0 -42 Q44 -40 44 0 Q33 -8 22 0 Q11 -8 0 0 Q-11 -8 -22 0 Q-33 -8 -44 0 Z" fill="${c}" ${sw}/><path d="M0 0 L0 40 Q0 48 -8 46" fill="none" ${sw}/>`,
  rainbow: () => ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5'].map((c, i) => `<path d="M${-90 + i * 10} 40 A${90 - i * 10} ${90 - i * 10} 0 0 1 ${90 - i * 10} 40" fill="none" stroke="${c}" stroke-width="10"/>`).join(''),
  hill: (c = '#95d5b2') => `<path d="M-120 50 Q0 -50 120 50 Z" fill="${c}"/>`,
  bush: () => `<path d="M-40 20 Q-46 -8 -20 -8 Q-14 -26 6 -18 Q26 -26 34 -4 Q50 2 40 20 Z" fill="#40916c" ${sw}/>`,
  gift: (c = '#06d6a0') => `<rect x="-26" y="-16" width="52" height="42" rx="4" fill="${c}" ${sw}/><rect x="-30" y="-24" width="60" height="12" rx="3" fill="${c}" ${sw}/><rect x="-5" y="-24" width="10" height="50" fill="#ef476f"/><path d="M0 -24 Q-20 -44 -14 -26 M0 -24 Q20 -44 14 -26" fill="none" stroke="#ef476f" stroke-width="5"/>`,
  shell: () => `<path d="M0 -20 L-26 14 Q0 26 26 14 Z" fill="#ffc6d0" ${sw}/><path d="M0 -20 L-12 18 M0 -20 L0 20 M0 -20 L12 18" stroke="${OUT}" stroke-width="2"/>`,
  bucket: (c = '#4cc9f0') => `<path d="M-20 -14 L20 -14 L14 22 L-14 22 Z" fill="${c}" ${sw}/><path d="M-20 -14 Q0 -40 20 -14" fill="none" ${sw}/>`,
  egg: () => `<ellipse cx="0" cy="0" rx="16" ry="20" fill="#fff8e7" ${sw}/>`,
  nest: () => `<ellipse cx="0" cy="8" rx="40" ry="14" fill="#a0612c" ${sw}/><path d="M-34 4 Q0 18 34 4 M-30 12 Q0 22 30 12" fill="none" stroke="#7a4a1e" stroke-width="2"/>`,
  carrot: () => `<path d="M-8 -20 L8 -20 L0 30 Z" fill="#fb8500" ${sw}/><path d="M0 -20 Q-10 -36 -4 -40 M0 -20 Q0 -40 4 -42 M0 -20 Q10 -34 12 -36" fill="none" stroke="#52b788" stroke-width="4" stroke-linecap="round"/>`,
  pot: () => `<path d="M-30 -10 L30 -10 L24 30 L-24 30 Z" fill="#e76f51" ${sw}/><rect x="-34" y="-18" width="68" height="10" rx="3" fill="#e76f51" ${sw}/>`,
  sprout: () => `<path d="M0 20 L0 -6" stroke="#2d6a4f" stroke-width="4"/><path d="M0 -4 Q-18 -14 -20 -26 Q-4 -22 0 -4 M0 -6 Q16 -20 22 -24 Q18 -8 0 -6" fill="#52b788" ${sw}/>`,
  drum: (c = '#ef476f') => `<rect x="-26" y="-14" width="52" height="34" fill="${c}" ${sw}/><ellipse cx="0" cy="-14" rx="26" ry="8" fill="#fff" ${sw}/><path d="M-26 -10 L-10 20 L6 -10 L22 20" fill="none" stroke="#ffd60a" stroke-width="3"/>`,
  guitar: () => `<rect x="-4" y="-60" width="8" height="40" fill="#8d5524" ${sw}/><circle cx="0" cy="-6" r="18" fill="#e9a35b" ${sw}/><circle cx="0" cy="18" r="22" fill="#e9a35b" ${sw}/><circle cx="0" cy="2" r="6" fill="${OUT}"/>`,
  sock: (c = '#06d6a0') => `<path d="M-10 -30 L10 -30 L10 6 Q30 8 28 22 Q26 30 4 28 L-10 26 Z" fill="${c}" ${sw}/><path d="M-10 -22 L10 -22 M-10 -14 L10 -14" stroke="#fff" stroke-width="3"/>`,
  key: () => `<circle cx="-18" cy="0" r="12" fill="#ffd60a" ${sw}/><circle cx="-18" cy="0" r="4" fill="#fff" ${sw}/><path d="M-6 0 L30 0 M20 0 L20 10 M28 0 L28 8" fill="none" ${sw}/>`,
  heart: (c = '#ef476f') => `<path d="M0 18 Q-30 -4 -18 -18 Q-6 -28 0 -12 Q6 -28 18 -18 Q30 -4 0 18 Z" fill="${c}" ${sw}/>`,
  pencil: () => `<path d="M-40 -6 L24 -6 L40 0 L24 6 L-40 6 Z" fill="#ffd60a" ${sw}/><path d="M24 -6 L40 0 L24 6 Z" fill="#f3dcc0" ${sw}/><rect x="-46" y="-6" width="8" height="12" fill="#ff9aa2" ${sw}/>`,
  snail: () => `<path d="M-40 30 L30 30 Q40 30 40 20 L36 6" fill="#c9e4a5" ${sw}/><circle cx="-6" cy="8" r="22" fill="#e9a35b" ${sw}/><path d="M-6 8 m-12 0 a12 12 0 1 1 12 12 a6 6 0 1 1 -6 -6" fill="none" stroke="${OUT}" stroke-width="2"/>
    <path d="M32 8 L30 -10 M40 8 L44 -8" ${sw}/><circle cx="30" cy="-10" r="3" fill="${OUT}"/><circle cx="44" cy="-8" r="3" fill="${OUT}"/>`,
  rock: () => `<path d="M-30 20 Q-34 -6 -10 -12 Q20 -18 30 4 Q36 20 20 22 Z" fill="#adb5bd" ${sw}/>`,
  wave: () => `<path d="M-60 0 Q-45 -14 -30 0 Q-15 14 0 0 Q15 -14 30 0 Q45 14 60 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
  window: () => `<rect x="-40" y="-36" width="80" height="72" fill="#1d3557" ${sw}/><path d="M0 -36 L0 36 M-40 0 L40 0" stroke="${OUT}" stroke-width="3"/>`,
  lamp: () => `<path d="M-20 -30 L20 -30 L28 0 L-28 0 Z" fill="#ffd166" ${sw}/><rect x="-3" y="0" width="6" height="40" fill="${OUT}"/><rect x="-18" y="38" width="36" height="8" rx="3" fill="${OUT}"/>`,
};

const BG = {
  day: `<rect width="400" height="260" fill="#bde0fe"/><rect y="190" width="400" height="70" fill="#95d5b2"/><path d="M0 190 Q100 176 200 190 T400 190 L400 196 L0 196 Z" fill="#74c69d"/>`,
  garden: `<rect width="400" height="260" fill="#caf0f8"/><rect y="180" width="400" height="80" fill="#80ed99"/><path d="M0 180 Q60 168 120 180 T240 180 T400 180 L400 190 L0 190 Z" fill="#57cc99"/>`,
  night: `<rect width="400" height="260" fill="#1d3557"/><rect y="200" width="400" height="60" fill="#2d6a4f"/>${[[30, 30], [90, 60], [160, 24], [330, 50], [250, 80], [370, 20], [60, 110], [200, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}`,
  sea: `<rect width="400" height="260" fill="#90e0ef"/><rect y="130" width="400" height="80" fill="#0096c7"/><rect y="200" width="400" height="60" fill="#ffe8a3"/><path d="M0 200 Q50 190 100 200 T200 200 T300 200 T400 200 L400 206 L0 206 Z" fill="#48cae4"/>`,
  underwater: `<rect width="400" height="260" fill="#0077b6"/><rect y="220" width="400" height="40" fill="#ffe8a3"/>${[[60, 60], [300, 100], [200, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#caf0f8" stroke-width="2"/>`).join('')}`,
  room: `<rect width="400" height="260" fill="#ffe5ec"/><rect y="200" width="400" height="60" fill="#deab90"/><path d="M0 200 L400 200" stroke="#3b2f2f" stroke-width="3"/>`,
  kitchen: `<rect width="400" height="260" fill="#fff1c1"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 40}" y="200" width="40" height="60" fill="${i % 2 ? '#e9edc9' : '#ccd5ae'}"/>`).join('')}`,
  rain: `<rect width="400" height="260" fill="#a9b8c9"/><rect y="195" width="400" height="65" fill="#74a57f"/>${Array.from({ length: 22 }, (_, i) => `<path d="M${(i * 37) % 400} ${(i * 53) % 170} l-5 14" stroke="#e0f4ff" stroke-width="2.5" stroke-linecap="round"/>`).join('')}`,
  school: `<rect width="400" height="260" fill="#cdeffd"/><rect y="200" width="400" height="60" fill="#b7e4c7"/><rect y="215" width="400" height="22" fill="#adb5bd"/><path d="M0 226 h400" stroke="#fff" stroke-width="3" stroke-dasharray="20 14"/>`,
  farm: `<rect width="400" height="260" fill="#ffe8d6"/><rect y="190" width="400" height="70" fill="#b5e48c"/>${[20, 60, 100, 300, 340, 380].map((x) => `<rect x="${x}" y="170" width="6" height="40" fill="#a0612c"/>`).join('')}<rect x="0" y="178" width="130" height="6" fill="#a0612c"/><rect x="290" y="178" width="110" height="6" fill="#a0612c"/>`,
  snow: `<rect width="400" height="260" fill="#dbeafe"/><rect y="190" width="400" height="70" fill="#fff"/>${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 41) % 400}" cy="${(i * 29) % 180}" r="3" fill="#fff"/>`).join('')}`,
  park: `<rect width="400" height="260" fill="#bde0fe"/><rect y="185" width="400" height="75" fill="#95d5b2"/><path d="M140 260 Q200 200 260 185 L290 185 Q230 210 200 260 Z" fill="#e9c46a"/>`,
};

function figure(item) {
  const fn = F[item.k];
  if (!fn) return '';
  const args = item.c ? (Array.isArray(item.c) ? item.c : [item.c]) : [];
  const s = item.s ?? 1;
  const flip = item.flip ? -1 : 1;
  return `<g transform="translate(${item.x} ${item.y}) scale(${s * flip} ${s})">${fn(...args)}</g>`;
}

/** Devuelve el SVG completo de una escena. */
export function renderScene(scene, { title = '', className = 'scene' } = {}) {
  const bg = BG[scene.bg] || BG.day;
  const items = (scene.items || []).map(figure).join('');
  const t = title ? `<title>${title.replace(/</g, '&lt;')}</title>` : '';
  return `<svg class="${className}" viewBox="0 0 400 260" role="img" xmlns="http://www.w3.org/2000/svg">${t}${bg}${items}</svg>`;
}

/** Dibuja una sola figura (para avatares, iconos de la pista, etc.). */
export function renderFigure(k, { size = 120, c, bg, title = '' } = {}) {
  const fig = figure({ k, x: 60, y: 62, s: 0.8, c });
  const back = bg ? `<circle cx="60" cy="60" r="58" fill="${bg}"/>` : '';
  const t = title ? `<title>${title}</title>` : '';
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" role="img" xmlns="http://www.w3.org/2000/svg">${t}${back}${fig}</svg>`;
}

export const AVATARS = [
  { k: 'cat', name: 'Gatito', bg: '#ffe5b4' },
  { k: 'dog', name: 'Perrito', bg: '#f3dcc0' },
  { k: 'rabbit', name: 'Conejita', bg: '#ffd6e0' },
  { k: 'bear', name: 'Osito', bg: '#e9d5c0' },
  { k: 'duck', name: 'Patito', bg: '#fff3b0' },
  { k: 'frog', name: 'Ranita', bg: '#c7f9cc' },
  { k: 'owl', name: 'Búho', bg: '#e6ccb2' },
  { k: 'lion', name: 'Leoncito', bg: '#ffe8a3' },
  { k: 'turtle', name: 'Tortuga', bg: '#d8f3dc' },
  { k: 'mouse', name: 'Ratoncito', bg: '#e2e2f0' },
  { k: 'bird', name: 'Pajarito', bg: '#caf0f8' },
  { k: 'fish', name: 'Pececito', bg: '#ffd6c9' },
];

export const FIGURES = Object.keys(F);
export const BACKGROUNDS = Object.keys(BG);

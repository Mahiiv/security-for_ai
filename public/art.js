const paths = {
  learn: "M12 6Q7 3 2 5v14Q7 17 12 20Q17 17 22 19V5Q17 3 12 6v14",
  lab: "M8 2h8M10 2v8L4 20q-1 2 2 2h12q3 0 2-2l-6-10V2M8 15h8",
  terms: "M5 3h14v18H5Q2 19 5 17h14M4 4v14M9 8h6m-6 4h4",
  search: "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  moon: "M21 14A10 10 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z",
  replay: "M3 11a9 9 0 1 1 2 7M3 4v7h7",
  pause: "M8 5v14m8-14v14",
  play: "M6 3v18l14-9Z",
  fold: "M2 7V4h8l3 3h9v13H2ZM2 10h20",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  level: "M5 20v-4m6 4V10m6 10V4",
  next: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
};
function icon(key, color = "none") {
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="${color}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
}
const laptop = `<path fill="#57b9ab" d="M-78 11V-92Q-78-103-67-103H61Q73-103 73-92V11Z"/><rect x="-69" y="-94" width="133" height="93" rx="5" fill="#eafff6"/><path fill="#409087" d="M-78 7H73L94 35Q95 45 85 45H-90Q-99 45-98 35Z"/><path fill="#8ae2cc" d="M-78 7H73L94 35H-98Z"/><path d="M-65 16H60M-69 22H64" stroke-dasharray="6 5"/><path d="M-20 30H16"/><rect x="-49" y="-74" width="92" height="44" rx="10" fill="white"/><path d="M-32-30v12l15-12" fill="white"/><path d="M-22-52H20" stroke-width="8" stroke-dasharray="1 19"/>`;
const bot = `<path d="M-25 10v29m50-29v29" stroke-width="19"/><rect x="-43" y="30" width="35" height="21" rx="10" fill="#9780e9"/><rect x="8" y="30" width="35" height="21" rx="10" fill="#9780e9"/><g fill="#b8a3ff"><rect x="-72" y="-37" width="26" height="56" rx="13" transform="rotate(18 -59 -9)"/><rect x="46" y="-37" width="26" height="56" rx="13" transform="rotate(-18 59 -9)"/><rect x="-48" y="-48" width="96" height="70" rx="23"/><path d="M0-115V-144"/><circle cy="-145" r="10" fill="#ffd369"/><rect x="-79" y="-95" width="158" height="39" rx="12"/><rect x="-66" y="-123" width="132" height="88" rx="30" fill="#cdbaff"/></g><path stroke="#f4eeff" d="M-54-94q1-19 22-19h35"/><rect x="-52" y="-104" width="104" height="57" rx="21" fill="#272438"/><path stroke="#88f2cf" stroke-width="10" d="M-26-85v11m52-11v11"/><path stroke="#fff" d="M-8-68q8 8 16 0"/><path fill="#ffdf75" d="M0-27Q2-11 16-8Q2-6 0 9Q-2-6-16-8Q-2-11 0-27Z"/>`;
const files = `<path fill="#eca13d" d="M-73 32V-87Q-73-98-62-98H-20L-3-80H58Q70-80 70-68V32Z"/><g fill="#fff9e7"><rect x="-57" y="-69" width="110" height="87" rx="4"/><rect x="-47" y="-57" width="110" height="87" rx="4"/></g><path fill="#ffcf69" d="M-73 32L-56-37Q-54-44-46-44H79Q87-44 85-35L68 33Q66 42 56 42H-64Q-74 42-73 32Z"/><path stroke="#ffe9a6" d="M-46-35H70"/><path fill="none" stroke-width="7" d="M-5 0v-10a13 13 0 0 1 26 0V0"/><rect x="-14" y="-5" width="44" height="32" rx="6" fill="#fff9e7"/><path d="M8 7v8" stroke-width="6"/>`;
const server = [0, -48, -96]
  .map(
    (y) =>
      `<g transform="translate(0 ${y})"><rect x="-72" y="-10" width="144" height="48" rx="9" fill="#ffc674"/><circle cx="-48" cy="14" r="7" fill="#76e0bc"/><path d="M-20 14h70" stroke-dasharray="5 9" stroke-width="12"/></g>`,
  )
  .join("");
function scene(labels, s, i) {
  const blocks = labels.split(",");
  return `<svg class="scene" viewBox="0 0 740 410" role="img" aria-label="${blocks.join(" to ")}"><g stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round"><path stroke-dasharray="6 9" d="M124 251L370 154 616 251"/><path d="M244 191l12 8-4 14m228-22 5 16-15 3"/>
<g stroke="#24202b" stroke-width="2"><g class="packet"><rect x="-15" y="-10" width="30" height="21" rx="4" fill="${s === 1 || s === 2 ? "#ff897f" : "#fffdf4"}"/><path d="M-13-8L0 2 13-8"/></g></g>
<path d="M225 106h18m-9-9v18M500 82h24m-12-12v24M60 144h12m-6-6v12M673 132h12m-6-6v12" stroke="var(--muted)"/></g>
${blocks
  .map((a, j) => {
    let x = [115, 370, 625][j],
      y = j === 1 ? 185 : 281;
    return `<g transform="translate(${x} ${y})"><ellipse rx="92" ry="15" fill="var(--ink)" opacity=".13"/><g stroke="#24202b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 -48) scale(.88)"><g class="${j === 1 ? "float" : ""}">${artwork(i)[j]}</g></g><rect x="-106" y="23" width="212" height="44" rx="22" stroke="var(--ink)" stroke-width="2.5" fill="${s === 3 && j === 1 ? "#98e6b4" : (s === 1 || s === 2) && j === 2 ? "#ffac96" : "var(--panel)"}"/><text y="52" text-anchor="middle" font-family="monospace" font-size="21" font-weight="bold" fill="${(s === 3 && j === 1) || ((s === 1 || s === 2) && j === 2) ? "#24202b" : "var(--ink)"}">${a}</text></g>`;
  })
  .join("")}
${s > 0 && s < 4 ? `<g transform="translate(500 205)" stroke="#25202f" stroke-width="3"><circle r="24" fill="${s === 3 ? "#88e6b6" : "#ff917c"}"/><path fill="none" stroke-width="5" stroke-linecap="round" d="${s === 3 ? "M-11 0l8 8L12-8" : "M0-12V2M0 11v1"}"/></g>` : ""}</svg>`;
}
const report = `<rect x="-59" y="-101" width="118" height="143" rx="10" fill="#fff5d5"/><rect x="-31" y="-112" width="62" height="21" rx="6" fill="#ffb360"/><path d="M-38-67H38M-38-50H9"/><path d="M-36 21v-35h17v35zm29 0v-55h17v55zm29 0V-4h17v25z" fill="#fb936f"/>`;
const mail = `<rect x="-83" y="-72" width="166" height="112" rx="10" fill="#ffcd72"/><path d="M-78 36L0-28 78 36" fill="#ffb04d"/><path d="M-80-68L0-6 80-68Z" fill="#ffe19f"/>`;
const calendar = `<rect x="-72" y="-91" width="144" height="132" rx="12" fill="#fff6df"/><path d="M-72-53V-80Q-72-91-60-91H60Q72-91 72-80V-53Z" fill="#f89975"/><path d="M-41-103v26m82-26v26" stroke-width="10"/><path d="M-45-28H49M-45-4H49M-45 20H49" stroke-dasharray="4 25" stroke-width="12"/>`;
const shield = `<path d="M0-120Q31-98 68-96V-45Q68 8 0 45Q-68 8-68-45V-96Q-31-98 0-120Z" fill="#bda5ff"/><path d="M-31-39l23 24 42-46" stroke-width="14" stroke="#272438" fill="none"/>`;
const queue =
  `<path d="M-92 30H92" stroke-width="12"/>` +
  [-59, 0, 59]
    .map(
      (x) =>
        `<g transform="translate(${x} 0)"><rect x="-25" y="-36" width="50" height="54" rx="8" fill="#c5adff"/><path d="M-12-12H12M-12 0H4"/></g>`,
    )
    .join("");
function artwork(i) {
  const a = [laptop, bot, files];
  if ([5].includes(i)) a[2] = mail;
  if ([1, 4, 6, 9, 10, 15, 19, 21, 22].includes(i)) a[2] = report;
  if ([2, 8, 18].includes(i)) a[2] = calendar;
  if ([12, 13, 14, 16, 17].includes(i)) a[2] = server;
  if ([3, 7, 13, 14, 15, 21].includes(i)) a[1] = shield;
  if ([17, 18].includes(i)) a[1] = queue;
  if ([5, 9, 16, 21, 22].includes(i)) a[0] = report;
  if (i === 22) a[0] = files;
  return a;
}

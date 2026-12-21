import React from 'react'
const B = ({ n: x, y, r = 3, c }) => <circle cx={x} cy={y} r={r} fill={c} />
const I = {
  tree: <><path d="M20 3l9 12h-5l8 11h-7l7 10H8l7-10H8l8-11h-5z" fill="#1f9d6b" /><rect x="18" y="35" width="4" height="6" fill="#8a5a3c" /><B n={20} y={5} r={3} c="#f6cd62" /><B n={15} y={26} c="#ff5b63" /><B n={25} y={17} c="#ff5b63" /><B n={22} y={30} c="#f6cd62" /></>,
  gift: <><rect x="5" y="17" width="30" height="20" rx="2" fill="#e63946" /><rect x="3" y="11" width="34" height="8" rx="2" fill="#ff6b73" /><rect x="18" y="11" width="4" height="26" fill="#f6cd62" /><path d="M20 11C13 1 6 6 12 11zM20 11C27 1 34 6 28 11z" fill="#f6cd62" /></>,
  bell: <><path d="M20 4a3 3 0 0 1 3 3c6 2 8 8 8 14l4 6H5l4-6c0-6 2-12 8-14a3 3 0 0 1 3-3z" fill="#f6cd62" /><B n={20} y={32} r={4} c="#d99a1c" /></>,
  star: <path d="M20 2l5.3 11.6 12.7 1.4-9.4 8.6 2.6 12.5L20 29.6 8.8 36.1l2.6-12.5L2 15l12.7-1.4z" fill="#f6cd62" />,
  flake: <path d="M20 3v34M5 11.5l30 17M5 28.5l30-17" stroke="#bfe6ff" strokeWidth="3.5" strokeLinecap="round" />,
  cookie: <><B n={20} y={20} r={17} c="#d4a15c" /><B n={14} y={14} r={2.6} c="#6b3f1f" /><B n={26} y={18} r={2.6} c="#6b3f1f" /><B n={17} y={27} r={2.6} c="#6b3f1f" /><B n={27} y={28} r={2} c="#6b3f1f" /></>,
  cane: <><path d="M12 38V14a8 8 0 0 1 16 0" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><path d="M12 38V14a8 8 0 0 1 16 0" fill="none" stroke="#e63946" strokeWidth="7" strokeDasharray="5 6" strokeLinecap="round" /></>,
  glass: <><g transform="rotate(-14 14 20)"><path d="M8 4h12l-2 16a4 4 0 0 1-8 0z" fill="#ffe08a" /><path d="M14 24v12M9 37h10" stroke="#e8c15a" strokeWidth="3" strokeLinecap="round" /></g><g transform="rotate(14 28 20)"><path d="M22 4h12l-2 16a4 4 0 0 1-8 0z" fill="#fff1b5" /><path d="M28 24v12M23 37h10" stroke="#e8c15a" strokeWidth="3" strokeLinecap="round" /></g></>,
  firework: <><g stroke="#ffcf5c" strokeWidth="3" strokeLinecap="round"><path d="M20 4v8M20 28v8M4 20h8M28 20h8M9 9l6 6M25 25l6 6M31 9l-6 6M15 25l-6 6" /></g><B n={20} y={20} r={3.5} c="#ff7ac0" /></>,
  heart: <path d="M20 36C-6 18 8 0 20 12C32 0 46 18 20 36z" fill="#ff4d8d" />,
  rose: <><B n={20} y={14} r={10} c="#e63946" /><path d="M14 14a6 6 0 0 1 12 0M16 11a4 4 0 0 1 8 0" stroke="#9d0b24" strokeWidth="2" fill="none" /><path d="M20 24v14" stroke="#1f9d6b" strokeWidth="3" /><path d="M20 32c6-6 10-2 10-2s-4 6-10 2z" fill="#1f9d6b" /></>,
  mail: <><rect x="3" y="9" width="34" height="24" rx="3" fill="#fff1f5" /><path d="M3 11l17 13 17-13" stroke="#ff4d8d" strokeWidth="3" fill="none" /><B n={20} y={24} r={4} c="#ff4d8d" /></>,
  pumpkin: <><ellipse cx="20" cy="24" rx="17" ry="13" fill="#ff8a1f" /><path d="M20 24m-8 -12q-6 12 0 24M20 11q-4 13 0 26M28 12q6 12 0 24" stroke="#d96500" strokeWidth="1.6" fill="none" /><path d="M20 12c-1-5 3-8 7-6" stroke="#3b8f3b" strokeWidth="3" fill="none" /><path d="M11 20l4-5 3 5zM22 20l3-5 4 5zM12 28q8 7 16 0" fill="#2a1235" stroke="#2a1235" strokeWidth="1.5" /></>,
  ghost: <><path d="M7 37V18a13 13 0 0 1 26 0v19l-4.3-4-4.3 4-4.4-4-4.4 4-4.3-4z" fill="#f4f0ff" /><B n={15} y={19} r={2.6} c="#2a1235" /><B n={25} y={19} r={2.6} c="#2a1235" /><ellipse cx="20" cy="27" rx="3" ry="3.5" fill="#2a1235" /></>,
  fullmoon: <><B n={20} y={20} r={18} c="#ffb347" /><B n={13} y={14} r={4} c="#e8933a" /><B n={26} y={24} r={5} c="#e8933a" /><B n={14} y={28} r={2.5} c="#e8933a" /></>,
  egg: <><ellipse cx="20" cy="23" rx="13" ry="17" fill="#f7c6d9" /><path d="M8 20Q20 28 32 20M9 29Q20 37 31 29" stroke="#fff" strokeWidth="3" fill="none" /><B n={20} y={13} r={2.4} c="#cdb8f0" /><B n={14} y={24} r={1.8} c="#f2d96b" /><B n={26} y={24} r={1.8} c="#f2d96b" /></>,
  tulip: <><path d="M20 40V21" stroke="#4aa37a" strokeWidth="3" strokeLinecap="round" /><path d="M20 36Q10 34 9 25Q16 27 20 35zM20 36Q30 34 31 25Q24 27 20 35z" fill="#4aa37a" /><path d="M11 8Q10 21 20 22Q30 21 29 8L24 13L20 5L16 13z" fill="#f4a3c4" /></>,
  moon: <><path d="M28 4a16 16 0 1 0 8 24A13 13 0 0 1 28 4z" fill="#f6cd62" /><path d="M33 6l1.4 3.2 3.4.3-2.6 2.2.8 3.3-3-1.8-3 1.8.8-3.3-2.6-2.2 3.4-.3z" fill="#fff3c4" /></>,
  lantern: <><rect x="14" y="2" width="12" height="4" rx="1" fill="#d99a1c" /><path d="M12 7h16l3 21-11 8-11-8z" fill="#14a37f" /><path d="M20 7v29M12 17h16" stroke="#f6cd62" strokeWidth="1.5" /><B n={20} y={21} r={5} c="#ffe08a" /></> }
export const Icon = ({ n, size = 36, style, className }) => <svg viewBox="0 0 40 42" width={size} height={size} style={style} className={className} aria-hidden="true">{I[n]}</svg>

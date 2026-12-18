// 직접 그린 SVG 일러스트와 아이콘. 실제 사진이 생기면 이 파일의 HeroArt를 사진으로 바꾸면 된다.

export function HeroArt() {
  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="강아지와 고양이가 나란히 앉아 있는 그림" className="hero-art">
      <circle cx="200" cy="180" r="150" fill="#d6e6f4" />
      <path
        d="M200 84 C176 68 164 54 164 40 A18 18 0 0 1 200 34 A18 18 0 0 1 236 40 C236 54 224 68 200 84 Z"
        fill="#9e1b1b"
      />

      {/* 강아지 */}
      <ellipse cx="140" cy="292" rx="56" ry="40" fill="#d9a56e" />
      <ellipse cx="140" cy="296" rx="28" ry="30" fill="#f6e2c6" />
      <ellipse cx="98" cy="202" rx="20" ry="38" fill="#a8703f" transform="rotate(-15 98 202)" />
      <ellipse cx="182" cy="202" rx="20" ry="38" fill="#a8703f" transform="rotate(15 182 202)" />
      <ellipse cx="140" cy="206" rx="52" ry="48" fill="#d9a56e" />
      <ellipse cx="140" cy="229" rx="26" ry="20" fill="#f6e2c6" />
      <ellipse cx="140" cy="240" rx="6" ry="8" fill="#e58a9a" />
      <ellipse cx="140" cy="218" rx="9" ry="6.5" fill="#2a2a2a" />
      <path d="M140 224 v7 M140 231 q-8 7 -14 2 M140 231 q8 7 14 2" stroke="#2a2a2a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="121" cy="196" r="5.5" fill="#2a2a2a" />
      <circle cx="159" cy="196" r="5.5" fill="#2a2a2a" />
      <circle cx="122.8" cy="194.2" r="1.8" fill="#fff" />
      <circle cx="160.8" cy="194.2" r="1.8" fill="#fff" />
      <rect x="108" y="250" width="64" height="10" rx="5" fill="#9e1b1b" />
      <circle cx="140" cy="266" r="5" fill="#f2c14e" />

      {/* 고양이 */}
      <ellipse cx="272" cy="296" rx="50" ry="38" fill="#9fb6cc" />
      <polygon points="232,186 238,140 264,172" fill="#9fb6cc" />
      <polygon points="240,178 242,156 256,171" fill="#f2b6c1" />
      <polygon points="312,186 306,140 280,172" fill="#9fb6cc" />
      <polygon points="304,178 302,156 288,171" fill="#f2b6c1" />
      <ellipse cx="272" cy="208" rx="46" ry="42" fill="#9fb6cc" />
      <path d="M264 172 v10 M272 170 v12 M280 172 v10" stroke="#7f9ab3" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="256" cy="203" rx="5" ry="7" fill="#1f3a52" />
      <ellipse cx="288" cy="203" rx="5" ry="7" fill="#1f3a52" />
      <circle cx="257.6" cy="200.4" r="1.8" fill="#fff" />
      <circle cx="289.6" cy="200.4" r="1.8" fill="#fff" />
      <polygon points="272,216 266,212 278,212" fill="#e58a9a" />
      <path d="M272 216 q-5 8 -11 4 M272 216 q5 8 11 4" stroke="#1f3a52" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M244 214 L218 210 M244 220 L219 223 M300 214 L326 210 M300 220 L325 223" stroke="#1f3a52" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="238" y="244" width="68" height="9" rx="4.5" fill="#005ca1" />

      <ellipse cx="200" cy="333" rx="150" ry="6" fill="#bcd3e6" />
    </svg>
  );
}

const PATHS = {
  shield: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  home: "M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z",
  lifebuoy: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M5.6 5.6l3.6 3.6 M14.8 14.8l3.6 3.6 M18.4 5.6l-3.6 3.6 M9.2 14.8l-3.6 3.6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l4.5 4.5",
  leaf: "M5 19c0-8 5-13 14-14 0 9-5 14-13 14z M5 19c3-5 6-8 10-10",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  chat: "M4 5h16v11H9l-5 4z",
  paw: "M12 12c-3 0-6 3.5-6 6 0 1.8 1.4 2.5 3 2.5 1 0 1.8-.5 3-.5s2 .5 3 .5c1.6 0 3-.7 3-2.5 0-2.5-3-6-6-6z M6 9.5a1.8 2.4 0 1 0 0-.01 M10 6.5a1.8 2.4 0 1 0 0-.01 M14 6.5a1.8 2.4 0 1 0 0-.01 M18 9.5a1.8 2.4 0 1 0 0-.01",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6 M17 11a3 3 0 1 0 0-6 M18 14c2.4.5 3.5 2.3 3.5 5",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 19a2 2 0 0 1 2-2h13",
  plus: "M12 5v14 M5 12h14",
  minus: "M5 12h14",
};

export function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

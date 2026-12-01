/**
 * 홈 오른쪽 일러스트: 서울이 보이는 창가의 작업 책상.
 * 색은 모두 토큰 유틸리티(fill-*, stroke-*)라 라이트·다크에 자동 대응한다.
 * 포인트 색은 창밖의 해(fill-warm) 하나뿐.
 */
export function DeskIllustration() {
  return (
    <svg
      viewBox="0 0 320 420"
      role="img"
      aria-label="창밖으로 남산타워가 보이는 서울의 작업 책상. 노트북, 커피, 아이의 장난감 블록과 가족 그림이 놓여 있고, 책상 밑에는 장난감 자동차와 공, 책이 있다."
      className="h-auto w-full"
    >
      {/* 창문과 바깥 풍경 */}
      <rect x="40" y="20" width="240" height="200" rx="6" className="fill-gray-100" />
      <circle cx="218" cy="92" r="16" className="fill-warm" />

      {/* 남산과 N서울타워 */}
      <path d="M40 200 Q105 138 185 200 V220 H40 Z" className="fill-gray-300" />
      <rect x="108.5" y="140" width="3" height="28" className="fill-gray-600" />
      <rect x="103.5" y="146" width="13" height="6" rx="2" className="fill-gray-600" />
      <rect x="109.25" y="126" width="1.5" height="14" className="fill-gray-600" />

      {/* 빌딩 스카이라인 */}
      <rect x="150" y="172" width="22" height="48" className="fill-gray-400" />
      <rect x="176" y="150" width="16" height="70" className="fill-gray-500" />
      <rect x="196" y="182" width="28" height="38" className="fill-gray-400" />
      <rect x="228" y="160" width="18" height="60" className="fill-gray-500" />
      <rect x="250" y="176" width="30" height="44" className="fill-gray-400" />

      {/* 창틀 */}
      <rect x="40" y="20" width="240" height="200" rx="6" fill="none" strokeWidth="2" className="stroke-gray-400" />
      <rect x="159" y="20" width="2" height="200" className="fill-gray-400" />
      <rect x="32" y="216" width="256" height="8" rx="2" className="fill-gray-300" />

      {/* 창에 붙인 아이 그림: 가족 세 명 */}
      <g transform="rotate(-6 70 46)">
        <rect x="52" y="32" width="38" height="28" rx="1" strokeWidth="1" className="fill-background-1 stroke-gray-400" />
        <rect x="68" y="29" width="6" height="5" className="fill-gray-300" />
        <g fill="none" strokeWidth="1.25" strokeLinecap="round" className="stroke-gray-800">
          <circle cx="61" cy="40" r="2.5" />
          <path d="M61 42.5 V50 M58 46 H64 M61 50 L59 54 M61 50 L63 54" />
          <circle cx="71" cy="40" r="2.5" />
          <path d="M71 42.5 V50 M68 46 H74 M71 50 L69 54 M71 50 L73 54" />
          <circle cx="80" cy="44" r="2" />
          <path d="M80 46 V50.5 M77.5 48 H82.5 M80 50.5 L78.5 54 M80 50.5 L81.5 54" />
        </g>
      </g>

      {/* 바닥과 러그 */}
      <rect x="0" y="392" width="320" height="28" className="fill-gray-100" />
      <ellipse cx="170" cy="397" rx="118" ry="9" className="fill-gray-300" />

      {/* 책상, 서랍장 */}
      <rect x="0" y="300" width="320" height="10" rx="2" className="fill-gray-700" />
      <rect x="292" y="310" width="8" height="82" className="fill-gray-600" />
      <rect x="22" y="310" width="62" height="82" rx="2" className="fill-gray-500" />
      <g className="fill-gray-600">
        <rect x="22" y="336" width="62" height="1.5" />
        <rect x="22" y="363" width="62" height="1.5" />
      </g>
      <g className="fill-gray-700">
        <rect x="49" y="321" width="8" height="2.5" rx="1.25" />
        <rect x="49" y="348" width="8" height="2.5" rx="1.25" />
        <rect x="49" y="375" width="8" height="2.5" rx="1.25" />
      </g>

      {/* 노트북 충전 케이블과 멀티탭 */}
      <path d="M186 310 C 190 345, 236 345, 244 380" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-gray-600" />
      <rect x="230" y="380" width="40" height="10" rx="3" className="fill-gray-600" />
      <g className="fill-gray-800">
        <circle cx="244" cy="385" r="1.5" />
        <circle cx="253" cy="385" r="1.5" />
        <circle cx="262" cy="385" r="1.5" />
      </g>

      {/* 책 더미 */}
      <rect x="100" y="381" width="46" height="11" rx="1.5" className="fill-gray-600" />
      <rect x="104" y="372" width="38" height="9" rx="1.5" className="fill-gray-400" />
      <rect x="99" y="364" width="42" height="8" rx="1.5" className="fill-gray-500" />

      {/* 장난감 자동차와 공 */}
      <path d="M176 384 L181 376 L194 376 L199 384 Z" className="fill-gray-700" />
      <rect x="170" y="383" width="34" height="9" rx="3" className="fill-gray-700" />
      <rect x="183" y="378" width="9" height="5" rx="1" className="fill-gray-300" />
      <g className="fill-gray-900">
        <circle cx="178" cy="393" r="3.5" />
        <circle cx="196" cy="393" r="3.5" />
      </g>
      <circle cx="157" cy="385" r="7" className="fill-gray-400" />
      <path d="M150.5 383 Q157 388 163.5 383" fill="none" strokeWidth="1.25" className="stroke-gray-600" />

      {/* 아이 장난감 블록 */}
      <rect x="28" y="284" width="18" height="16" rx="1.5" className="fill-gray-400" />
      <rect x="31" y="269" width="14" height="15" rx="1.5" className="fill-gray-300" />
      <path d="M30 269 L38 259 L46 269 Z" className="fill-gray-500" />

      {/* 노트북과 코드 */}
      <rect x="82" y="222" width="96" height="72" rx="4" className="fill-gray-800" />
      <rect x="86" y="226" width="88" height="64" rx="2" className="fill-background-2" />
      <g className="fill-gray-500">
        <rect x="92" y="234" width="40" height="3" rx="1.5" />
        <rect x="100" y="242" width="56" height="3" rx="1.5" />
        <rect x="100" y="250" width="32" height="3" rx="1.5" />
        <rect x="108" y="258" width="44" height="3" rx="1.5" />
        <rect x="100" y="266" width="24" height="3" rx="1.5" />
        <rect x="92" y="274" width="16" height="3" rx="1.5" />
      </g>
      <path d="M70 300 L190 300 L182 294 L78 294 Z" className="fill-gray-600" />

      {/* 커피 */}
      <g fill="none" strokeWidth="1.5" strokeLinecap="round" className="stroke-gray-500">
        <path d="M215 264 q-4 -6 0 -12 q4 -6 0 -12" />
        <path d="M225 264 q-4 -6 0 -12 q4 -6 0 -12" />
      </g>
      <rect x="208" y="272" width="24" height="28" rx="3" className="fill-gray-500" />
      <path d="M232 279 h3 a6.5 6.5 0 0 1 0 13 h-3" fill="none" strokeWidth="3" className="stroke-gray-500" />

      {/* 화분 */}
      <g className="fill-gray-400">
        <ellipse cx="257" cy="262" rx="6" ry="14" transform="rotate(-28 257 262)" />
        <ellipse cx="272" cy="261" rx="6" ry="14" transform="rotate(28 272 261)" />
      </g>
      <ellipse cx="264.5" cy="255" rx="5" ry="16" className="fill-gray-500" />
      <path d="M250 300 L279 300 L283 278 L246 278 Z" className="fill-gray-600" />
    </svg>
  );
}

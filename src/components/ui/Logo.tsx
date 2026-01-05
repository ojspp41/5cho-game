"use client";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={className}
      fill="none"
    >
      {/* 배경 원형 (그림자 포함) */}
      <circle cx="100" cy="105" r="85" fill="#EAB308" />
      <circle
        cx="100"
        cy="100"
        r="85"
        fill="#FACC15"
        stroke="#000000"
        strokeWidth="6"
      />
      {/* 상단 버튼 */}
      <rect
        x="85"
        y="5"
        width="30"
        height="20"
        rx="6"
        fill="#F97316"
        stroke="#000000"
        strokeWidth="4"
      />
      <rect
        x="92"
        y="0"
        width="16"
        height="8"
        rx="2"
        fill="#F97316"
        stroke="#000000"
        strokeWidth="3"
      />
      {/* 진동 효과 */}
      <path
        d="M70 20 Q60 10 70 0"
        stroke="#000000"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M130 20 Q140 10 130 0"
        stroke="#000000"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* 얼굴 영역 */}
      <circle
        cx="100"
        cy="105"
        r="65"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="4"
      />
      {/* 숫자 5 */}
      <text
        x="100"
        y="130"
        fontFamily="Arial, sans-serif"
        fontSize="85"
        fontWeight="900"
        fill="#DC2626"
        textAnchor="middle"
        stroke="#000000"
        strokeWidth="2.5"
      >
        5
      </text>
      {/* 시침 */}
      <line
        x1="100"
        y1="105"
        x2="135"
        y2="85"
        stroke="#000000"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="100" cy="105" r="6" fill="#000000" />
      {/* 땀방울 (긴장감) */}
      <path
        d="M155 60 C155 60, 145 70, 145 80 C145 88, 152 92, 158 92 C164 92, 170 88, 170 80 C170 70, 155 60, 155 60 Z"
        fill="#3B82F6"
        stroke="#000000"
        strokeWidth="2"
      />
      <path
        d="M45 120 C45 120, 35 130, 35 140 C35 148, 42 152, 48 152 C54 152, 60 148, 60 140 C60 130, 45 120, 45 120 Z"
        fill="#3B82F6"
        stroke="#000000"
        strokeWidth="2"
        transform="scale(0.8) translate(20, 20)"
      />
    </svg>
  );
}


import React from "react";
import { COLORS } from "../theme";

interface IconProps {
  size?: number;
  color?: string;
}

export const IconDroplet: React.FC<IconProps> = ({ size = 44, color = COLORS.water }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path
      d="M18 3.5C18 3.5 7 15.2 7 22.5C7 28.575 11.925 33.5 18 33.5C24.075 33.5 29 28.575 29 22.5C29 15.2 18 3.5 18 3.5Z"
      fill={color}
    />
    <path
      d="M13.5 21.5C13.5 24.5 15.5 27 18.2 27.6"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      opacity="0.75"
    />
  </svg>
);

export const IconLeaf: React.FC<IconProps> = ({ size = 44, color = COLORS.leaf }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path
      d="M15.5 30C9.5 29 6 24 6.5 17.5C7.2 9.5 16.5 6.5 29 5C29.5 16 25.5 28.5 15.5 30Z"
      fill={color}
    />
    <path
      d="M7 31C11 24 16.5 18.5 24 12.5"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      opacity="0.85"
    />
  </svg>
);

export const IconShieldCheck: React.FC<IconProps> = ({ size = 44, color = COLORS.blueDeep }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <path
      d="M18 3.5L6.5 8.5V17.5C6.5 25.2 11.4 31.3 18 33.5C24.6 31.3 29.5 25.2 29.5 17.5V8.5L18 3.5Z"
      fill={color}
    />
    <path
      d="M12.5 18.5L16.3 22.2L24 14.5"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconPatent: React.FC<IconProps> = ({ size = 44, color = COLORS.forest }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="15" r="10.5" fill={color} />
    <path d="M13 24L11 33L18 29.5L25 33L23 24" fill={COLORS.gold} />
    <path
      d="M13.5 15.2L16.8 18.3L22.8 12.2"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IconRecycleLeaf: React.FC<IconProps> = ({ size = 44, color = COLORS.green }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="14.5" fill={color} opacity="0.16" />
    <path
      d="M12 24C12 16 17 11 26 10C25 19 20 24 12 24Z"
      fill={color}
    />
    <path
      d="M10 26L19 17"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

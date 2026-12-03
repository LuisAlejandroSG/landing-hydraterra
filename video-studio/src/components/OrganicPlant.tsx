import React from "react";
import { COLORS } from "../theme";

interface OrganicPlantProps {
  /** Base X position in SVG space */
  x: number;
  /** Soil line Y position in SVG space */
  soilY: number;
  /** Growth factor 0..1 */
  growth: number;
  /** Droop factor 0 (healthy) .. 1 (thirsty/wilted) */
  droop?: number;
  /** Animation frame for gentle natural breeze sway */
  frame: number;
  /** Show subterranean animated roots */
  showRoots?: boolean;
  /** Root growth factor 0..1 */
  rootGrowth?: number;
  /** Overall scale multiplier */
  scale?: number;
}

/**
 * Planta botánica orgánica vectorizada con tallo curvo, hojas con nervaduras
 * y sistema radicular animado (nada de elipses rígidas).
 */
export const OrganicPlant: React.FC<OrganicPlantProps> = ({
  x,
  soilY,
  growth,
  droop = 0,
  frame,
  showRoots = false,
  rootGrowth = growth,
  scale = 1,
}) => {
  const g = Math.max(0.05, Math.min(1.2, growth));
  const sway = Math.sin(frame * 0.065) * 3.5 * (1 - droop * 0.6);
  const stemHeight = (75 + 215 * g) * scale;
  const bendX = sway + droop * 34 * scale;

  const topX = x + bendX;
  const topY = soilY - stemHeight + droop * 36 * scale;
  const ctrlX = x + bendX * 0.35;
  const ctrlY = soilY - stemHeight * 0.55;

  const leafScale = (0.35 + 0.65 * g) * scale;
  const leafDroopAngle = droop * 26;
  const upperLeafScale = Math.max(0, (g - 0.35) / 0.65) * scale;

  const rootDash = 420;
  const rootOffset = rootDash * (1 - Math.max(0, Math.min(1, rootGrowth)));

  return (
    <g>
      {/* Sistema radicular orgánico ramificado */}
      {showRoots && (
        <g
          fill="none"
          stroke="#F0DDB3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.92}
        >
          {/* Raíz principal central */}
          <path
            d={`M ${x} ${soilY} C ${x - 8} ${soilY + 65}, ${x + 14} ${soilY + 140}, ${x - 6} ${soilY + 245}`}
            strokeWidth={7.5 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={rootOffset}
          />
          {/* Rama izquierda */}
          <path
            d={`M ${x - 2} ${soilY + 26} C ${x - 45} ${soilY + 75}, ${x - 95} ${soilY + 125}, ${x - 145} ${soilY + 195}`}
            strokeWidth={6 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={rootOffset}
          />
          {/* Sub-rama izquierda */}
          <path
            d={`M ${x - 58} ${soilY + 95} C ${x - 78} ${soilY + 145}, ${x - 102} ${soilY + 185}, ${x - 92} ${soilY + 240}`}
            strokeWidth={4 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={Math.min(rootDash, rootOffset * 1.15)}
          />
          {/* Rama derecha */}
          <path
            d={`M ${x + 2} ${soilY + 32} C ${x + 52} ${soilY + 85}, ${x + 110} ${soilY + 130}, ${x + 158} ${soilY + 205}`}
            strokeWidth={6 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={rootOffset}
          />
          {/* Sub-rama derecha */}
          <path
            d={`M ${x + 68} ${soilY + 105} C ${x + 88} ${soilY + 155}, ${x + 108} ${soilY + 190}, ${x + 95} ${soilY + 250}`}
            strokeWidth={4 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={Math.min(rootDash, rootOffset * 1.15)}
          />
          {/* Raicillas secundarias finas */}
          <path
            d={`M ${x + 4} ${soilY + 125} C ${x - 32} ${soilY + 165}, ${x - 52} ${soilY + 205}, ${x - 42} ${soilY + 265}`}
            strokeWidth={3.2 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={Math.min(rootDash, rootOffset * 1.25)}
          />
          <path
            d={`M ${x + 8} ${soilY + 140} C ${x + 42} ${soilY + 182}, ${x + 62} ${soilY + 225}, ${x + 52} ${soilY + 275}`}
            strokeWidth={3.2 * scale}
            strokeDasharray={rootDash}
            strokeDashoffset={Math.min(rootDash, rootOffset * 1.25)}
          />
        </g>
      )}

      {/* Tallo principal con curva natural */}
      <path
        d={`M ${x} ${soilY + 6} Q ${ctrlX} ${ctrlY} ${topX} ${topY}`}
        stroke={droop > 0.5 ? "#7C9B47" : COLORS.green}
        strokeWidth={13 * scale}
        strokeLinecap="round"
        fill="none"
      />

      {/* Hoja izquierda principal */}
      <g
        transform={`translate(${topX}, ${topY + 34 * scale}) rotate(${-32 - leafDroopAngle + sway * 0.6}) scale(${leafScale})`}
      >
        <path
          d="M 0 0 C -38 -52, -130 -56, -162 -10 C -118 32, -40 36, 0 0 Z"
          fill={droop > 0.5 ? "#87AA4B" : "#44B554"}
        />
        <path
          d="M 0 0 C -46 -32, -116 -36, -152 -10 C -106 -16, -48 -14, 0 0 Z"
          fill="#78D46A"
          opacity="0.55"
        />
        <path
          d="M -6 -2 Q -78 -16 -144 -10"
          stroke="#C7F3AE"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </g>

      {/* Hoja derecha principal */}
      <g
        transform={`translate(${topX}, ${topY + 26 * scale}) rotate(${28 + leafDroopAngle + sway * 0.6}) scale(${leafScale})`}
      >
        <path
          d="M 0 0 C 38 -54, 132 -58, 166 -12 C 122 32, 42 36, 0 0 Z"
          fill={droop > 0.5 ? "#7B9C43" : "#2E9B4F"}
        />
        <path
          d="M 0 0 C 48 -32, 118 -36, 156 -12 C 110 -16, 48 -14, 0 0 Z"
          fill="#62C867"
          opacity="0.5"
        />
        <path
          d="M 6 -2 Q 80 -16 148 -12"
          stroke="#C7F3AE"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.65"
        />
      </g>

      {/* Brote superior nuevo (aparece al crecer la planta) */}
      {upperLeafScale > 0.02 && (
        <g transform={`translate(${topX}, ${topY}) scale(${upperLeafScale})`}>
          <g transform={`rotate(${-18 + sway * 0.9})`}>
            <path
              d="M 0 0 C -26 -42, -52 -96, -14 -138 C 22 -96, 16 -38, 0 0 Z"
              fill="#62CC64"
            />
            <path
              d="M -2 -8 Q -18 -64 -13 -120"
              stroke="#DCF8C9"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.75"
            />
          </g>
          <g transform={`rotate(${24 + sway * 0.8}) scale(0.86)`}>
            <path
              d="M 0 0 C 26 -40, 56 -88, 22 -128 C -14 -88, -14 -36, 0 0 Z"
              fill="#3AA855"
            />
            <path
              d="M 2 -8 Q 18 -58 19 -110"
              stroke="#C7F3AE"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </g>
        </g>
      )}
    </g>
  );
};

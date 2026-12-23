"use client";

/**
 * Renderizador estructurado y seguro (100% React, sin dangerouslySetInnerHTML)
 * para respuestas del Asistente Técnico de Andes GreenTech.
 *
 * Soporta:
 * - Párrafos separados con aire visual
 * - Subtítulos (## / ###)
 * - Listas numeradas de pasos (1. ..., 2. ..., 3. ...) con insignia numérica
 * - Listas con viñetas (- ..., * ..., • ...) con sangría limpia
 * - Negritas (**texto**) y enlaces oficiales clicables únicamente a https://andesgreentech.cl
 */

const OFFICIAL_URL_REGEX = /^https:\/\/andesgreentech\.cl(?:\/[^\s),.;]*)?$/;

function normalizeStructuredText(raw) {
  let text = String(raw || "")
    .replace(/\r\n/g, "\n")
    .replace(/\\n/g, "\n")
    .trim();

  if (!text) return "";

  const lines = text.split("\n");
  const normalizedLines = [];

  for (const rawLine of lines) {
    let line = rawLine;

    // Separar viñetas inline con "•" en líneas independientes
    if (/\s+•\s+/.test(line)) {
      line = line.replace(/\s+•\s+/g, "\n- ");
    }

    // Si una línea junta varios pasos numerados (ej: "Pasos: 1. Mezcla... 2. Riega...")
    // los separa de forma segura sin romper decimales (5.8) ni versiones (v2.0).
    if (/(?:^|[:.!?]\s+)1[.)]\s+/.test(line) && /\s+2[.)]\s+/.test(line)) {
      line = line.replace(
        /([:.!?])\s+(?=\d{1,2}[.)]\s+[A-ZÁÉÍÓÚÑ¡¿*])/g,
        "$1\n"
      );
    }

    for (const splitLine of line.split("\n")) {
      normalizedLines.push(splitLine);
    }
  }

  return normalizedLines.join("\n");
}

function renderInline(text, keyPrefix = "in") {
  const tokenRegex =
    /(\[[^\]]+\]\(https:\/\/andesgreentech\.cl[^\s)]*\)|\*\*[^*\n]+\*\*|https:\/\/andesgreentech\.cl[^\s),.;]*)/g;
  const parts = String(text || "").split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    const key = `${keyPrefix}_${idx}`;

    const mdLinkMatch = part.match(
      /^\[([^\]]+)\]\((https:\/\/andesgreentech\.cl[^\s)]*)\)$/
    );
    if (mdLinkMatch && OFFICIAL_URL_REGEX.test(mdLinkMatch[2])) {
      return (
        <a
          key={key}
          href={mdLinkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-[#154726] hover:text-[#5BAE38] break-words"
        >
          {mdLinkMatch[1]}
        </a>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const inner = part.slice(2, -2);
      return (
        <strong key={key} className="font-semibold text-[#154726]">
          {renderInline(inner, `${key}_b`)}
        </strong>
      );
    }

    if (OFFICIAL_URL_REGEX.test(part)) {
      return (
        <a
          key={key}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-[#154726] hover:text-[#5BAE38] break-all"
        >
          {part}
        </a>
      );
    }

    return <span key={key}>{part}</span>;
  });
}

function parseBlocks(rawText) {
  const normalized = normalizeStructuredText(rawText);
  if (!normalized) return [];

  const lines = normalized.split("\n");
  const blocks = [];
  let paragraphLines = [];
  let currentList = null;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({ type: "p", text: paragraphLines.join(" ") });
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (currentList && currentList.items.length > 0) {
      blocks.push(currentList);
      currentList = null;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", text: headingMatch[1].replace(/\*\*/g, "") });
      continue;
    }

    const orderedMatch = trimmed.match(/^(\d{1,2})[.)]\s+(.+)$/);
    if (orderedMatch) {
      flushParagraph();
      if (!currentList || currentList.type !== "ol") {
        flushList();
        currentList = { type: "ol", items: [] };
      }
      currentList.items.push({
        num: orderedMatch[1],
        text: orderedMatch[2],
      });
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:[-*•–—])\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      if (!currentList || currentList.type !== "ul") {
        flushList();
        currentList = { type: "ul", items: [] };
      }
      currentList.items.push({ text: bulletMatch[1] });
      continue;
    }

    flushList();
    paragraphLines.push(trimmed);
  }

  flushParagraph();
  flushList();

  return blocks;
}

export default function AssistantMessage({ text, compact = false }) {
  const blocks = parseBlocks(text);

  if (blocks.length === 0) {
    return null;
  }

  return (
    <div className={compact ? "space-y-2" : "space-y-3"}>
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return (
            <p
              key={`h_${idx}`}
              className={`font-display font-bold text-[#154726] ${
                compact ? "text-xs sm:text-[13.5px] pt-0.5" : "text-sm sm:text-base pt-1"
              }`}
            >
              {renderInline(block.text, `h_${idx}`)}
            </p>
          );
        }

        if (block.type === "ol") {
          return (
            <ol
              key={`ol_${idx}`}
              className={compact ? "space-y-1.5 pl-0.5" : "space-y-2.5 pl-0.5"}
            >
              {block.items.map((item, itemIdx) => (
                <li key={`oli_${idx}_${itemIdx}`} className="flex items-start gap-2.5">
                  <span
                    className={`inline-flex items-center justify-center rounded bg-[#ECF5E8] border border-[#5BAE38]/35 text-[#181D1A] font-bold shrink-0 ${
                      compact
                        ? "w-5 h-5 text-[10.5px] mt-0.5"
                        : "w-6 h-6 text-xs mt-0.5"
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="min-w-0 flex-1 leading-relaxed">
                    {renderInline(item.text, `oli_${idx}_${itemIdx}`)}
                  </div>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={`ul_${idx}`}
              className={compact ? "space-y-1.5 pl-1" : "space-y-2 pl-1"}
            >
              {block.items.map((item, itemIdx) => (
                <li key={`uli_${idx}_${itemIdx}`} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-[2px] bg-[#5BAE38] shrink-0 mt-[0.58em]"
                  />
                  <div className="min-w-0 flex-1 leading-relaxed">
                    {renderInline(item.text, `uli_${idx}_${itemIdx}`)}
                  </div>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={`p_${idx}`} className="leading-relaxed">
            {renderInline(block.text, `p_${idx}`)}
          </p>
        );
      })}
    </div>
  );
}

/* Hindi Pakhwada page (/hp/): the nine "… से जुड़ें" tiles, each opening its book collection. */

export interface HpCard {
  /** collection slug (books/?c=…) */
  slug: string;
  label: string;
  /** artwork in public/hp/assets/ */
  art: string;
}

export const HP_CARDS: HpCard[] = [
  { slug: "khud-se-judein", label: "ख़ुद से जुड़ें", art: "segment-kha.png" },
  { slug: "mitti-se-judein", label: "मिट्टी से जुड़ें", art: "segment-ma.png" },
  { slug: "vicharon-se-judein", label: "विचारों से जुड़ें", art: "segment-va.png" },
  { slug: "bhasha-se-judein", label: "भाषा से जुड़ें", art: "segment-bha.png" },
  { slug: "sawalon-se-dudein", label: "सवालों से जुड़ें", art: "segment-sa.png" },
  { slug: "yatraon-se-judein", label: "यात्राओं से जुड़ें", art: "segment-ya.png" },
  { slug: "virasat-se-judein", label: "विरासत से जुड़ें", art: "segment-va2.png" },
  { slug: "nai-kalam-se-judein", label: "नई कलम से जुड़ें", art: "segment-na.png" },
  { slug: "geeton-se-judein", label: "गीतों से जुड़ें", art: "segment-ga.png" },
];

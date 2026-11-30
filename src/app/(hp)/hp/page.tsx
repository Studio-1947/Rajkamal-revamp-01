import type { Metadata } from "next";
import { HpMain } from "@/components/hp/HpMain";

export const metadata: Metadata = {
  title: { absolute: "हिंदी पखवाड़ा | साथ जुड़ें, साथ पढ़ें" },
};

export default function HindiPakhwadaPage() {
  return <HpMain />;
}

"use client";

import { useEffect } from "react";
import { watchStrips } from "./strip";

/** Sideways chip strips on this page (see ./strip): wires up every strip now and as more appear. */
export function StripScript() {
  useEffect(() => watchStrips(), []);
  return null;
}

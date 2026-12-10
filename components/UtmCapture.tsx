"use client";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/track";
export default function UtmCapture() {
  useEffect(() => { captureAttribution(); }, []);
  return null;
}

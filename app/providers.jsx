"use client";
import { GameProvider } from "../lib/gameStore";

export default function Providers({ children }) {
  return <GameProvider>{children}</GameProvider>;
}

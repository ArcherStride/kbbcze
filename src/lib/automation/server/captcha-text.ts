// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ChallengeCharacterSet } from "../human-assistance.ts";

export function normalizeCaptchaText(
  text: string,
  charset: ChallengeCharacterSet = "alphanumeric",
): string {
  if (charset === "digits") return text.replace(/[^0-9]/g, "");
  return text.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
}

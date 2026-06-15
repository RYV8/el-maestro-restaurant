/**
 * Phase 2 entry point: a single locale (`fr`). Components should import the
 * named `dict` from this module so the eventual switch to `next-intl` only
 * needs to swap the export:
 *
 *   // Phase 2
 *   export const dict = fr;
 *
 *   // Phase 3
 *   import { useTranslations } from "next-intl";
 *   export const dict = useTranslations() as unknown as Dictionary;
 */

import { fr } from "@/i18n/fr";

export type { Dictionary } from "@/i18n/fr";
export const dict = fr;

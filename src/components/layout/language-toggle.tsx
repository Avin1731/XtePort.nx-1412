"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const { locale, t, toggleLocale } = useLanguage();

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleLocale}
      aria-label={t.nav.switchLanguage}
      title={t.nav.switchLanguage}
      className="h-9 cursor-pointer select-none gap-1.5 px-2.5 text-xs font-semibold"
    >
      <Languages className="h-4 w-4" />
      <span className="uppercase">{locale}</span>
    </Button>
  );
}

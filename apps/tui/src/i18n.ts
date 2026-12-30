import { initializeGT } from "gt-i18n";

// client-runtime resolves its messages through gt-i18n, which throws until a host sets it up.
// GT is ready before the promise returns; English is the source text and loads nothing.
void initializeGT({ defaultLocale: "en" });

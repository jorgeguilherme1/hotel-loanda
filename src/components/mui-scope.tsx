"use client";

import { useMemo, type ReactNode } from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { createMuiTheme } from "@/lib/mui-theme";
import type { Theme } from "@/lib/theme";

export function MuiScope({
  mode,
  children,
}: {
  mode: Theme;
  children: ReactNode;
}) {
  const theme = useMemo(() => createMuiTheme(mode), [mode]);

  return <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>;
}

"use client";

import { useMemo, type ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { useTheme } from "@/lib/theme";
import { createMuiTheme } from "@/lib/mui-theme";

export function MuiProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const muiTheme = useMemo(() => createMuiTheme(theme), [theme]);

  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
    </AppRouterCacheProvider>
  );
}

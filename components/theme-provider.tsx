"use client";

import {
  SpacemanThemeProvider,
  ThemeAnimationType,
} from "@space-man/react-theme-animation";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SpacemanThemeProvider
      defaultTheme="system"
      defaultColorTheme="default"
      animationType={ThemeAnimationType.BLUR_CIRCLE}
    >
      {children}
    </SpacemanThemeProvider>
  );
}

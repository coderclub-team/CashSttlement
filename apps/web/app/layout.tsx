import "../../../packages/theme/global.css";
import { ThemeProvider } from "../../../packages/theme";
import React from "react";

export const metadata = {
  title: "CashSttlement - POS",
  description: "Modern restaurant POS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The web initial preference will be 'system' and can be overridden by UI later
  return (
    <html lang="en">
      <body>
        <ThemeProvider initialPreference="system">
          <div className="min-h-screen bg-theme text-theme">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

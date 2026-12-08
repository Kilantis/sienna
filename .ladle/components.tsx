import type { GlobalProvider } from "@ladle/react";
import "../src/styles/index.css";

// Ladle's theme addon sets `data-theme` on <html>, which is what the tokens
// switch on, so both appearances are reachable from the toolbar.
export const Provider: GlobalProvider = ({ children }) => (
  <div style={{ padding: 16 }}>{children}</div>
);

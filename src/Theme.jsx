import { ThemeProvider } from "styled-components";
import { useState, useEffect } from "react";

// Define your theme
const theme = {
  global: {
    // Core palette
    primary: "#4285F4",   // your brand main (or custom1)
    secondary: "#34A853", // your brand accent (custom2)
    tertiary: "black",  // custom3
    quaternary: "white", // custom4

    // Text
    text: "#202124", // darker than pure black for readability

    // UI
    border: "#ccc",

    // Button states
    buttonHover: "#f0f0f0",   // slightly lighter than black
    buttonActiveHover: "#3d7ce0ff",  // pressed state

    blue: "#0072CE",
    red: "#e00909ff"
  }
};

export const Theme = ({ children }) => {
  // Keep theme name in localStorage just in case you need it later
  const storedTheme = localStorage.getItem("theme") || "light";
  const [currentTheme] = useState(storedTheme);

  // Always store "light" so it stays consistent
  useEffect(() => {
    localStorage.setItem("theme", "light");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
};

export { theme };

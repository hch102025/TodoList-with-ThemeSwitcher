/* eslint-disable react-refresh/only-export-components */
// Imports -------------------------------------------------------------
import { createContext, useContext, useEffect, useState } from "react";
// -------------------------------------------------------------------------------

// Creates the context
const ThemeContext = createContext();

// Custom hook for less imports
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
	// A boolean useState
	const [darkMode, setDarkMode] = useState(false);

	// Switches the useState to the opposite value (truefalse))
	function toggleTheme() {
		setDarkMode((mode) => !mode);
	}

	// Creates an attribute "theme" that can switch between dark and light whenever darkMode is checked
	// Use CSS for the visual changes.
	useEffect(() => {
		document.documentElement.setAttribute("theme", darkMode ? "dark" : "light");
	}, [darkMode]);

	return (
		// Exports the toggleTheme function and the darkMode usestate
		<ThemeContext.Provider value={{ toggleTheme, darkMode }}>
			{children}
		</ThemeContext.Provider>
	);
}

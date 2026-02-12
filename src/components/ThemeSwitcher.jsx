// Imports ---------------------------------------------------------------
import { useTheme } from "../context/ThemeContext";

import styles from "../styles/ThemeSwitcher.module.css";
// -----------------------------------------------------------------------

function ThemeSwitcher() {
	// imported function(toggleTheme) and useState(darkMode)
	const { toggleTheme, darkMode } = useTheme();

	return (
		<div className={styles.container}>
			{/* Shows Dark if darkmode is true, shows Light if darkmode is false */}
			<h2 className={styles.title}>
				Current theme: {darkMode ? "Dark" : "Light"}
			</h2>
			<button onClick={toggleTheme} className={styles.button}>
				{/* Shows Light if darkmode is true, shows Dark if darkmode is false. */}
				Change theme to {darkMode ? "Light" : "Dark"} mode
			</button>
		</div>
	);
}

export default ThemeSwitcher;

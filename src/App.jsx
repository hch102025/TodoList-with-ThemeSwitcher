// Imports ------------------------------------------------------------------
import ThemeSwitcher from "./components/ThemeSwitcher";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import { ThemeProvider } from "./context/ThemeContext";

import "./style.css";
// -----------------------------------------------------------------------------

function App() {
	return (
		<div className="app">
			<ThemeProvider>
				<ThemeSwitcher />
				<TodoForm />
				<TodoList />
			</ThemeProvider>
		</div>
	);
}

export default App;

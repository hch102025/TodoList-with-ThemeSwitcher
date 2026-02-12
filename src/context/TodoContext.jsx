/* eslint-disable react-refresh/only-export-components */
// Imports
import { createContext, useContext, useState } from "react";

// -------------------------------------------------
// Creates the context
export const TodoContext = createContext({});

// Creates a hook for less imports
export const useTodo = () => useContext(TodoContext);

// The Provider
export function TodoProvider({ children }) {
	// Stores the Todos
	const [todoData, setTodoData] = useState([]);

	// Stores the filtering
	const [filter, setFilter] = useState("all");

	// Adds a trim to the text that removes any whitespace, as well as makes sure that upi don' send in empty strings.
	// Adds in an object which consists of the todo list item keys
	function addTodo(text) {
		if (text.trim()) {
			setTodoData((prev) => [
				...prev,
				{
					id: crypto.randomUUID(),
					name: text,
					done: false,
					date: new Date(),
				},
			]);
		}
	}

	//Checks the id and returns a new list without that id.
	function removeTodo(id) {
		setTodoData((prev) => prev.filter((item) => item.id !== id));
	}

	// Toggles the done boolean to opposite value whenever its run
	function toggleTodo(id) {
		setTodoData((prev) =>
			// Maps through the list and checks if the id is the name, in which the done boolean will be switched to opposite
			prev.map((item) =>
				item.id === id ? { ...item, done: !item.done } : item,
			),
		);
	}

	// Checks the value and filters based on those values.
	const filterTodo =
		filter === "active"
			? todoData.filter((item) => !item.done)
			: filter === "done"
				? todoData.filter((item) => item.done)
				: todoData;

	// All the functions and usestates are stored so we can send all of them at once
	const providerObject = {
		todoData,
		setTodoData,
		filter,
		setFilter,
		addTodo,
		removeTodo,
		toggleTodo,
		filterTodo,
	};

	return (
		// Value makes it so that everything inside providedObject is available to all components within the provider.
		<TodoContext.Provider value={providerObject}>
			{children}
		</TodoContext.Provider>
	);
}

// ------------------------------------------------------------------------------------------

// Imports ------------------------------------------------------------------
import { useTodo } from "../context/TodoContext";
import { useState } from "react";

import TodoFilter from "./TodoFilter";

import styles from "../styles/TodoForm.module.css";
// ----------------------------------------------------------------------------

function TodoForm() {
	// Imported function from context
	const { addTodo } = useTodo();

	// to update the text input
	const [text, setText] = useState("");

	// Stops the page from reloading every submit, adds the updated text input and empties out the text again.
	function handleSubmit(event) {
		event.preventDefault();
		addTodo(text);
		setText("");
	}

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Todo List</h1>
			{/* Runs the handlesubmit function everyime user submits a task through the enter key or by pressing the "Add task" button */}
			<form onSubmit={handleSubmit}>
				<input
					type="text"
					// Makes sure the value is the same as the inputted text that the usestate has been updating
					value={text}
					// Updates at every single input
					onChange={(event) => setText(event.target.value)}
				/>
				<button type="submit">Add task</button>
			</form>
			<TodoFilter />
		</div>
	);
}

export default TodoForm;

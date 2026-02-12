// Imports ----------------------------------------------------------------
import { useTodo } from "../context/TodoContext";

import styles from "../styles/TodoItem.module.css";
// ------------------------------------------------------------------------

// Destructures the object imported from useTodo so we can grab the keys directly
function TodoItem({ id, name, done, date }) {
	// Imported function from context
	const { toggleTodo, removeTodo } = useTodo();

	// Formats the date to make it more readable, using the english Great Britain formatting
	const formattedDate = date.toLocaleString("en-GB");

	return (
		<li className={styles.container}>
			{/* Checks checkbox on and off by switching {done} key between true and false using the imported toggleTodo function */}
			<input type="checkbox" checked={done} onChange={() => toggleTodo(id)} />

			{/* Displays the name of what was inputted and submitted */}
			<p className={styles.title}>{name}</p>

			{/* A button that lets you remove a todo using the imported removeTodo function */}
			<button onClick={() => removeTodo(id)} className={styles.button}>
				X
			</button>

			{/* Displays date */}
			<p>{formattedDate}</p>
		</li>
	);
}

export default TodoItem;

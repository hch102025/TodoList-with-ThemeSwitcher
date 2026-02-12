// Imports ---------------------------------------------------------------------
import { useTodo } from "../context/TodoContext";
// -----------------------------------------------------------------------------

function TodoFilter() {
	// imported useState filter
	const { filter, setFilter } = useTodo();

	return (
		<div>
			{/* Depending on which value, filter the todolist to show todos with the same value*/}
			<select
				value={filter}
				onChange={(event) => setFilter(event.target.value)}>
				<option value="all">All</option>
				<option value="active">Active</option>
				<option value="done">Completed</option>
			</select>
		</div>
	);
}

export default TodoFilter;

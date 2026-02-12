// Imports -----------------------------------------------------------------------------------
import TodoItem from "./TodoItem";

import { useTodo } from "../context/TodoContext";
// ---------------------------------------------------------------------------------------------

function TodoList() {
	// Imported function and useState from context
	const { filterTodo, filter } = useTodo();

	// Shows Text if the todolist is empty
	if (filterTodo.length === 0) {
		// Switches between the different filters and displays text based on filter value
		switch (filter) {
			case "active":
				return <h1>No active todos at the moment</h1>;

			case "done":
				return <h1>No Completed todos at the moment</h1>;

			// for filter value "all"
			default:
				return (
					<>
						<h1>It's pretty empty in here</h1>
						<p>Add you first Todo!</p>
					</>
				);
		}
	}

	return (
		<ul>
			{/* Maps/Loops through the filtered todo list and returns a TodoItem alongside the destructured item to use in the TodoItem component */}
			{filterTodo.map((item) => {
				// Key to make sure every item is unique. Safe guarding incase of errors related to ids during mapping process
				return <TodoItem key={item.id} {...item} />;
			})}
		</ul>
	);
}

export default TodoList;

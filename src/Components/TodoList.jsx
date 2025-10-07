import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  // 1. State Initialization
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState('');
  const [listInputs, setListInputs] = useState({});

  // 2. Add Heading
  const handleAddTodo = () => {
    if (headingInput.trim() !== '') {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput('');
    }
  };

  // 3. Handle List Input Change (per todo item)
  const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value });
  };

  // 4. Add List Item to Specific Heading
  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !== '') {
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);
      setListInputs({ ...listInputs, [index]: '' });
    }
  };

  // 5. Delete Heading (and its lists)
  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  return (
    <>
      <div className="todo-container">
        <h1 className="title">My Todo List</h1>

        {/* Input + Button to add heading */}
        <div className="input-container">
          <input
            type="text"
            className="heading-input"
            placeholder="Enter heading"
            value={headingInput}
            onChange={(e) => setHeadingInput(e.target.value)}
          />
          <button className="add-list-button" onClick={handleAddTodo}>
            Add Heading
          </button>
        </div>
      </div>

      {/* Main Todo List Display */}
      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <h3>{todo.heading}</h3>

            {/* Button to delete heading */}
            <button
              className="delete-button-heading"
              onClick={() => handleDeleteTodo(index)}
            >
              Delete
            </button>

            {/* Input and button to add list items under this heading */}
            <div className="heading_todo">
              <input
                type="text"
                value={listInputs[index] || ''}
                onChange={(e) =>
                  handleListInputChange(index, e.target.value)
                }
                placeholder="Enter list item"
              />
              <button onClick={() => handleAddList(index)}>Add List</button>
            </div>

            {/* Displaying list items */}
            <ul>
              {todo.lists.map((item, listIndex) => (
                <li key={listIndex}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default TodoList;

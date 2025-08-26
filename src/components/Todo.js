import { Circle, CheckCircle, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";


const Todo = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  //  quand darkMode change, on ajoute/retire la classe sur le body
  useEffect(() => {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const Button = ({ label, className, onClick, disabled }) => (
    <button className={`btn ${className}`} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );

  const handleAddTodo = () => {
    const text = newTodo.trim();
    if (!text) return;
    setTodos([...todos, { id: crypto.randomUUID(), text, done: false }]);
    setNewTodo("");
  };

  const handleToggle = (id) =>
    setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)));

  const handleDelete = (id) => {
    if (editingId === id) cancelEdit();
    setTodos(todos.filter(t => t.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = () => {
    const text = editingText.trim();
    if (!text) return;
    setTodos(todos.map(t => (t.id === editingId ? { ...t, text } : t)));
    cancelEdit();
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <div className="todo-container">
      <div className="toggle-mode" onClick={toggleDarkMode}>
        {darkMode ? <Sun color="#FFD700" /> : <Moon color="#333" />}
      </div>

      <h2 className="title">🚀 Ma Todo List de Luxe</h2>

      <div className="input-group">
        <input
          type="text"
          className="input"
          placeholder="✨ Ajouter une tâche incroyable..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
        />
        <Button className="btn-success" label="Add" onClick={handleAddTodo} />
      </div>

      <div className="todos">
        {todos.length === 0 && (
          <div className="empty">🌌 Aucune tâche pour l’instant. Commence à en ajouter !</div>
        )}
        {todos.map(todo => {
          const isEditing = editingId === todo.id;
          return (
            <div key={todo.id} className="todo-item">
              <div className="icon" onClick={() => handleToggle(todo.id)}>
                {todo.done ? <CheckCircle color="#2cd9ff" /> : <Circle color="#ff6ec7" />}
              </div>

              <div className={`todo-text ${todo.done ? "done" : ""}`}>
                {isEditing ? (
                  <input
                    autoFocus
                    type="text"
                    className="input"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={handleEditKeyDown}
                  />
                ) : (
                  todo.text
                )}
              </div>

              <div className="actions">
                {isEditing ? (
                  <>
                    <Button label="Save" className="btn-primary" onClick={saveEdit} disabled={!editingText.trim()} />
                    <Button label="Cancel" className="btn-secondary" onClick={cancelEdit} />
                  </>
                ) : (
                  <>
                    <Button label="Edit" className="btn-warning" onClick={() => startEdit(todo)} />
                    <Button label="Delete" className="btn-danger" onClick={() => handleDelete(todo.id)} />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Todo;

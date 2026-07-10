import {useState} from "react";
import type {Todo} from "../types/Todo";

type TodoItemProps = {
    todo: Todo;
    onDelete: () => void;
    onCheck: () => void;
    onEdit: (id: number, text: string) => void;
};

const TodoItem = ({todo, onDelete, onCheck, onEdit}: TodoItemProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const saveEdit = () => {
        onEdit(todo.id, editText);
        setIsEditing(false)
    }
    
    return (
        <li className={todo.completed ? "todo-item completed" : "todo-item"}>

            <div className="todo-left">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={onCheck}
                />

                {
                    isEditing ? (
                        <input
                            type="text"
                            value={editText}
                            onChange={(event) => setEditText(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    saveEdit();
                                }
                                if (event.key === "Escape") {
                                    setEditText(todo.text);
                                    setIsEditing(false);
                                }
                            }}
                        />
                    ) : (
                        <span
                            className={todo.completed ? "todo-text completed" : "todo-text"}
                        >
                            {todo.text}
                        </span>
                    )
                }
            </div>

            <div className="todo-right">
                {
                    isEditing ? (
                        <button onClick={saveEdit}>保存</button>
                    ) : (
                        <button className="edit-button"
                            onClick={() => {
                                setEditText(todo.text);
                                setIsEditing(true);
                            }}
                        >
                            編集
                        </button>
                    )
                }

                <button className="delete-button" onClick={onDelete}>削除</button>
            </div>

        </li>
    );
};

export default TodoItem;
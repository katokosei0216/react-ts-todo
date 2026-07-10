type TodoInputProps = {
    text: string;
    setText: (text: string) => void;
    addTodo: () => void;
};

const TodoInput = ({text, setText, addTodo}: TodoInputProps) => {
    return (
        <>
            <div className="todo-form">
                <input
                className="todo-input"
                type="text"
                placeholder="Todoを入力してください"
                value = {text}
                onChange={(event) => setText(event.target.value)} 
                onKeyDown={(event) => {if(event.key === "Enter") {addTodo()}}}
                />

                <button className="add-button" onClick={addTodo}>追加</button>
            </div>
        </>
    );
};

export default TodoInput;
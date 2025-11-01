import { useEffect, useState } from "react"
import { onAddTodo, onFetchAllTodos, onDeleteTodo } from "@/features/todo/services"
import styles from './TodoView.module.css'

const TodoView = ({ loggedInUser }) => {
    const [todos, settodos] = useState([])
    const [taskName, settaskName] = useState('')

    useEffect(() => {
        handleFetchTodos()
    }, [])

    const handleFetchTodos = async () => {
        try {
            const res = await onFetchAllTodos()
            settodos(res)
        } catch (error) {
            console.log("Error fetching todos:", error);
        }
    }

    const handleAddTodo = async () => {
        try {
            const res = await onAddTodo(taskName, loggedInUser)
            console.log("Add Todo Response:", res);
            settaskName('')
            handleFetchTodos()
        } catch (error) {
            console.log("Error adding todo:", error);

        }
    }

    const handleDeleteTodo = async (id) => {
        try {
            const res = await onDeleteTodo(id)
            handleFetchTodos()
        } catch (error) {
            console.log("Error deleting todo:", error);
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Todo List</h1>
                <span className={styles.userInfo}>Logged in as: {loggedInUser}</span>
            </div>
            
            <div className={styles.inputContainer}>
                <input 
                    className={styles.input}
                    value={taskName} 
                    onChange={(e) => settaskName(e.target.value)} 
                    type="text" 
                    placeholder='What needs to be done?' 
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
                />
                <button className={styles.addButton} onClick={handleAddTodo}>Add Task</button>
            </div>
            
            <ul className={styles.todoList}>
                {todos.map((todo) => (
                    <li key={todo._id} className={styles.todoItem}>
                        <div className={styles.todoContent}>
                            <span className={styles.todoName}>{todo.name}</span>
                            <span className={styles.todoCreator}>Created by {todo.username}</span>
                        </div>
                        {loggedInUser === todo.username && (
                            <button 
                                className={styles.deleteButton}
                                onClick={() => handleDeleteTodo(todo._id)}
                            >
                                Delete
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export { TodoView }
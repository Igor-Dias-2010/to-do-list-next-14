"use client"

import { useState } from 'react'

export default function List() {
    const [tasks, setTasks] = useState([])
    const [input, setInput] = useState('')
    const [editingIndex, setEditingIndex] = useState(null)

    const handleInputChange = e => setInput(e.target.value)
    const handleEnterToAdd = e => { if (e.key === 'Enter') addOrEnter() }

    function addOrEnter() {
        if (input.trim() === '') return

        if (editingIndex !== null) {
            const updatedTask = [...tasks]
            updatedTask[editingIndex] = input
            setTasks(updatedTask)
            setEditingIndex(null)
        } else {
            setTasks([...tasks, input])
        }
        setInput('')
    }
    function editTask(index) {
        setInput(tasks[index])
        setEditingIndex(index)
    }
    function deleteTask(index) {
        setTasks(tasks.filter((_, i) => i !== index))
    }
    return (
        <div>
            <h1>To-do list</h1>
            <input type="text" value={input} placeholder='Type a task...' onChange={handleInputChange} onKeyDown={handleEnterToAdd} />
            <button onClick={addOrEnter}>{editingIndex !== null ? "Save" : "Add"}</button>

            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}
                        <button onClick={() => deleteTask(index)}>Delete</button>
                        <button onClick={() => editTask(index)}>Edit</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

import React, { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "reactni o'rganish", done: true },
    { id: 2, text: "uyga vazifa qilish", done: false },
    { id: 3, text: "kitob o'qish", done: true },
  ])

  const [text, setText] = useState("")
  const [search, setSearch] = useState("")
  const [editId, setEditId] = useState(null)

  const addTask = () => {
    if (!text.trim()) {
      alert("Vazifa yozing!")
      return
    }

    setTasks([...tasks, {
      id: Date.now(),
      text: text,
      done: false
    }])

    setText("")
  }
  const toggleTask = (id) => {
    setTasks(tasks.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }
  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id))
  }
  const filteredTasks = tasks.filter(item =>
    item.text.toLowerCase().includes(search.toLowerCase())
  )
  const completed = tasks.filter(item => item.done).length
  const active = tasks.length - completed
  const editTask = (id, value) => {
    setTasks(tasks.map(item =>
      item.id === id ? { ...item, text: value } : item
    ))
  }
  return (
    <div>
      <div className="min-h-screen bg-teal-700 flex justify-center items-center p-10">
        <div className="bg-white w-full max-w-3xl rounded-xl p-10">

          <h1 className="text-3xl font-bold">Vazifalarim</h1>

          <p className="text-gray-500 mt-2">
            {tasks.length} tadan {completed} tasi bajarildi
          </p>

          <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
            <div
              className="bg-teal-600 h-2 rounded-full"
              style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }}
            ></div>
          </div>

          <div className="flex gap-2 mt-4">
            <input
              type="text"
              placeholder="Yangi vazifa yozing..."
              className="border p-3 rounded-lg w-full"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button
              onClick={addTask}
              className="bg-teal-700 text-white px-5 rounded-lg"
            >
              Qo'shish
            </button>
          </div>
          <input
            type="text"
            placeholder="Vazifani qidirish..."
            className="border p-3 rounded-lg w-full mt-4"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />



          <div className="flex gap-3 bg-gray-100 p-2 rounded-lg mt-4">
            <button className="px-4 py-2">Hammasi {tasks.length}</button>
            <button className="px-4 py-2">Faol {active}</button>
            <button className="px-4 py-2">Bajarilgan {completed}</button>
          </div>

          <div className="mt-4 space-y-3">
            {filteredTasks.map(item => (
              <div key={item.id} className="border rounded-lg p-3 flex items-center gap-3">
                <input type="checkbox" checked={item.done} onChange={() => toggleTask(item.id)} />

                <span className="flex-1">
                  {item.text}
                </span>

                <button
                  onClick={() => {
                    const value = prompt("Yangi vazifa nomini yozing")
                    if (value && value.trim()) {
                      editTask(item.id, value)
                    }
                  }}
                  className="bg-gray-100 px-3 py-2 rounded-lg"
                >
                  🖋
                </button>

                <button className="bg-gray-100 px-3 py-2 rounded-lg" onClick={() => deleteTask(item.id)}>
                  🗑
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default App

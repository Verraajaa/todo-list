import { useState } from "react"

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task !== '') {
      setTasks([...tasks, {text: task, completed: false}])
      setTask('')
    }
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((item, i) => i !== index ))
  }

  const toggleTask = (index) => {
    setTasks(tasks.map((item, i) => i === index ? {...item, completed: !item.completed} : item ))
  }

  return(
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-5 shadow-xl rounded-2xl max-w-lg mx-auto mb-6">
        <h1 className="text-center text-3xl font-bold text-blue-600">
          My To-Do List
        </h1>

        <p className="mt-3 text-center text-gray-500">
          Manage your daily tasks easily!
        </p>
      </div>

      <div className="flex gap-2 max-w-lg mx-auto"> 
        <input type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Masukkan tugas....." className="border p-2 w-full rounded-lg" />
        <button onClick={addTask} className="bg-gray-400 px-6 rounded-lg font-semibold hover:bg-gray-500 text-white">Add</button>
      </div>

      <div className="max-w-lg mx-auto mt-6 space-y-3">
        {tasks.length === 0 && (
          <p className="text-center text-gray-400">Belum ada tugas. Tambahkn tugas anda!</p>
        )}
        {tasks.map((item, index) => (
          <div key={index} className="bg-white  p-4 rounded-xl shadow-lg flex items-center justify-between">
            <span onClick={() => toggleTask(index)} className={item.completed ? "text-gray-400 line-through cursor-pointer" : "text-gray-700 cursor-pointer"}>{item.text}</span>
            <button onClick={() => deleteTask(index)} className="bg-red-500 px-3 py-2 rounded-xl text-white hover:bg-red-600">Hapus</button>
          </div>
        ) )}
      </div>
    </div>
  )
}
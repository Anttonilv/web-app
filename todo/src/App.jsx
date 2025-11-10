import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Row from './components/Row.jsx'; 

const url = 'http://localhost:3001';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get(`${url}/tasks`)
      .then(res => setTasks(res.data))
      .catch(err => alert(err.response?.data?.error || 'Error loading tasks'));
  }, []);

  const addTask = () => {
    const description = task.trim();
    if (!description) return;

    axios.post(`${url}/tasks`, { description })
      .then(res => {
        setTasks([...tasks, res.data]); 
        setTask('');
      })
      .catch(err => alert(err.response?.data?.error || 'Error adding task'));
  };

  const deleteTask = (id) => {
    axios.delete(`${url}/tasks/${id}`)
      .then(() => setTasks(tasks.filter(t => t.id !== id)))
      .catch(err => alert(err.response?.data?.error || 'Error deleting task'));
  };

  return (
    <div className="App">
      <h1>Todos</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add new task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(item => (
          <Row item={item} key={item.id} deleteTask={deleteTask} />
        ))}
      </ul>
    </div>
  );
}

export default App;

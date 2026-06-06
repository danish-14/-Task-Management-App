import React, { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm'
import ProgressTracker from './components/ProgressTracker'
import TaskList from './components/TaskList'
// import './Style.css'
import './Style.css';
function App() {


  const [tasks, setTasks] = useState([]);

  useEffect(()=> {
    localStorage.setItem("tasks",JSON.stringify(tasks));
  },[tasks]);
  const addTask =(task)=>{
    setTasks([...tasks, task]);

  }

  const updateTask =(updatedTask, index) =>{
    const newtask = [...tasks];
    newtask[index] = updatedTask;

    setTasks(newtask);

  }
  const deleteTask =(index)=>{
   setTasks(tasks.filter((_, i) => i !== index));
     
  }

  const clearTasks = ()=>{
    setTasks([]); 
  }
  return (
    <div className='App'>
    <header>
      <h1 className='title'>taskBuddy</h1>
      <p className='tagline'> your friendly task manager</p>
    </header>
    <TaskForm addTask = {addTask}/>
    <TaskList tasks = {tasks}
    updateTask = {updateTask}
    deleteTask = {deleteTask} />
    <ProgressTracker tasks = {tasks}/>


    {tasks.length>0 && (


    <button className='clear-btn'
    onClick={clearTasks}
    >Clear All Tasks</button>)}
    </div>
    
    
  )
}

export default App

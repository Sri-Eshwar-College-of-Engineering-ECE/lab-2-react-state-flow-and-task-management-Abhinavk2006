import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTask, toggleTask, deleteTask } from '../features/tasksSlice'
import TaskList from './TaskList'
import AddTask from './AddTask'

const TaskDashboard = () => {
  const tasks = useSelector((state) => state.tasks.tasks)
  const dispatch = useDispatch()

  const handleAddTask = (text) => {
    dispatch(addTask(text))
  }

  const handleToggleTask = (id) => {
    dispatch(toggleTask(id))
  }

  const handleDeleteTask = (id) => {
    dispatch(deleteTask(id))
  }

  return (
    <div>
      <AddTask onAdd={handleAddTask} />
      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
      />
    </div>
  )
}

export default TaskDashboard
import React from 'react'
import { Provider } from 'react-redux'
import store from './store'
import TaskDashboard from './components/TaskDashboard'

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <h1>Task Management Dashboard</h1>
        <TaskDashboard />
      </div>
    </Provider>
  )
}

export default App
import './App.css'
import { TaskList } from './TaskList'
import { tasks } from "./tasks"


function App() {

  return (
    <>
      <div className="bg-gray-200 min-h-screen w-full pt-15">
        <div className="w-8/10 ml-[10%] text-4xl mb-5">Tasks</div>
        <TaskList tasks={tasks} />
      </div>
    </>
  )
}

export default App

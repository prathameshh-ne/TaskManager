import { useContext } from "react"
import { TaskContext } from "../context/Showtask";
import AddTask from "../components/AddTask";
import Delete from "../components/Delete";

const Home = () => {
    const {tasks}=useContext(TaskContext);

  return (
    <div className="bg-black min-h-screen text-white p-4  flex flex-col items-center justify-center">

      <h1 className="text-2xl mb-4">Task Manager</h1>

     {tasks.map((task) => (
      <div key={task.id}>
     <span>{task.title}</span>
     
      <Delete id={task.id} />
      
    </div>
  ))}
      <AddTask/>
    

    </div>
  )
}

export default Home

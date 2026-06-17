import { useContext } from "react"
import { TaskContext } from "../context/Showtask";
const Delete = ({id}) => {
    const {tasks,setTasks}=useContext(TaskContext);
  
  
      const deletetask=()=>{
      
            setTasks(tasks.filter((item)=>item.id!==id));
       
      }  
  return (
    <div className="bg-gray-800 text-white rounded m-2 px-5 py-3 font-medium w-34 sm:w-96 text-center">
      <button onClick={deletetask}>Delete</button>
    </div>
  )
}

export default Delete

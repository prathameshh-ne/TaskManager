import { useContext, useState } from "react"
import { TaskContext } from "../context/Showtask"
const AddTask = () => {
    const {tasks,setTasks}=useContext(TaskContext);
    const [input,setinput]=useState('');
    const naming=(e)=>{
        setinput(e.target.value);
        
    };
    const handlekey=(e)=>{
        if(e.key==='Enter'){
            addtask();
        }
    }
    const addtask=()=>{
        if(!input.trim())
            return;
        const newtask={
            id:Date.now(),
            title:input,
            completed:false

        }
        setTasks([...tasks,newtask]);
        setinput("");
    }
   
  return (
    <div className="flex gap-3 justify-center items-center" >
        <input onChange={naming} onKeyDown={handlekey} className="w-35 sm:w-67 m-auto py-2 px-4 bg-white text-black placeholder:text-gray-700 " type="text" placeholder="Add Your task"  value={input}/>
        <button className="bg-white py-2 px-4 rounded font-medium text-black " onClick={addtask} >Add task</button>
    </div>
  )
}

export default AddTask

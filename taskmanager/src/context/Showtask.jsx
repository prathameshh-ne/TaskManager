import {  createContext, useState } from "react";
//create context
export const TaskContext=createContext();

export const TaskProvider=({children})=>{
    const [tasks,setTasks]=useState([
        { id: 1, title: "Learn React", completed: false },
        { id: 2, title: "Build Project", completed: false },
        { id: 3, title: "Build Project and make website", completed: false },
        
    ]);


 return(
    <TaskContext.Provider value={{tasks,setTasks}}>
        {children}
    </TaskContext.Provider>
 )
}
import {useState} from "react";


const ToDo=()=>{
    const [tasks,setTasks]=useState([]);
    const [task,setTask]=useState("");
    const [editId,setEditId]=useState(null);

    const handleSubmit=(e)=>{
      e.preventDefault();
      if(!task.trim())return;
      
      if(editId){
          //edit item
          setTasks(tasks.map((t)=>(t.id===editId?{...t,text:task}:t)));
          setEditId(null);
      }
      else{
        // add item
        const newTask={id:Date.now(),text:task};
        setTasks([...tasks,newTask]);
      }
      setTask("");
    }

    const handleEdit=(taskItem)=>{
       setEditId(taskItem.id);
       setTask(taskItem.text);
    }

    const handleRemove=(id)=>{
      const filteredTasks=tasks.filter((t)=>(t.id!==id));
      setTasks(filteredTasks);
    }

    return(
        <>
           <h1>To Do List</h1>
           <form onSubmit={handleSubmit}>
               <input type="text" placeholder="Add your task" value={task} onChange={(e)=>setTask(e.target.value)}/>
               <button type="submit" >{editId?"Edit Task":"Add Task"}</button>
           </form>
           <div className="todoList">
              <ul>
              {tasks.map((task,index)=>(
                <li key={index}>{task.text}<button onClick={()=>handleEdit(task)}>Edit</button><button onClick={()=>handleRemove(task.id)}>Remove</button></li>
              ))}
              </ul>
           </div>
        </>
    );
}


export default ToDo;
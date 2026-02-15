import axios from "axios";
import { useEffect, useState } from "react";
import TodoList from "../components/TodosList";


function Todos (){
    const [FormData, setFormData]= useState({
        title:'',
        description:'',
        status: 'Pending', 
        priority: 'Medium'
    });
    const [tasks,setTasks] =useState([]);
    const token= localStorage.getItem('token');
     console.log("token:", token) 
    const handleInput= (e)=>{
        const {name,value}= e.target;

        setFormData(prev=>( {...prev, [name]:value

         }))
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
             const response = await axios.post('https://todo-backend-r1ns.onrender.com/todos/add',FormData,{
                headers:{
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json' 
                }
            })
            console.log("data",response)
            setFormData({ title: '', description: '', status: 'Pending', priority: 'Medium' })

        
           getTasks()

            
        } catch (error) {
            console.log(error.message)
        }
    }
    const getTasks = async()=>{
        try {
            const response = await axios.get('https://todo-backend-r1ns.onrender.com/todos',{
                headers:{
                        Authorization: `Bearer ${token}`
                }
            })
            console.log("data",response)
            setTasks(response.data.data)
        } catch (error) {
            
        }
    }
    useEffect(()=>{
        getTasks()
    },[])

    return(
        <div className="h-10 sm:h-15 lg:h-20">
        <div className="flex justify-center  ">
            <div className="bg-blue-500 px-2 py-2 m-2 w-full max-w-sm mx-auto rounded-3xl ">
                <form className="p-2 m-2 bg-blue-300 flex  flex-col" onSubmit={handleSubmit}>
                    <input type="text" name="title" value={FormData.title} placeholder="Enter task" onChange={handleInput} className="p-1 m-1 bg-blue-200 text-l"  />
                    <input type="text" name="description" value={FormData.description} placeholder="Enter description" onChange={handleInput} className="p-1 m-1 bg-blue-200 text-l" />
                    <select name="status" value={FormData.status} onChange={handleInput} className="p-1 m-1 bg-blue-200 text-l">
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <select name="priority" value={FormData.priority} onChange={handleInput} className="p-1 m-1 bg-blue-200 text-l">
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <div className="flex justify-center">
                        <button className="p-1 m-1 bg-pink-500 w-30 rounded-lg font-medium text-amber-50">Add Task</button>
                    </div>
   
                </form>

            </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                        {tasks.map(todo => (
                            <TodoList
                                key={todo.id} 
                                task={todo} 
                               
                            />
                        ))}

                    </div>

        </div>
    )
}
export default Todos;
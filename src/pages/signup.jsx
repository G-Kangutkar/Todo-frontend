import { useState } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";

function Signup (){

    const [inputData, setInputData] = useState({
        name:'',
        email:'',
        password:"",
        role:""
    });
    const navigate = useNavigate();
    const handleInputs = (e)=>{
        const {name,value} = e.target;

        setInputData(prev=>({
            ...prev, [name]:value
        }))
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const response = await axios.post('https://todo-backend-r1ns.onrender.com/api/signup',inputData);
            console.log('Signup successful!', response.data);
            alert('Account created successfully!');
            navigate('/login')
        } catch (error) {
            console.log('error at handling form submission',error.message)
        }
    }

    return (
        <div className="flex justify-center">
            <div className="bg-pink-400  p-4 m-3 w-83 rounded-3xl">

           
        <form onSubmit={handleSubmit} className="p-2 m-2 bg-pink-300 flex  flex-col text-center">
            <h2 className="text-lg mb-2 ">Signup Form</h2>
            <input type="text" name="name" value={inputData.name} placeholder="Enter name" onChange={handleInputs} className="p-1 m-1 bg-pink-200 text-sm "/> 
            <input type="email" name="email" value={inputData.email} placeholder="Enter emaiil" onChange={handleInputs} className="p-1 m-1 bg-pink-200 text-sm "/>
            <input type="password" name="password" value={inputData.password} placeholder="Enter password" onChange={handleInputs} className="p-1 m-1 bg-pink-200 text-sm" />
            <input type="text" name="role" value={inputData.role} placeholder="Enter role" onChange={handleInputs} className="p-1 m-1 bg-pink-200 text-sm"/> <br />
            <Link to="/login" className="text-blue-800 animate-bounce underline">already have a account? Login</Link>
            <div className="flex justify-center">
                 <button  className="p-1 m-1 bg-blue-600 w-30 rounded-lg font-medium text-amber-50" type="submit">Signup</button>
            </div>
           
        </form>

         </div>
        </div>
    )
}
export default Signup;

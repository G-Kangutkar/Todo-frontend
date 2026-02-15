import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login (){

    const [inputData, setInputData] = useState({
        email:'',
        password:""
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
            const response = await axios.post('https://todo-backend-r1ns.onrender.com/api/login',inputData);
            console.log('Full response:', response.data);
            console.log('Login successful!', response.data);
            alert('Login successfully!');

            const token = response?.data?.accessToken;
            console.log('Extracted token:', token);
            localStorage.setItem('token',token);
            navigate('/todos')
        } catch (error) {
            console.log('error at handling login form submission',error.message)
        }
    }

    return (
         <div className="flex justify-center">
            <div className="bg-pink-400  p-4 m-3 w-83 rounded-3xl">

            
        <form onSubmit={handleSubmit} className="p-2 m-2 bg-pink-300 flex  flex-col text-center">
            <h2 className="text-lg mb-2 ">Login Form</h2>
            
            <input type="email" name="email" value={inputData.email} placeholder="Enter emaiil" onChange={handleInputs} className="p-1 m-1 bg-pink-200 text-sm"/>
            <input type="password" name="password" value={inputData.password} placeholder="Enter password" onChange={handleInputs} className="p-1 m-1 bg-pink-200 text-sm " /><br />
            <div className="flex justify-center">
                 <button  className="p-1 m-1 bg-blue-600 w-30 rounded-lg font-medium text-amber-50" type="submit">Login</button>
            </div>
        </form>
        </div>
        </div>
    )
}
export default Login;

import React,{useState} from 'react'
import { Link,useNavigate } from 'react-router-dom'
import axios from "axios";
  
const Login =() => {
  const [formData,setFormData] = useState({
    email:'',
    password:'',
  })


const [errors,setErrors] = useState({})
const [valid,setValid]=useState(true)
const navigate=useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault();
    let isvalid=true;
    let validationErrors={}


    if(formData.email==="" || formData.email === null){
      isvalid=false;
      validationErrors.email="Email Required;"
    } else if(!/\S+@\S+\.\S+/.test(formData.email)) {
      isvalid=false;
      validationErrors.email="Email is not valid;"
    }

    if(formData.password ==="" || formData.password === null){
      isvalid=false;
      validationErrors.password="Password Required;"
    } else if(formData.password.length < 6) {
      isvalid=false;
      validationErrors.password="Password atleast 6 charac;"
    }
    
    axios.get('http://localhost:5002/users')
    .then(result => {
      result.data.map(user => {
        if(user.email === formData.email) {
          if(user.password === formData.password) {
            alert("Login Successfully")
            navigate('/users')
          } else {
            isvalid=false;
            validationErrors.password="Wrong Password"
          }
        } else if(formData.email !==""){
          isvalid=false;
          validationErrors.email="Wrong Email"
        }
  })
  setErrors(validationErrors)
  setValid(isvalid)
    })    
    .catch(err=>console.log(err))
  }

  return (
    <div className='flex flex-col items-center h-screen justify-center space-y-6'>
    
    <div className='flex justify-center mb-4'>
          <img src='https://static.vecteezy.com/system/resources/previews/000/550/731/original/user-icon-vector.jpg'
            className='w-30 h-30 rounded-full  border-black-800' />
    </div>
  
    <form onSubmit={handleLogin}>
      <div className='bg-black/20 p-15 rounded max-w-2xl border border-white/30 backdrop-blur-md'>
      <h2 className='text-2xl text-center font-bold mb-4'>Login</h2>
      
      {
        valid ? <></>:
        <span className='text-red-400'>
           {errors.email};
           {errors.password}
        </span>
      }
      
      <div className='mb-4'>
        <label htmlFor='email' className='block text-black-200'>Email</label>
        <input type='email' name='email' className='w-full px-3 py-2 border' onChange={(e) => setFormData({...formData,email:e.target.value})} placeholder='Enter Email'/>
      </div>
      <div className='mb-4'>
        <label htmlFor='password' className='block text-black-200'>Password</label>
        <input type='password' name='password' className='w-full px-3 py-2 border' onChange={(e) => setFormData({...formData,password:e.target.value})} placeholder='******'/>
      </div>
      
      <div className='mb-4'>
      <button type='submit' className='w-full cursor-pointer bg-blue-500 text-white py-2 rounded'>
        Login
      </button>
      </div>
      </div>
    </form>
    <p className='text-black-100'>If you don't have account,Please <Link to="/Sign Up" className="text-blue-500 hover:underline">Sign Up</Link>
    </p>
    </div>
  )
}

export default Login
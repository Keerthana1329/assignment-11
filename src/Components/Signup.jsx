import React , {useState} from 'react'
import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios';

const Signup = () => {
    const [formData,setFormData]=useState({
      fname:'',
      lname:'',
      email:'',
      password:'',
      cpassword:'',
  })

  const [errors,setErrors]=useState({})
  const [valid,setValid]=useState(true)
  const navigate=useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();
    let isvalid=true;
    let validationErrors = {}
    
    
    if(formData.fname === "" || formData.fname===null) {
      isvalid=false;
      validationErrors.fname="First name required"
    }
    
    if(formData.lname==="" || formData.lname===null) {
      isvalid=false;
      validationErrors.lname="Last name required"
    }
    
    if(formData.email==="" || formData.email===null) {
      isvalid=false;
      validationErrors.email="Email required"
    } else if(!/\S+@\S+\.\S+/.test(formData.email)) {
      isvalid=false;
      validationErrors.email="Email is not valid"
    }
    
    if(formData.password ==="" || formData.password === null){
      isvalid=false;
      validationErrors.password="Password Required"
    } else if(formData.password.length < 6) {
      isvalid = false;
      validationErrors.password="Password atleast 6 character"
    }

    if(formData.cpassword !== formData.password){
      isvalid=false;
      validationErrors.cpassword = "confirm Password not match"
    }

    setErrors(validationErrors)
    setValid(isvalid)

    if(Object.keys(validationErrors).length === 0) {
      axios.post('http://localhost:5002/users',formData)
      .then(() => {
        alert("Registered Successfully")
        navigate('/login')
      })
      .catch(err => console.log(err))
    }
  }
  return (
    <div>
      <div className='flex flex-col items-center h-screen justify-center space-y-6'>
      
    <form onSubmit={handleSubmit}>

      <div className='bg-black/20 px-30 py-10 rounded max-w-2xl border border-white/30 backdrop-blur-md'>
      <h2 className='text-2xl text-center font-bold mb-4'>Sign Up</h2>

      {
        valid ? <></>:
        <span className='text-red-400'>
           {errors.email};{errors.password};{errors.fname};{errors.lname};{errors.cpassword}
        </span>
      }

      <div className='mb-4'>
        <label htmlFor='First Name' className='block text-black-200'>First Name</label>
        <input type='text' name="fname" className='px-3 py-2 border' placeholder='Enter First Name' onChange={(e) => setFormData({...formData,fname:e.target.value})}/>
      </div>


      <div className='mb-4'>
        <label htmlFor='Last Name' className='block text-black-200'>Last Name</label>
        <input type='text' name='lname' className='w-full px-3 py-2 border' placeholder='Enter Last Name' onChange={(e) => setFormData({...formData,lname:e.target.value})}/>
      </div>
      
      
      <div className='mb-4'>
        <label htmlFor='email' className='block text-blck-200'>Email</label>
        <input type='email' name='email' className='w-full px-3 py-2 border' placeholder='Enter Email' onChange={(e) => setFormData({...formData,email:e.target.value})}/>
      </div>
      
      
      <div className='mb-4'>
        <label htmlFor='password' className='block text-black-200'>Password</label>
        <input type='password' name='password' className='w-full px-3 py-2 border' placeholder='******' onChange={(e) => setFormData({...formData,password:e.target.value})}/>
      </div>
      
      
      <div className='mb-4'>
        <label htmlFor='password' className='block text-black-200'>Confirm Password</label>
        <input type='password' name='confirmpassword' className='w-full px-3 py-2 border' placeholder='******' onChange={(e) => setFormData({...formData,cpassword:e.target.value})}/>
      </div>
      
      
      <div className='mb-4'>
      <button type='submit' className='w-full cursor-pointer bg-blue-500 text-white py-2 rounded'>
        Sign Up
      </button>
      </div>

    </div>
    </form>
    
    <p className='text-black-100'>If you have account,Please <Link to="/logIn" className="text-blue-500 hover:underline">Login Now</Link></p>
    </div>
    </div>
  )
}

export default Signup

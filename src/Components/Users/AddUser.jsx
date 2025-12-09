import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate,Link } from 'react-router-dom'

function AddUser() {
   
    const [user,setUser] = useState({
        user_name:'',
        department:'',
        description:'',
    })
    const navigate = useNavigate()

    const handleChange = (e) => {
        const {name,value} =e.target;
        setUser({...user,[name] : value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try{
          await axios.post('http://localhost:5002/users',user)
          alert("user added successfully!");
          navigate('/users');
    } catch (error) {
    console.error("Error adding user:", error);
    alert("Failed to add user.");
  }
}

  return (
    <div className='max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
        <h3 className='text-2xl text-center font-bold mb-6'>Add New User</h3>
        <form onSubmit={handleSubmit}>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
                <label htmlFor='user_name' className='text-sm font-medium text-gray-700'>Name</label>
                <input type='text' name='user_name' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md' placeholder='Enter Name' />
            </div>

            <div>
                <label htmlFor='user_email' className='text-sm font-medium text-gray-700'>Email</label>
                <input type='email' name='user_email' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md' placeholder='Enter Email' />
            </div>

            <div>
                <label htmlFor='user_eid' className='text-sm font-medium text-gray-700'>User Id</label>
                <input type='text' name='user_eid' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md' placeholder='Enter Id' />
            </div>

            <div>
                <label htmlFor='user_dob' className='text-sm font-medium text-gray-700'>Date of Birth</label>
                <input type='date' name='user_dob' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md' placeholder='DOB' />
            </div>

            <div>
              <label htmlFor='user_gen' className='text-sm font-medium text-gray-700'>Gender</label>
              <select name='user_gen' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md'>
                 
                <option value=''>Select Gender</option>
                <option value='male'>Male</option>
                <option value='female'>Female</option>
              </select>

            </div>
             
            <div>
              <label htmlFor='user_mar' className='text-sm font-medium text-gray-700'>Marital Status</label>
              <select name='user_mar' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md' >
                 
                <option value=''>Select Status</option>
                <option value='single'>Single</option>
                <option value='married'>Married</option>
              </select>

            </div>

            <div>
                <label htmlFor='designation' className='block text-sm font-medium text-gray-700'>Designation</label>
                <input type='text' name='designation' onChange={handleChange} className='mt-1 w-full p-2 border border-gray-300 rounded-md' placeholder='Designation'/>
            </div>

            <div>
                <label htmlFor='department' className='block text-sm font-medium text-gray-700'>Department</label>
                <select name='department' onChange={handleChange} className='mt-1 w-full p-2 border border-gray-300 rounded-md' placeholder='Department'>

                <option value=''>Select Department</option>
                <option value='hr'>HR</option>
                <option value='it'>IT</option>
                <option value='finance'>Finance</option>

                </select>
            </div>
           
            <div>
                <label htmlFor='password' className='block text-sm font-medium text-gray-700'>Password</label>
                <input type='password' name='password' onChange={handleChange} className='mt-1 w-full p-2 border border-gray-300 rounded-md' placeholder='******'/>
            </div>


            <div>
              <label htmlFor='role' className='text-sm font-medium text-gray-700'>Role</label>
              <select name='role' onChange={handleChange} className='mt-1 block w-full p-2 border border-gray-300 rounded-md' >
                 
                <option value=''>Select Role</option>
                <option value='admin'>Admin</option>
                <option value='employee'>User</option>
              </select>

            </div>

            <div>
                <label className='block text-sm font-medium text-gray-700'>Upload Image</label>
                <input type="file" accept="image/*"
              onChange={handleChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-emerald-200"/>
            </div>

            <button type='submit' className='w-full bg-blue-600 hover:bg-blue-700 cursor-pointer mt-6 text-green text-center font-bold py-2 px-4 rounded'>Add User</button>
       </div>
        </form>
      </div>

  )
}

export default AddUser

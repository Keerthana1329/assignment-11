import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useParams } from "react-router-dom";


function EditUser() {
   const { id } = useParams();

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    dob:"",
    department: "",
    description: "",
  
  });

  
   const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5002/users/${id}`, user);
      alert("Employee updated successfully!");
      navigate("/Users/UserList");
    } catch (error) {
      console.error("Error updating employee:", error);
    }
  };

  return (
     <div className="p-6 bg-gray-50 min-h-screen flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Edit Employee</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Employee Name
            </label>
            <input type="text" name="name" value={user.name}
              onChange={handleChange} required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter user name" />
          </div>

          
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Date of Birth
            </label>
            <input type="date" name="dob" value={user.dob}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500" />
          </div>

        
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Department
            </label>
            <input type="text" name="department" value={user.department}
              onChange={handleChange} required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter department name" />
          </div>

          
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea name="description" value={user.description}
              onChange={handleChange} rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500"
              placeholder="Short description...">
            </textarea>
          </div>

        
        <div className="flex justify-end space-x-3 pt-3">
            <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md"
              onClick={() => navigate("/Users/UsersList")}>
              Cancel
            </button>
            <button type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md">
              Update User
            </button>
          </div>
        </form>
      </div>
    </div>

  )
}

export default EditUser

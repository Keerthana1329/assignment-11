import React,{useState,useEffect} from 'react'
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ViewUser() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await axios.get(`http://localhost:5002/users/${id}`);
      setUser(res.data);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

   useEffect(() => {
    fetchUser();
  }, []);

  if (!user) {
    return (
      <div className="p-10 text-center text-gray-500 text-lg">
        Loading user details...
      </div>
    );
  }


  return (
     <div className="p-8 max-w-3xl mx-auto bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        User Details
      </h2>

      <div className="flex flex-col items-center mb-6">
        {user.image ? (
          <img src={user.image} alt="User" className="w-32 h-32 rounded-full object-cover border"/>
        ) : (
          <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
            No Image
          </div>
        )}
      </div>

       <div className="space-y-4">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Name:</span>
          <span>{user.name || user.fname || "N/A"}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Department:</span>
          <span>{user.department || "N/A"}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Date of Birth:</span>
          <span>{user.dob || "N/A"}</span>
        </div>

         <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Description:</span>
          <span>{user.description || "N/A"}</span>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/Users/UsersList"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Back to Users List
        </Link>
      </div>
    </div>


  )
}

export default ViewUser

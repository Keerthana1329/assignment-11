import React,{useState,useEffect} from 'react'
import axios from 'axios';
import {Link,useNavigate} from 'react-router-dom';


function UsersList() {
  const [user, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();


  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:5002/users");
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
         fetchUser();
  }, []);

  
  const handleEdit = (id) => {
    navigate(`/users/edit/${id}`);
  }

  const handleView = (id) => {
    navigate(`/users/view/${id}`);
  }

  const filteredLists = user.filter((user) =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-5">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Manage Users</h3>
      </div>

  
      <div className="flex justify-between items-center mb-6">
        <input type="text" className="px-4 py-2 border border-gray-300 rounded-md w-1/2" value={searchTerm} placeholder="Search By User name"
        onChange={(e) => setSearchTerm(e.target.value)} />
        <Link to="/users/add-user" className="px-4 py-2 bg-blue-500 rounded text-white hover:bg-blue-700">
         Add New User
        </Link>
      </div>


      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
      <table className="w-full border-collapse table-fixed">
      <thead className="bg-gray-200 text-gray-700 text-sm upeercase">
      <tr>
        <th className="px-4 py-3 text-left">S.No</th>
        <th className="px-4 py-3 text-left">Name</th>
        <th className="px-4 py-3 text-left">Department</th>
        <th className="px-4 py-3 text-center">Actions</th>
      
      </tr>
      </thead>
      
      
      <tbody>


         {
            filteredLists.length > 0 ? (
            filteredLists.map((user, index) => (
                  
                               
        <tr key={user.id}>
          <td className="px-4 py-3">{index + 1}</td>

          <td className="px-4 py-3">{user.name}</td>
          <td className="px-4 py-3">{user.department}</td>
          <td className="px-4 py-3 flex gap-2"> 
          <button onClick={() => handleView(user.id)} className="bg-green-400 hover:bg-green-500 text-white px-3 py-1 rounded" > View </button>
          <button onClick={() => handleEdit(user.id)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded" > Edit </button>
          </td>
          </tr>
         ))
        ) : (
      <tr>
        <td colSpan="4" className="border px-4 py-3 text-center text-gray-500" > No Records found </td>
      </tr>
        )}
    </tbody>
    </table>
    </div>
    </div>
  )
}

export default UsersList

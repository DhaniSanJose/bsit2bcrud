import React, {useEffect, useState} from "react";
import axios from 'axios';


function App(){
const [users, setUsers] = useState([]);
const [name, setName] = useState([]);
const [email, setEmail] = useState([]);
const [editingId, setEditingId] = useState(null)

// fetch users

const fetchUsers = async () =>{
  const res = await axios.get('http://localhost:5001/users');
  setUsers(res.data);
};


useEffect(()=>{
fetchUsers();
}, []);

//Create or Update

const handleSubmit = async (e) =>{
  e.preventDefault();

  if (editingId){
    // UPDATE
    await axios.put(`http://localhost:5001/users/${editingId}`, {name, email});
    setEditingId(null);
  } else{
    //CREATE
    await axios.post(`http://localhost:5001/users`, {name, email});
  }
  setName('');
  setEmail('');
  fetchUsers();
}
// DELETE
const handleDelete = async (id) =>{
await axios.delete(`http://localhost:5001/users/${id}`);
fetchUsers();
}

// EDIT
const handleEdit = (user) =>{
   setName(user.name);
  setEmail(user.email);
  setEditingId(user.id);
}



return(
  <div style={{padding: '20px'}}>
    <h2>CRUD</h2>
  {/* FORM */}


<form onSubmit={handleSubmit}>
<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=> setName(e.target.value)}
required
>
</input>
<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=> setEmail(e.target.value)}
required
>
</input>
<button
type="submit"
>
{editingId ? 'Update': 'Add'}
</button>
</form>



    <table border="1" cellPadding="10" style={{ margin: '20px'}}>
    <thead>
      <tr>
        <th>ID</th>
        <th>NAME</th>
        <th>EMAIL</th>
                <th>ACTION</th>
      </tr>
    </thead>
    <tbody>
      {users.map(user =>(
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>
            <button onClick={() => handleEdit(user)}>Edit</button>
             <button onClick={() => handleDelete(user.id)}>Delete</button>
          </td>
        </tr>

      ))}
    </tbody>
    </table>

  </div>
  
);

}

export default App;
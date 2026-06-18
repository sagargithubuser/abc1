import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  const getUsers = async () => {
    const res = await axios.get("http://localhost:5001/users");
    setUsers(res.data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  const addUser = async () => {
    await axios.post("http://localhost:5001/users", { name });
    setName("");
    getUsers();
  };

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5001/users/${id}`);
    getUsers();
  };

  const updateUser = async () => {
    await axios.put(`http://localhost:5001/users/${editId}`,{name});
    setEditId(null);
    setName("");
    getUsers();
  };

  return (
    <div>
      <h1>CRUD App</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      {
        editId ? (
          <button onClick={updateUser}>
            Update User
          </button>
        ) : (
          <button onClick={addUser}>
            Add User
          </button>
        )
      }

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}

            <button onClick={() => deleteUser(user.id)}>
              Delete
            </button>
            <button onClick={() => { setEditId(user.id); setName(user.name);}}>
            Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
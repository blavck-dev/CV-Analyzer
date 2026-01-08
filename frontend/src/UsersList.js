import React, { useEffect, useState } from "react";
import axios from "axios";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(response => setUsers(response.data))
      .catch(error => console.error("Error fetching users:", error));
  }, []);

  const handleAddUser = async () => {
    if (!name || !email) return alert("يرجى إدخال الاسم والبريد الإلكتروني");

    try {
      const response = await axios.post("http://localhost:5000/users", { name, email });
      setUsers([...users, response.data[0]]);
      setName("");
      setEmail("");
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  return (
    <div>
      <h2>قائمة المستخدمين</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>

      <h3>إضافة مستخدم جديد</h3>
      <input type="text" placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button onClick={handleAddUser}>إضافة</button>
    </div>
  );
};

export default UsersList;

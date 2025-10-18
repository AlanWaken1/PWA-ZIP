import {useEffect, useState} from 'react'
import { LoaderOne } from "../components/ui/loader.jsx";
import UsersTable from "../components/UsersTable.jsx";

const UserPage = () => {
    const [users, setUsers] = useState([])
    const [editUser, setEditUser] = useState(null);

    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

  const API_URL = 'https://jsonplaceholder.typicode.com/users'

/*  useEffect(() => {
    const fetchUsers = async () => {
      setError(null)
      setIsLoading(true)
      try {
        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`Unable to fetch users: ${res.status}`)
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        setError('Error de lectura: ' + err.message)
      } finally {
        setIsLoading(false)
      }
    }
    fetchUsers()
  }, [])*/

    useEffect(() => {
        fetch(API_URL)
        .then(res => res.json())
        .then(data => setUsers(data))
    }, []);


    const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, {method: 'DELETE'}).then( () => setUsers(users.filter(user => user.id !== id)) );
  }

  const handleSubmit = ({form, id}) => {
      if (editUser) {
        //Update
        fetch(`${API_URL}/${editUser.id}`, {
            method: 'PUT',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(form),
        })
            .then(res => res.json())
            .then(updated => {
                setUsers(users.map((user) => user.id === editUser.id ? updated : user));
            })

      }
  }

  if (isLoading) {
    return <h2><LoaderOne/></h2>
  }

  if (error) {
    return <h2>❓ Error: {error}</h2>
  }

  return (
    <UsersTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
  )
}
export default UserPage

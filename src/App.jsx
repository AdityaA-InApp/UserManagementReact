import UserForm from './components/UserForm'
import UserList from './components/UserList'
import {useState} from 'react'
import './App.css'

function App() {

  const [userList, setUserList] = useState([])

  const handleUserList = (user) => {
    setUserList([...userList, user])
  }

  const handleDelete = (id) => {
    setUserList(userList.filter((user) => user.id !== id))
  }

  return (    
    <div className="app">
      <h2>User Manager</h2>
      <UserForm userList={userList} handleUserList={handleUserList}/>
      <UserList userList={userList} handleDelete={handleDelete}/>
    </div>
  )
}

export default App

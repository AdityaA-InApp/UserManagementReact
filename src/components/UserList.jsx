import './UserInfo.css'
import UserInfo from './UserInfo'

function UserList(props) {

    const {userList, handleDelete} = props;
    console.log(userList)
    
    return (
    <div className="user-list">
        {userList.map((user) => (<UserInfo key={user.id} id={user.id} name={user.name} age={user.age} state={user.state} handleDelete={handleDelete}/>))}
    </div>
    )
}

export default UserList
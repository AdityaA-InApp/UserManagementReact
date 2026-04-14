import './UserInfo.css'

function UserInfo(props) {

    const {id, name, age, state, handleDelete} = props;

    return (
    <div className="user-info">
        <p><span>{name}</span></p>
        <p>Age: <span>{age}</span></p>
        <p>State: <span>{state}</span></p>
        <button onClick={() => handleDelete(id)}>Delete</button>
    </div>
    )
}

export default UserInfo
import './UserForm.css'
import { useState } from 'react'

function UserForm(props) {

    const {userList, handleUserList} = props;

    const [formData, setFormData] = useState({
        name: '',
        age: 18,
        state: ''
    })

    const setForm = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value})
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const newUser = {...formData, id:userList.length + 1}
        handleUserList(newUser);
    }

    return (
        <form className="user-form" onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={setForm}
                    required
                />
            </div>
            <div>
                <label htmlFor="age">Age</label>
                <input
                    type="number"
                    min={18}
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={setForm}
                    required
                />
            </div>
            <div>
                <label htmlFor="state">State</label>
                <select id="state" name="state" value={formData.state} onChange={setForm} required>
                    <option value="">-- Select a state --</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Jammu & Kashmir">Jammu & Kashmir</option>
                </select>
            </div>
            <button type="submit">Add User</button>
        </form>
    )
}

export default UserForm
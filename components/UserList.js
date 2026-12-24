import React from 'react'
import UserCard from './UserCard'
import avatar1 from '../images/avatar1.png'
import avatar2 from '../images/avatar2.png'

export default class UserList extends React.Component {
  state = {
    users: [
      { id: 1, name: 'Anna', age: 20, avatar: avatar1 },
      { id: 2, name: 'Tom', age: 22, avatar: avatar2 }
    ],
    name: '',
    age: '',
    avatar: avatar1
  }

  addUser = event => {
    event.preventDefault()
    const { users, name, age, avatar } = this.state
    if (!name.trim()) return

    const user = {
      id: users.length + 1,
      name: name.trim(),
      age: Number(age),
      avatar
    }

    this.setState({
      users: [...users, user],
      name: '',
      age: '',
      avatar: avatar1
    })
  }

  render() {
    const { users, name, age, avatar } = this.state

    return (
      <section>
        <form onSubmit={this.addUser}>
          <input
            placeholder="Name"
            value={name}
            onChange={event => this.setState({ name: event.target.value })}
            required
          />
          <input
            type="number"
            min="1"
            placeholder="Age"
            value={age}
            onChange={event => this.setState({ age: event.target.value })}
            required
          />
          <select
            aria-label="Avatar"
            value={avatar}
            onChange={event => this.setState({ avatar: event.target.value })}
          >
            <option value={avatar1}>Avatar 1</option>
            <option value={avatar2}>Avatar 2</option>
          </select>
          <button>Add User</button>
        </form>

        <div className="users">
          {users.map(user => (
            <UserCard
              key={user.id}
              name={user.name}
              age={user.age}
              avatar={user.avatar}
            />
          ))}
        </div>
      </section>
    )
  }
}

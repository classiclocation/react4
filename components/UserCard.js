import React from 'react'

export default function UserCard({ name, age, avatar }) {
  return (
    <article style={{ backgroundColor: 'white', padding: 16, borderRadius: 10, width: 180 }}>
      <img src={avatar} alt={name} width="90" style={{ borderRadius: '50%' }} />
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </article>
  )
}

import React from 'react'
import Header from './components/Header'
import UserList from './components/UserList'
import Footer from './components/Footer'

export default function App() {
  return (
    <main>
      <Header title="User List" />
      <UserList />
      <Footer text="My React App" />
    </main>
  )
}

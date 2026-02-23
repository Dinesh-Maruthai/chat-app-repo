import React, { useState } from 'react'
import './ChatList.css'

export default function ChatList({chat}) {

  const[user,setUser] = useState(chat)
  return (
    <div className='chatlist-container'>
      <p>{user.name}</p>  
      <p>{user.text}</p>
    </div>
  )
}

import React, { useState } from 'react'
import UserProfile from './UserProfile'
import ChatList from './ChatList'
import './SideBar.css'

export default function SideBar() {

  const[chat,setChat] = useState([
  { id: 1, name: "akash", text: "hii" },
  { id: 2, name: "arun", text: "good morning" },
  { id: 3, name: "vijay", text: "how are you?" },
  { id: 4, name: "kumar", text: "let's meet today" },
  { id: 5, name: "surya", text: "did you complete task?" },
  { id: 6, name: "rahul", text: "call me back" },
  { id: 7, name: "priya", text: "see you soon" },
  { id: 8, name: "anitha", text: "thank you!" },
  { id: 9, name: "rohit", text: "where are you?" },
  { id: 10, name: "meena", text: "okay 👍" },
  { id: 11, name: "karan", text: "send the file" },
  { id: 12, name: "deepak", text: "on the way" },
  { id: 13, name: "naveen", text: "let's start" },
  { id: 14, name: "divya", text: "good night" },
  { id: 15, name: "harish", text: "see you tomorrow" }
])
  return (
    <div className='side-bar'>
      <UserProfile/>
      {
        chat.map( (chat) => {
          return <ChatList key={chat.id} chat = {chat}></ChatList>
        } )
      }
      
    </div>
  )
}

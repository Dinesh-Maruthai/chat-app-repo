import React, { useState } from 'react'
import './ChatWindow.css'
import MessageInput from './MessageInput.jsx'
import ChatHeader from './ChatHeader.jsx'
import MessageList from './MessageList.jsx'

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { text: 'Hi', sender: 'other' },
    { text: 'Hello!', sender: 'me' }
  ])

  function handleSend(text) {
    setMessages([...messages, { text, sender: 'me' }])
  }

  return (
    <div className='chat-window'>
      <ChatHeader />
      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} />
    </div>
  )
}


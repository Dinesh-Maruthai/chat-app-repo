import React from 'react'
import MessageBubble from './MessageBubble'
import './MessageList.css'

export default function MessageList({ messages }) {
  return (
    <div className='message-list-container'>
      {messages.map((msg, index) => (
        <MessageBubble
          key={index}
          message={msg.text}
          isMe={msg.sender === 'me'}
        />
      ))}
    </div>
  )
}


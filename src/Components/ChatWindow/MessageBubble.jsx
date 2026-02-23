import React from 'react'
import './MessageList.css'

export default function MessageBubble({ message, isMe }) {
  return (
    <div className={isMe ? 'message me' : 'message other'}>
      {message}
    </div>
  )
}

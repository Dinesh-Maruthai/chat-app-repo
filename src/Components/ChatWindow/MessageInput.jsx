import React, { useState } from 'react'
import './MessageInput.css'

export default function MessageInput({ onSend }) {
  const [inputText, setInputText] = useState('')

  function handleSend() {
    if (inputText.trim() === '') return
    onSend(inputText)
    setInputText('')
  }

  return (
    <div className='message-input-container'>
      <input
        type='text'
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder='Type a message...'
      />
      <button onClick={handleSend}>Send</button>
    </div>
  )
}

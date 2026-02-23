import React from 'react'
import './UserProfile.css'

export default function UserProfile() {
  return (
    <div className='user-profile-container'>
      <img className='profile-pic' src="https://robohash.org/mail@ashallendesign.co.uk" alt="" />
      <p className='user-name'>Dinesh</p>
    </div>
  )
}

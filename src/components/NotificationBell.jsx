import React from 'react'
import { FaBell } from "react-icons/fa";
const NotificationBell = () => {
  return (
    <div className='relative cursor-pointer'>
    <FaBell size={20}/>

    <span className='absolute -top-2 -right-2 bg-red-500 text-white rounder-full px-1 text-sm'>
      3
    </span>
    </div>
  )
}

export default NotificationBell
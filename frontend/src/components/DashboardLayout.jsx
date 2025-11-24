import React from 'react'
import Navbar from './Navbar';
import { UserContext } from '../context/userContext'; // ✅ Make sure this path is correct
import { useContext } from 'react';

const DashboardLayout = ({activeMenu, children}) => {
    const {user} = useContext(UserContext);
  return (
    <div className="min-h-screen bg-slate-50">
        <Navbar activeMenu={activeMenu}/>
       <div className="pb-4">
  {children}
</div>
    </div>
  )
}

export default DashboardLayout
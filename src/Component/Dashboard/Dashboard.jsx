import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { fetchLoggedInFarmer } from '../State/Farmer/FarmerSlie'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import { logout } from '../State/authSlice'

const Dashboard = ({children}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location=useLocation();
  const message=location.state?.message;
  const dispatch=useDispatch();
  const jwt=localStorage.getItem("jwt")

useEffect(()=>{
  if(jwt){
    dispatch(fetchLoggedInFarmer());
  }
},[dispatch,jwt])

 useEffect(()=>{
    if(message){
      toast.error(message)
      dispatch(logout())
    }
  },[dispatch,message])

  return (
    <div className='flex min-h-screen bg-slate-100 text-slate-900'>
      <Sidebar mobileOpen={mobileSidebarOpen} onMobileClose={() => setMobileSidebarOpen(false)}/>
      <div className='flex min-w-0 flex-1 flex-col'>
        <TopBar onMenuClick={() => setMobileSidebarOpen(true)}/>
        <main className='flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-6 lg:p-8'>
          <div className='mx-auto w-full max-w-7xl'>
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard

import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Home, Car, Users, Leaf, List, Menu, X,
  FileUser,
  NotebookPen,
  ShoppingBag,
  LayoutDashboard,
  LogOut
} from 'lucide-react';
import { GiBuffaloHead } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { logout } from '../State/authSlice';

const Sidebar = ({ mobileOpen = false, onMobileClose }) => {
  const dispatch = useDispatch();
  const [isopen,setIsOpen]=useState(true);
  const toggleBar=()=>{setIsOpen(!isopen)}
  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <Home size={20} /> },
    { to: '/farmers/addProduct', label: 'Add Products', icon: <Leaf size={20} /> },
    { to: '/farmer/addAnimal', label: 'Add Animals', icon: <GiBuffaloHead size={20} /> },
    { to: '/farmer/addVehicle', label: 'Add Vehicles', icon: <Car size={20} /> },
    { to: '/farmer', label: 'Farmer Network', icon: <Users size={20} /> },
    { to: '/farmer/farmerBookings', label: 'Booking Requests', icon: <List size={20} /> },
    { to: '/farmer/workRequest', label: 'Work Request', icon: <FileUser size={20} /> },
    { to: '/farmer/registerWages', label: 'Register Work', icon: <NotebookPen size={20} /> },
    { to: '/farmer/Orders', label: 'Order Requests', icon: <ShoppingBag size={20} /> },
  ];

  return (
    <>
    {mobileOpen && (
      <button
        type='button'
        className='fixed inset-0 z-40 bg-slate-950/35 sm:hidden'
        onClick={onMobileClose}
        aria-label='Close farmer dashboard menu'
      />
    )}
    <aside className={`fixed inset-y-0 left-0 z-50 h-screen shrink-0 border-r border-emerald-100 bg-white shadow-sm transition-all duration-300 sm:sticky sm:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} ${isopen?'w-72':'w-20'}`}>
      <div className='flex h-full flex-col'>
        <div className='flex items-center justify-between border-b border-gray-100 px-4 py-4'>
          <div className={`flex items-center gap-3 ${!isopen && 'justify-center'}`}>
            <div className='grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white'>
              <LayoutDashboard size={20}/>
            </div>
            {isopen && (
              <div>
                <h2 className='text-base font-bold text-slate-950'>Farmer Dashboard</h2>
                <p className='text-xs font-medium text-slate-500'>FarmVerse panel</p>
              </div>
            )}
          </div>
          <button
            type='button'
            onClick={toggleBar}
            className='ml-auto grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-700'
            aria-label='Toggle farmer dashboard sidebar'
          >
            {isopen ? <X size={18}/>:<Menu size={18}/>}
          </button>
        </div>

        <nav className='flex-1 space-y-1 overflow-y-auto p-3'>
        {links.map(({to,label,icon})=>(
          <NavLink
            key={to}
            to={to}
            onClick={onMobileClose}
            className={({isActive}) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-200'
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
              } ${!isopen ? 'justify-center' : ''}`
            }
            title={!isopen ? label : undefined}
          >
            <span className='shrink-0'>{icon}</span>
            {isopen && <span>{label}</span>}
          </NavLink>
        ))}
        </nav>

        <div className='border-t border-gray-100 p-3'>
          <button
            type='button'
            onClick={() => dispatch(logout())}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600 ${!isopen ? 'justify-center' : ''}`}
            title={!isopen ? 'Logout' : undefined}
          >
            <LogOut size={20}/>
            {isopen && <span>Logout</span>}
          </button>
        </div>
      </div>
    </aside>
    </>
  )
}

export default Sidebar

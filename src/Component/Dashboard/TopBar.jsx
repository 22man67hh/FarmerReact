import { Bell, Menu, Search, UserCircle2 } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'

const TopBar = ({ onMenuClick }) => {
  const { farmer } = useSelector((state) => state.farmer || {});
  const farmerName = farmer?.displayname || farmer?.name || 'Farmer';

  return (
    <header className='sticky top-0 z-40 flex min-h-16 w-full items-center justify-between border-b border-emerald-100 bg-white/95 px-4 shadow-sm backdrop-blur sm:px-6'>
      <div className='flex items-center gap-3'>
        <button
          type='button'
          onClick={onMenuClick}
          className='grid h-10 w-10 place-items-center rounded-lg text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 sm:hidden'
          aria-label='Open dashboard menu'
        >
          <Menu size={20}/>
        </button>
        <div>
          <h2 className='text-lg font-bold text-emerald-700 sm:text-xl'>FarmVerse</h2>
          <p className='hidden text-xs font-medium text-slate-500 sm:block'>Farmer management dashboard</p>
        </div>
      </div>

      <div className='hidden w-full max-w-sm items-center rounded-xl border border-gray-200 bg-slate-50 px-3 py-2 lg:flex'>
        <Search size={17} className='mr-2 text-slate-400'/>
        <input
          type='text'
          placeholder='Search dashboard'
          className='w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400'
        />
      </div>

      <div className='flex items-center gap-3'>
        <button
          type='button'
          className='grid h-10 w-10 place-items-center rounded-xl border border-gray-200 text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700'
          aria-label='View notifications'
        >
          <Bell size={18}/>
        </button>
        <div className='flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2'>
          <UserCircle2 size={20} className='text-emerald-700'/>
          <div className='hidden text-left sm:block'>
            <p className='text-sm font-semibold leading-4 text-slate-900'>{farmerName}</p>
            <p className='text-xs text-slate-500'>Farmer</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopBar

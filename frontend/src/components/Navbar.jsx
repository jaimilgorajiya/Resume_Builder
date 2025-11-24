import { LayoutTemplate } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'
import { ProfileInfoCard } from './card'

const Navbar = () => {
  return (
    <div className='sticky top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-slate-200/50 supports-[backdrop-filter]:bg-white/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-5'>
        <Link to='/' className='flex items-center gap-3 group'>
          <div className='w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-600/20 group-hover:scale-105 transition-transform duration-300'>
            <LayoutTemplate className='w-6 h-6 text-white'/>
          </div>
          <span className='text-2xl font-bold text-slate-900 tracking-tight group-hover:text-violet-600 transition-colors'>
            ResuMyze
          </span>
        </Link>
        <ProfileInfoCard></ProfileInfoCard>
      </div>
    </div>
  )
}

export default Navbar
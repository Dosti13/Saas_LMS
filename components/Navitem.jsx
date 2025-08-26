'use client';

import  Link  from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import {cn} from "@/lib/utils";

function Navitem() {
    const pathname = usePathname()
    const navitem = [
            {label: 'home' ,href:'/' },
            {label :'companion' ,href:'/companions'},
            {label:'My journey ' , href:'/my-journey'}
        ]
        console.log(pathname)
  return (
    
    <nav className='flex items-center gap-4'>
       {navitem.map(({label,href})=>
        (
            <Link 
            href={href}  
            key={label}
                className= {cn(pathname===href && 'text-primary font-semibold')}
            >
                {label}
            </Link>
        ))}
        
     </nav>
  )
}

export default Navitem
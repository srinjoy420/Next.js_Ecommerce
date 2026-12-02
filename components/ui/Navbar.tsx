'use client'

import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className='navbar'>
        <div className='navbar-inner'>
            <Link href='/' className='navbar-logo'>
               Shopkart 
            </Link>
            <nav className='navbar-links'>
                <Link href="/products">Products</Link>
                <Link href="/login">Login</Link>
            </nav>

        </div>
    </header>
  )
}

export default Navbar
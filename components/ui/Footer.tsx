'use client'

import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className='footer-inner'>
            <div className='footer-brand'>
            <h1>ShopKart</h1>
            <p>Indias Best Online Shopping application</p>
        </div>
        <div className='footer-links'>
            <h4>Quick Links</h4>
            <Link href="/products">products</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/login">Login</Link>

        </div>
        <div className='footer-links'>
            <h4>Footer Links</h4>
            <Link href="/orders">My orders</Link>
            <Link href="/contact">Contact Us</Link>
        </div>
        </div>
        <div>
            <p>&copy ; {new Date().getFullYear()} shopMart All</p>
        </div>
    </footer>
  )
}

export default Footer
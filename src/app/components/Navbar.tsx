import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Button from './Button'

const Navbar = () => {
  return (
    <nav className='padding-container flexBetween max-container z-30 py-5'>
        <Link href='/'><Image src='hilink-logo.svg'  alt='logo' width={74} height={29}/></Link>
        <ul className='hidden h-full gap -10 lg:flex gap-10'>
          <Link className=' flexcenter regular-26 text-gray-50 cursor-pointer transition-all hover:font-bold ' href='/'>Home</Link>
          <Link className=' flexcenter regular-26 text-gray-50 cursor-pointer transition-all hover:font-bold ' href='/'>How Hilink Work?</Link>
          <Link className=' flexcenter regular-26 text-gray-50 cursor-pointer transition-all hover:font-bold ' href='/'>Services</Link>
          <Link className=' flexcenter regular-26 text-gray-50 cursor-pointer transition-all hover:font-bold ' href='/'>Pricing</Link>
          <Link className=' flexcenter regular-26 text-gray-50 cursor-pointer transition-all hover:font-bold ' href='/'>Contact Us</Link>
        </ul>
        <div className='hidden lg:flexCenter'>

          <Button type="button" title="Login" icon='/user.svg' variant='btn_dark_green'/>
        </div>
        <Image src="menu.svg" alt="menu" height={32} width={32} className='cursor-pointer lg:hidden'/>
    </nav>
  )
}

export default Navbar

import React from 'react'
import Image from 'next/image'
const Footer = () => {
  return (
  <section className='flex flex-col max-container p-3 mt-20 gap-[65px] items-center'>
    <div className='flex flex-wrap gap-20 lg:flex-row lg:gap-[115px]'>
      <div>
        <Image src="hilink-logo.svg" alt='logo' width={94} height={94} />
      </div>
      <div className='flex flex-col gap-3'>
        <h1 className='text-[18px] font-semibold'>Learn More</h1>
       <div className='flex flex-col gap-1'>
         <p className='text-[14px] text-gray-20 '>About Hilink</p>
        <p className='text-[14px] text-gray-20 '>Press Releases</p>
        <p className='text-[14px] text-gray-20 '>Environment</p>
        <p className='text-[14px] text-gray-20 '>Jobs</p>
        <p className='text-[14px] text-gray-20 '>Privacy Policy</p>
        <p className='text-[14px] text-gray-20 '>Contact Us</p>
       </div>
      </div>
      <div className='flex flex-col gap-3'>
        <h1 className='text-[18px] font-semibold'>Our Community</h1>
       <div className='flex flex-col gap-1'>
         <p className='text-[14px] text-gray-20 '>Climbing xixixi</p>
        <p className='text-[14px] text-gray-20 '>Hiking hilink</p>
        <p className='text-[14px] text-gray-20 '>Hilink kinth</p>
       </div>
      </div>
      <div className='flex flex-col gap-3'>
        <h1 className='text-[18px] font-semibold'>Contact Us</h1>
       <div className='flex flex-col gap-1'>
         <div className='flex gap-2'>
          <p  className='text-[14px] text-gray-30 '>Admin Officer:</p>
          <p className='text-[14px] text-black '>123-456-7890</p>
        </div>
        <div className='flex gap-2'>
          <p className='text-[14px] text-gray-30 '>Email Officer:</p>
          <p className='text-[14px] text-black '>hilink@akinthil.com</p>
        </div>
       </div>
         </div>
        <div className='flex flex-col gap-3'>
          <h1 className='text-[18px] font-semibold'>Social</h1>
          <div className='flex gap-2'>
           <Image src="/facebook.svg" alt='facebook icon' width={24} height={24}/>
           <Image src="/instagram.svg" alt='facebook icon' width={24} height={24}/>
            <Image src="/twitter.svg" alt='facebook icon' width={24} height={24}/>
            <Image src="/youtube.svg" alt='facebook icon' width={24} height={24}/>
            <Image src="/wordpress.svg" alt='facebook icon' width={24} height={24}/>
          
          </div>
        </div>
     
    </div>
    <div className='p-[1px] w-full  bg-gray-10'>

    </div>
    <div>
      <p className='text-[14px] text-gray-30 '>2026 Hlink | All rights reserved</p>
    </div>
  </section>
  )
}

export default Footer

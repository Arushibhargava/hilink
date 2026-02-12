import React from 'react'
import Button from './Button'
import Image from 'next/image'

const GetApp = () => {
  return (
    <section className='bg-green-90 md:max-container bg-pattern  mt-20 lg:rounded-[50px] lg:pb-0 '>
      <div className='flex flex-col p-5 gap-12 lg:flex-row lg:gap-40 lg:overflow-hidden'>
        <div className='flex flex-col gap-12 lg:pt-20 lg:pl-20 lg:mt-8'>
          <div className='flex flex-col gap-7 mt-5'>
          <h1 className='text-white font-bold text-4xl lg:text-[60px] lg:leading-tight'>Get For Free Now!</h1>
          <p className='text-gray-200'>Available on iOS and android, download now!</p>

        </div>
        <div className='flex flex-col items-center gap-4 lg:flex-row'>

          <Button type="button" title="Download App" icon="/apple.svg" variant="btn_white_text" full />
          <Button type="button" title="Download App" icon="/android.svg" variant="btn_dark_green_outline" full/>
        </div>
        </div>
        <div className='flex  items-center justify-end lg:overflow-hidden'>
          <Image src="/phones.png" alt="phones" height={350} width={370}></Image>
        </div>
      </div>

    </section>
  )
}

export default GetApp

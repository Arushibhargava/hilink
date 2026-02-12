import Image from 'next/image'
import React from 'react'

const Guide = () => {
  return (
    <section className='relative flexCenter flex-col  lg:max-container lg:w-[2680px] '>
      <div className='flex flex-col gap-4 relative'>
        <div className='px-6'>
          <Image src="/camp.svg" alt='camp image' height={50} width={50} />
          <h3 className='text-green-50'>
            WE ARE HERE FOR YOU
          </h3>
        </div>
        <div className='flex flex-wrap px-6 justify-between gap-3'>
          
          <h1 className='text-4xl font-semibold '>Guide You to Easy Path</h1>
          <p className='text-gray-20'>Only with the hilink application you will no longer get lost and get lost again,because we already support offline maps when there is no internet connection in the field. Invite your friends ,relatives and friends to have fun in the wilderness thorugh the valley and reach the top of the mountain.</p>
        </div>
        <div>
          <Image src='/boat.png' alt="boat" width={1440} height={580}/>
        </div>
        <div className='absolute flex bg-white py-8 pl-5 pr-7 border-2  gap-3 w-[268px] rounded-3xl shadow-md left-[120px] top-[290px]'>
          <Image src="/meter.svg" alt='meter' width={23} height={26}/>
          <div className='flex flex-col gap-2'>
           <div className='flex gap-10'>
            <p className='text-gray-20'>Destination</p>
            <p className='text-green-700 font-semibold'>48 min</p>
           </div>
           <h1 className='font-bold text-lg'>Aguas Calientes</h1>
           <h2 className='text-gray-20'>Start Track</h2>
           <h1 className='font-bold text-lg'>Wonorejo Pasuruan</h1>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Guide

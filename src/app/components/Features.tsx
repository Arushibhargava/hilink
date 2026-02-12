import Image from 'next/image'
import React from 'react'

const Features = () => {
  return (
    <section className='lg:max-container py-3 px-8 pl-3  mt-10'>
      <div className='flex flex-col items-center gap-10'>
    <div>
        <Image src="/camp.svg" alt='camp image' height={40} width={40} />
        <h1 className='text-4xl font-bold'>Our Features</h1>
    </div>
        <div className='flex gap-14'>
          <div className='hidden pl-12 lg:block'>
            <Image src="/phone.png" alt="phone" height={250} width={250} className='rotate-12' />
          </div>
          
          <ul className='w-full flex-1 grid gap-3 items-start md:grid-cols-2'>
            <li className='flex flex-col gap-3'>
              <Image src="/map.svg" alt='map' height={30} width={30} className='bg-green-50 h-12 w-12 p-2 rounded-3xl'/>
              <h1 className='text-2xl font-semibold'>Real Maps Can Be Offline</h1>
              <p className='text-gray-30'>we provide a solution for you to be able to use our application when climbing , yes offline maps you can use at any time there is no signal at the location </p>
              </li> 
              <li className='flex flex-col gap-3'>
              <Image src="/calendar.svg" alt='map' height={30} width={30} className='bg-green-50 h-12 w-12 p-2 rounded-3xl'/>
              <h1 className='text-2xl font-semibold'>Set An Adventure Schedule</h1>
              <p className='text-gray-30'>Schedule an adventure with friends . On holidays ,there are many interesting offers from Hilink. That way ,there's no more discussion. </p>
              </li> 
              <li className='flex flex-col gap-3'>
              <Image src="/tech.svg" alt='map' height={30} width={30} className='bg-green-50 h-12 w-12 p-2 rounded-3xl'/>
              <h1 className='text-2xl font-semibold'>Technology Using Augment Reality</h1>
              <p className='text-gray-30'>Technology uses augmentes reality as a guide to your hiking trail in the forest to the top of the mountain +. Already supported by the latest technology without an internet connection. </p>
              </li> 
              <li className='flex flex-col gap-3'>
              <Image src="/location.svg" alt='map' height={30} width={30} className='bg-orange-400 h-12 w-12 p-3 rounded-3xl'/>
              <h1 className='text-2xl font-semibold'>Many New Locations Every Month</h1>
              <p className='text-gray-30'>Lots of new locations every month,because we have a worldwide community of climbers who shares their best experiences with climbing </p>
              </li> 
                
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Features

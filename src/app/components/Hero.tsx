import Image from 'next/image'
import React from 'react'
import Button from './Button'

const Hero = () => {
  return (
    <section className='m-auto  py-20 padding-container flex flex-col max-w-[1440px] md:flex-row md:gap-20'>
      <div className='hero-map ' />
      <div className='relative z-20 flex flex-col gap-10'>
        <Image src="/camp.svg" alt='camp image' height={50} width={50} className='absolute top-[-50px] left-[-5px] lg:w-[60px] ' />
        <h1 className='font-bold text-[52px] leading-[120%] max-w-[520px] lg:font-bold lg:text-[82px] '>Putuk Truno Camp Arena </h1>
        <p className='lg:max-w-[520px]'>We want to be on each of your journeys seeking the satisfaction of seeing the incorruptible beauty of nature. We can help you on an adventure around the world in just one app</p>
        <div className='flex '>
          <div className='flex '>
            {Array(5).fill(1).map((_, index) => (
              <Image src='star.svg' key={index} alt='star' height={24} width={24} />

            ))}
          </div>
          <p className='font-bold ml-4'>190k
            <span className='regular-16 ml-1'>Excellent Reviews</span>
          </p>
        </div>
        <div className='flex flex-col w-full text-center gap-5  sm:flex-row'>
          <Button type="button" title="Download app" variant="btn_green" />
          <Button type="button" title="How we work?" icon="/play.svg" variant="btn_white_text" />
        </div>

      </div>
      <div className='relative mt-10  flex flex-1 items-start md:mt-4'>
        <div className='relative  z-20 bg-green-90 px-6 flex flex-col gap-7 py-7 rounded-2xl w-[268px]'>
          <div className='flex flex-col'>
          <div className='flexBetween'>
            <p className='text-gray-20 regular-16'>Location</p>
            <Image className='' src="/close.svg" alt='close' width={24} height={24} />

          </div>
          <p className='font-bold text-white'>Aguas Calientes</p>
        </div>
        <div className='flexBetween'>
          <div>
            <p className='text-gray-20 regular-16'>Distance</p>
            <p className='font-bold text-white'>173.28 mi</p>
          </div>
          <div>
            <p className='text-gray-20'>Elevation</p>
            <p className='font-bold text-white'>2.040 km</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

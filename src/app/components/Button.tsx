import Image from 'next/image';
import React from 'react'
type ButtonProps={
  type:'button'|'submit';
  title:string;
  icon?:string;
  variant:'btn_dark_green'|'btn_green'|'btn_dark_green'|'btn_white_text'|'btn_dark_green_outline';
  full?:boolean
}
const Button = ({type,title,icon,variant,full}:ButtonProps) => {
  return (
  <button className={`flex justify-center items-center gap-3 rounded-full ${variant} ${full && 'w-full border-2'}`} type={type}>
    {icon && <Image src={icon} alt="login" height={24} width={24} />}
    <label className='bold-16 whitespace-nowrap' >{title}</label>
    </button>
  )
}

export default Button

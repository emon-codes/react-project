import React from 'react'

const Button = ({Btntext, onClick, type, className}) => {
  return (
    <button onclick={onClick} type={type}  className={`${className ? className : `h-full w-auto rounded-2xl py-3 px-6 text-base cursor-pointer font-normal leading-[125%] text-white bg-extra-light-red border border-transparent hover:border-extra-light-red hover:bg-transparent ease-in-out duration-500 hover:text-extra-light-red`}`} >
         {Btntext} </button>
  )
}

export default Button
import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col gap-1 py-6'>
        <p className='text-gray-700 text-xs font-semibold'>Also Available On</p>

        <div className='flex'>
            <img className='h-10 w-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlQC8zoGKyaMRDAgp9s-IEsGe1vKqWN1EC-Q&s" alt="" />
            <img className='h-10 w-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMJi0DBRRIqxmyHX2a7uo5bs08sxazjBdGSA&s" alt="" />
        </div>
    </div>
  )
}

export default Footer
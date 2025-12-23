import React from 'react'
import Title from './Title'
import Paragraph from './Paragraph'
import Buttons from './Buttons'
import Footer from './Footer'

const Left = () => {
  return (
     <div className='flex flex-col justify-between w-1/2 py-10 px-[98px]'>
           <Title />
           <Paragraph />
           <Buttons />
           <Footer />
        </div>
  )
}

export default Left
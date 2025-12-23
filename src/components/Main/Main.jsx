import React from 'react'
import Left from './Left'
import Right from './Right'

const Main = () => {
  return (
    <div className='flex justify-between items-center'>

        {/* left part */}
        <Left />

        {/* right part */}
        <Right />

    </div>
  )
}

export default Main
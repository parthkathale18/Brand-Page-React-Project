import Button from './Button'
import Logo from './Logo'
import Tags from './Tags'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-4 px-12'>
       
       <Logo />
       <Tags />
       <Button />
    </div>
  )
}

export default Navbar
import { useContext, useState } from 'react';
import logo from '../assets/log.jpg'
import { Link } from 'react-router-dom';
import UserContext from '../utils/UserContext';
import { useSelector } from 'react-redux';
const Header = () => {
  let [btnName, setBtnName] = useState('Login');
  const { loggedInUser } = useContext(UserContext);
  const cartItems = useSelector((store)=> store.cart.items )
  return (
    <div className='flex justify-between bg-blue-100 shadow-sm m-3 rounded-xl'>

      <div >
        <img className='w-36' src={logo} alt="" />
      </div>
      <div >
        <ul className='flex p-4 m-4'>
          <li className='m-2 text-2xl p-1.5'>
            <Link to='/'> Home</Link></li>
          <li className='m-2 text-2xl p-1.5'>
            <Link to='/about'> About Us</Link></li>
          <li className='m-2 text-2xl p-1.5'>
            <Link to='/contact'> Contact Us</Link></li>
          <li className='m-2 text-2xl p-1.5'>
            <Link to='/Grocery'> Grocery</Link></li>
          <li className='m-2 text-2xl p-1.5 cursor-pointer'><Link to='/cart'> Cart ({cartItems.length} items)</Link></li>
          <button className='m-2 text-2xl p-1.5 login' onClick={() => {
            btnName === 'Login' ? setBtnName('Logout') : setBtnName("Login")
          }}>{btnName}</button>
          <li className='m-2 text-2xl p-1.5'>{loggedInUser}</li>
        </ul>
      </div>
    </div>
  )
}

export default Header;
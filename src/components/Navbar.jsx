import { useState } from 'react';

import logo from '../assets/shared/logo.svg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleMenuClick = () => {
    console.log('clicked')
  }

  return (
    <header className='primary-header flex'>
      <div>
        <img src={logo} alt='space tourism logo' className='logo' />
      </div>
      <button
        className='mobile-nav-toggle'
        aria-controls='primary-navigation'
        aria-expanded='false'
        onClick={handleMenuClick}
      >
        <span className='sr-only'>Menu</span>
      </button>
      <nav>
        <ul
          className='primary-navigation underline-indicators flex'
          id='primary-navigation'
        >
          <li className='active'>
            <a
              className='ff-sans-cond uppercase text-white letter-spacing-2'
              href='index.html'
            >
              <span>00</span>Home
            </a>
          </li>
          <li>
            <a
              className='ff-sans-cond uppercase text-white letter-spacing-2'
              href='destination.html'
            >
              <span>01</span>Destination
            </a>
          </li>
          <li>
            <a
              className='ff-sans-cond uppercase text-white letter-spacing-2'
              href='crew.html'
            >
              <span>02</span>Crew
            </a>
          </li>
          <li>
            <a
              className='ff-sans-cond uppercase text-white letter-spacing-2'
              href='technology.html'
            >
              <span>03</span>Technology
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;

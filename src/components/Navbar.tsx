'use client';
import { useClerk } from '@clerk/nextjs';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
//import { MenuIcon, XIcon } from '@heroicons/react/outline';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useAuth } from '@clerk/nextjs';
//import { SignOutButton } from '@clerk/nextjs'

const Navbar = () => {
  const { signOut } = useClerk();
  const [isOpen, setisOpen] = useState(false);
  const { isLoaded, userId, sessionId, getToken } = useAuth();
  console.log('is loaded ', isLoaded);
  console.log('userid ', userId);
  console.log('sessionId ', sessionId);

  return (
    <>
      <header className='border-b border-gray-300 py-2'>
        <div className='flex justify-between items-center xl:max-w-7xl xl:mx-auto max-w-full px-[3%] flex-wrap'>
          <Link href='/'>
            <Image
              src='/next.svg'
              alt='logo'
              width={220}
              height={55}
              className='cursor-pointer'
            />
          </Link>
          <button
            onClick={() => setisOpen(!isOpen)}
            className='md:hidden flex items-center px-3 py-2'
          >
            {isOpen ? (
              <XMarkIcon className='h-6 w-6' aria-hidden='true' />
            ) : (
              <Bars3Icon className='h-6 w-6' aria-hidden='true' />
            )}
          </button>
          <nav
            className={`${
              isOpen ? 'flex flex-col' : 'hidden'
            } md:flex md:items-center md:w-auto w-full`}
          >
            <ul className='text-base text-gray-600 md:flex md:justify-between'>
              <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                <Link href='/about'>About</Link>
              </li>
              {!userId && (
                <>
                  <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                    <Link href='/sign-up'>Register</Link>
                  </li>
                  <li className='py-2 px-4 md:px-6 md:py-2 bg-blue-700 text-white rounded-xl font-semibold'>
                    <Link href='/sign-in'>Login</Link>
                  </li>
                </>
              )}
              {userId && (
                <>
                  <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                    <Link href='/dashboard'>Dashboard</Link>
                  </li>
                  <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                    <Link href='/products'>Products</Link>
                  </li>
                  <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                    <Link href='/portfolio'>Portfolio</Link>
                  </li>
                  <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                    <Link href='/account'>Account</Link>
                  </li>
                  <li className='md:px-5 py-2 hover:text-blue-500 font-semibold'>
                    <Link href='/profile'>Profile</Link>
                  </li>
                  <li className='py-2 px-4 md:px-6 md:py-2 bg-blue-700 text-white rounded-xl font-semibold'>
                    <button onClick={() => signOut({ redirectUrl: '/' })}>
                      Sign out
                    </button>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;

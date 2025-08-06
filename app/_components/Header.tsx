import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const menuOptions = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact-US', href: '/contact' },
];

function Header() {
  return (
    <div className='flex justify-between items-center bg-white dark:bg-zinc-950 shadow-md p-4'>
      <div className='flex items-center gap-2 p-4'>
        <Image
          src='/logo.svg'
          alt='Logo'
          width={30}
          height={30}
        />
        <h2 className='font-bold text-2xl'>Orbo Trip Planner</h2>
      </div>

      <div className='flex items-center gap-10 p-4'>
        {menuOptions.map((menu, index) => (
          <Link key={index} href={menu.href}>
            <h2 className='cursor-pointer hover:underline font-semibold gap-4 text-lg hover:text-primary'>{menu.name}</h2>
          </Link>
        ))}
      </div>

      <Button>Get Started</Button>
    </div>
  );
}

export default Header;

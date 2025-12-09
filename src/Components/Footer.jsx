import React from 'react'

function Footer() {
  return (
    <footer className='bg-blue-10 text-blue text-center p-1 text-sm md:text-base'>
        <p> &copy; {new Date().getFullYear()} | GD. All Rights Reserved</p>
    </footer>
  )
}

export default Footer

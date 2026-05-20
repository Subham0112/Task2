"use client";
import Link from "next/link";

const Navbar = () => {

  return (
    <div className="navbar h-14 bg-gray-800 text-white flex items-center justify-between px-8 py-2 ">
      <div className="logo text-lg font-bold"><Link href="/">Task 2</Link></div>
      <div className="links flex gap-4 items-center mr-5 text-sm text-white hover:text-cyan-500">
        <Link href="/">Users</Link>
      </div>
    </div>
  )
}

export default Navbar
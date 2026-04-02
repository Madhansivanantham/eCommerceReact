import React from 'react'

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-300 to-purple-400 text-white py-8 px-4 shadow-lg">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-wider">Tech Store</h1>
        <p className="text-lg md:text-xl font-light opacity-95">Premium Electronics & Gadgets</p>
      </div>
    </header>
  )
}

export default Header
import React from 'react'

const Header = ({setSidebarOpen, sidebarOpen}) => {
  return (
    <header className="bg-linear-to-r from-slate-900 to-slate-800 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-700 text-white transition-colors duration-200"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Abrir menú"
            >
              ☰
            </button>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-300 bg-slate-700 px-4 py-2 rounded-full">Usuario: Braian S.</div>
          </div>
        </div>
      </header>
  )
}

export default Header
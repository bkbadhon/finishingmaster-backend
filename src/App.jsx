import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import BottomMenu from './components/BottomMenu';

function App() {
  const [open, setOpen] = useState(false);
  const sidebarRef = useRef(null);

  // Outside click handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [sidebarRef]);

  return (
    <div className="flex min-h-screen bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
      {/* Sidebar with ref */}
      <div ref={sidebarRef}>
        <Sidebar open={open} />
      </div>
      
      {/* Overlay for mobile when sidebar is open */}
      {open && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      
      <div className="flex-1 flex flex-col">
        <Topbar setOpen={setOpen} />
        <div className="p-6">
          <Outlet />
          <BottomMenu></BottomMenu>
        </div>
      </div>
    </div>
  );
}

export default App;
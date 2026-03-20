import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-background relative overflow-hidden text-slate-800">
            {/* Subtle decorative background blob instead of bright glows */}
            <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-100 rounded-full blur-[120px] pointer-events-none"></div>

            <Navbar />

            <div className="flex flex-1 overflow-hidden relative z-10 w-full max-w-screen-2xl mx-auto">
                <Sidebar className="w-64 flex-shrink-0" />
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;

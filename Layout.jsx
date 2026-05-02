import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Users, Settings, Bell, Search, Command, Activity, ChevronRight, Filter } from "lucide-react";

function Layout() {
    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-900 antialiased overflow-hidden">
            {/* Sidebar: Primary Navigation Module */}
            <aside className="w-64 bg-[#0F172A] flex flex-col shadow-2xl z-20">
                <div className="h-16 flex items-center px-6 border-b border-indigo-900/40">
                    <span className="font-bold text-white tracking-wider text-sm uppercase">MEDICO HOSPITAL</span>
                </div>

                <nav className="flex-1 p-4 space-y-1.5">
                    <NavItem to="/layout/appointment" icon={<CalendarDays size={18} />} label="Appointments" />
                    <NavItem to="/layout/patients" icon={<Users size={18} />} label="Patient Records" />
                </nav>

               
            </aside>

            {/* Main Workspace */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Global Header: Command Center */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            SYSTEM OPERATIONAL
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors">
                            <Search size={18} />
                        </button>
                        <div className="w-px h-6 bg-slate-200" />
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-[11px] font-bold leading-none">Admin User</p>
                                <p className="text-[9px] text-slate-400 uppercase tracking-widest">LOGOUT</p>
                            </div>
                            <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-md">AD</div>
                        </div>
                    </div>
                </header>

                {/* Content Viewport: Structured Container */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-slate-800">Operational Records</h2>
                            <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
                                <Filter size={14} /> Filter View
                            </button>
                        </div>

                        {/* Outlined Content Card */}
                        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 min-h-[500px]">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

const NavItem = ({ to, icon, label }) => (
   <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium ${
        isActive ? "bg-blue-500 text-white" : "text-gray-700"
      }`
    }
  >
    <div className="flex items-center justify-between w-full">
      <span className="flex items-center gap-3">
        {icon}
        <span>{label}</span>
      </span>
      <ChevronRight size={16} />
    </div>
  </NavLink>
);

export default Layout;

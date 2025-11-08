import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const navLinkClass = "flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-primary/10 hover:text-primary transition-colors text-sm font-medium";
    const activeLinkClass = "flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 text-primary text-sm font-semibold";

    return (
        <aside className="flex w-64 flex-col border-r border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
            <div className="flex h-16 items-center gap-3 px-6 border-b border-border-light dark:border-border-dark">
                <span className="material-symbols-outlined text-primary text-3xl">print</span>
                <h1 className="text-xl font-bold">PrintFlow</h1>
            </div>
            <nav className="flex flex-col gap-2 p-4">
                <NavLink to="/" className={({ isActive }) => isActive ? activeLinkClass : navLinkClass}>
                    <span className="material-symbols-outlined">dashboard</span>
                    <p>Dashboard</p>
                </NavLink>
                <NavLink to="/printers" className={({ isActive }) => isActive ? activeLinkClass : navLinkClass}>
                    <span className="material-symbols-outlined">print</span>
                    <p>Printers</p>
                </NavLink>
                <NavLink to="/consumables" className={({ isActive }) => isActive ? activeLinkClass : navLinkClass}>
                    <span className="material-symbols-outlined">ink_pen</span>
                    <p>Consumables</p>
                </NavLink>
                <NavLink to="/backup" className={({ isActive }) => isActive ? activeLinkClass : navLinkClass}>
                    <span className="material-symbols-outlined">database</span>
                    <p>Backup & Restore</p>
                </NavLink>
                <NavLink to="/settings-conversion" className={({ isActive }) => isActive ? activeLinkClass : navLinkClass}>
                    <span className="material-symbols-outlined">swap_horiz</span>
                    <p>Settings Conversion</p>
                </NavLink>
                 <NavLink to="/reports" className={({ isActive }) => isActive ? activeLinkClass : navLinkClass}>
                    <span className="material-symbols-outlined">bar_chart</span>
                    <p>Reports</p>
                </NavLink>
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-4">
                <a className={navLinkClass} href="#">
                    <span className="material-symbols-outlined">settings</span>
                    <p>Settings</p>
                </a>
                <a className={navLinkClass} href="#">
                    <span className="material-symbols-outlined">help</span>
                    <p>Support</p>
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;

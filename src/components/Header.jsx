import React from 'react';

const Header = () => {
    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border-light dark:border-border-dark bg-card-light/80 dark:bg-card-dark/80 backdrop-blur-sm px-6">
            <div className="flex-1">
                <div className="relative max-w-xs">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-light/50 dark:text-text-dark/50">search</span>
                    <input
                        className="form-input w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark pl-10 pr-4 py-2 text-sm focus:border-primary focus:ring-primary"
                        placeholder="Search printers, users..." type="text"
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <div className="flex items-center gap-3">
                    <div
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                        data-alt="User avatar"
                        style={{
                            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD6MLJY_XW0waIfKs0qJhMmis2_DsVr8bK5zReyc-LOuuSbF2Wq8kt1Qew5_0A4IdbC4dE4omsKT8DUsJ67YHYMBc6vPfEs-qHwpJLZkIhP3IEJeYONgl_HArCEA3qWqwd6mvvxP_IiWj8eROEmxYBGRN8EKtSDuHLaHzAYTFtctrAKIs0YqNcgfI4i_7C1r_orpqIf5U8KgdaPxQO7_d9wie7wmwADRWhiQaKAuHiCEhkpre3pfj7xCwdQLMG_FQvKTGZctkDg7qA0")',
                        }}
                    ></div>
                    <div className="text-sm">
                        <p className="font-semibold">Alex Hartman</p>
                        <p className="text-text-light/70 dark:text-text-dark/70">Administrator</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

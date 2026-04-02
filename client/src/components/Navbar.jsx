import { Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

function Navbar() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));
    }, []);

    const toggleTheme = () => {
        // Flash overlay
        document.body.classList.add('theme-flash');
        setTimeout(() => document.body.classList.remove('theme-flash'), 300);

        const nowDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', nowDark ? 'dark' : 'light');
        setIsDark(nowDark);
    };

    return (
        <nav className="sticky top-0 z-50 h-16 border-b border-[#E8E6E1] dark:border-[#2E2E2C] bg-[#F8F7F4]/85 dark:bg-[#0F0F0E]/85 backdrop-blur-md transition-colors duration-200">
            <div className="flex items-center justify-between w-full max-w-[760px] mx-auto h-full px-8">
                {/* App Title — Instrument Serif */}
                <span
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                    className="text-2xl tracking-tight text-[#1A1A18] dark:text-[#F0EFE9] select-none"
                >
                    Task Manager
                </span>

                {/* Theme toggle */}
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="
            p-2 rounded-full
            bg-[#E8E6E1] dark:bg-[#2E2E2C]
            text-[#1A1A18] dark:text-[#F0EFE9]
            border border-[#E8E6E1] dark:border-[#2E2E2C]
            transition-all duration-300 ease-in-out
            hover:scale-110 active:scale-95
          "
                >
                    <div
                        className={`transition-transform duration-500 ease-in-out ${isDark ? '-rotate-180' : 'rotate-0'}`}
                    >
                        {isDark ? <Sun size={16} /> : <Moon size={16} />}
                    </div>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;

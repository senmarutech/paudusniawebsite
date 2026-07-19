import { useState } from "react";
import { Menu, Plus, X } from "lucide-react";
import logo from '../assets/logo.png'
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        {name: 'Tentang Kami', href: '#'},
        {name: 'Program', href: '#'},
        {name: 'Kegiatan', href: '#'},
        {name: 'Biaya', href: '#'},
        {name: 'Testimoni', href: '#'},
    ];

  return (
    <nav className="fixed w-full z-50 bg-white/50 backdrop-blur-sm shadow-md">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-1">
            <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <div
                className="flex items-center"
                data-aos='fade-right'
                data-aos-delay='200'>
                    <img src={logo} alt="Logo Paud Usnia" className="w-10 h-10 object-contain"/>
                    <span className="ml-2 text-xl lg:text-xl font-sf-display font-bold text-[#202D64]">
                        PAUD USNIA
                    </span>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    {navItems.map((item, index) => (
                        <a 
                        key={item.name}
                        href={item.href}
                        className="text-slate-700 hover:text-[#202D64] font-sf-text text-base font-medium
                        transition-colors duration-200"
                        data-aos='fade-down'
                        data-aos-delay={300 + (index * 50)}>
                            {item.name}
                        </a>
                    ))}
                </div>
                <div className="hidden md:flex items-center">
                    <a href="#kontak" className="group text-white bg-[#202D64] font-sf-display px-3.5 py-2
                    rounded-xl transition-all duration-200 shadow-md hover:shadow-lg ">
                        <span className="relative flex items-center font-sf-display justify-center 
                        text-white font-semibold text-sm md:text-base gap-4">
                            Jadwalkan Kunjungan
                            <span className="p-1 rounded-lg bg-transparent text-white transition-all duration-300 
                            group-hover:bg-white group-hover:text-[#202D64] flex items-center justify-center group-hover:scale-110">
                                <Plus className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 
                                group-hover:rotate-90"/>
                            </span>
                        </span>    
                    </a>
                </div>
                {/* Mobile Menu Button */}
                <button
                className="md:hidden text-indigo-950 hover:text-blue-600
                focus:outline-none"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                data-aos='fade-left'
                data-aos-delay='200'>
                    {isMenuOpen
                    ? <X className="h-6 w-6"/>
                    : <Menu className="h-6 w-6"/>}
                </button>
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute bg-white
                p-4 right-4 scale-95 mt-2 w-[50%] max-w-sm rounded-b-xl shadow-md">
                    <div className="flex flex-col space-y-0.5">
                        {navItems.map((item, index) => (
                            <a 
                            key={item.name}
                            href={item.href}
                            className="text-indigo-950 hover:text-blue-600 py-2 px-3
                            text-sm font-medium transition-colors duration-200 rounded-md
                            hover:bg-gray-100"
                            onClick={() => setIsMenuOpen(false)}
                            data-aos='fade-up'
                            data-aos-delay={100 + (index * 50)}>
                                {item.name}
                            </a>
                        ))}
                    </div>
                    <div className="mt-4">
                        <a href="#" className="block text-center bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-950 transition text-sm font-medium w-full">
                            Jadwalkan Kunjungan
                        </a>
                    </div>
                </div>  
            )}
        </div>
    </nav>
  );
};

export default Navbar
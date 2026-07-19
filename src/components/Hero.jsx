import { ArrowRightIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { FaCircle } from 'react-icons/fa'; 
import heroImage from '../assets/hero.png'
import { ArrowUpRight, BookOpen, Users } from 'lucide-react';
import loveIcon from '../assets/love.svg';
import roundIcon from '../assets/round.svg';
import puzzleIcon from '../assets/puzzle.svg';
import securityIcon from '../assets/security.svg';
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center
    bg-yellow-200 overflow-hidden pt-16 md:pt-4" id="home">
        {/* Love icon */}
        <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-45 top-45 z-0 w-16 h-16 pointer-events-none"
        >
            <img 
                src={loveIcon} 
                alt="Dekorasi Background" 
                className="w-full h-full object-contain" 
            />
        </motion.div>
        {/* security icon */}
        <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute right-140 top-85 z-0 w-16 h-16 pointer-events-none"
        >
            <img 
                src={securityIcon} 
                alt="Dekorasi Background" 
                className="w-full h-full object-contain" 
            />
        </motion.div>
        {/* puzzle icon */}
        <motion.div 
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute right-115 top-30 z-0 w-16 h-16 pointer-events-none"
        >
            <img 
                src={puzzleIcon} 
                alt="Dekorasi Background" 
                className="w-full h-full object-contain opacity-90" 
            />
        </motion.div>
        {/* Round 1 kiri atas */}
        <div className="absolute -left-10 top-20 z-0 w-24 h-24 pointer-events-none">
            <img 
                src={roundIcon} 
                alt="Dekorasi Background" 
                className="w-full h-full object-contain opacity-70" 
            />
        </div>
        {/* Round 1 kanan bawah */}
        <div className="absolute right-0 -bottom-20 z-0 w-32 h-32 md:w-52 md:h-52 pointer-events-none">
            <img 
                src={roundIcon} 
                alt="Dekorasi Background" 
                className="w-full h-full object-contain opacity-70" 
            />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 flex flex-col 
        lg:flex-row items-center gap-10 lg:gap-20 w-full">
            <div className="flex flex-col w-full text-center lg:text-left items-center lg:items-start">
                <h1 className="text-[#202D64] font-bold text-3xl md:text-[50px] font-sf-display 
                leading-tight w-full"
                    data-aos="fade-right"
                    data-aos-delay="100"> 
                    MENGENAL DUNIA AKAN MENEMUKAN DIRI ANAK
                </h1>
                <div className='space-y-3 pt-4 w-full max-w-xl mx-auto lg:mx-0'>
                    <p className="text-slate-700 font-normal text-center lg:text-justify text-base 
                    md:text-lg font-sf-text leading-relaxed"
                    data-aos="fade-right"
                    data-aos-delay="200">
                        Kami senang menginspirasi anak untuk bereksplorasi dan menemukan hal 
                        baru melalui bermain dan belajar.
                    </p>
                </div>
                {/* Button */}
                <div className="flex items-center gap-4 pt-4 flex-col sm:flex-row w-full sm:w-max 
                justify-center lg:justify-start"
                     data-aos="fade-up"
                     data-aos-delay="300">
                    <a href='https://wa.me' 
                       target='_blank' 
                       rel="noopener noreferrer" 
                       className="px-3.5 py-2 rounded-xl relative group w-full sm:w-max flex 
                       justify-center overflow-hidden bg-[#202D64] transition-all duration-300">
                        <span className="relative flex items-center font-sf-display justify-center 
                        text-white font-semibold text-sm md:text-base gap-4">
                                Info Lebih Lanjut  
                            <span className="p-1 rounded-lg bg-transparent text-white transition-all duration-300 
                            group-hover:bg-white group-hover:text-[#202D64] flex items-center justify-center">
                                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300"/>
                            </span>
                        </span>
                    </a>
                </div>
                <div className="flex items-center gap-8 md:gap-12 pt-10 w-full justify-center lg:justify-start"
                data-aos="fade-up"
                data-aos-delay="400">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-[#202D64] rounded-xl text-white">
                            <BookOpen className="w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <div className="text-left">
                            <h4 className="text-base md:text-2xl font-bold text-[#202D64] font-sf-display leading-none">10+</h4>
                            <p className="text-sm md:text-base text-slate-500 font-sf-text font-medium
                            mt-1">Tenaga Kerja</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-[#202D64] rounded-xl text-white">
                            <Users className="w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <div className="text-left">
                            <h4 className="text-base md:text-2xl font-bold text-[#202D64] font-sf-display leading-none">70+</h4>
                            <p className="text-sm md:text-base text-slate-500 font-sf-text font-medium
                             mt-1">Siswa Siswi</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-center items-center order-1 lg:order-2 w-full"
                 data-aos="fade-left"
                 data-aos-delay="400">
                <div className="relative max-w-sm md:max-w-md lg:max-w-full w-full aspect-square flex justify-center items-center">
                    <img src={heroImage} 
                         alt="Anak PAUD Usnia Ceria" 
                         className="w-full h-auto object-contain max-h-80 md:max-h-105" />
                </div>
            </div>
        </div>
        
    </section>
  );
};

export default Hero;

import { ArrowUpRight } from 'lucide-react'
import about from '../assets/about.png'
import {ChatBubbleLeftRightIcon} from "@heroicons/react/24/solid";
import roundIcon from '../assets/round.svg';

const About = () => {
  return (
    <section id="tentangkami" className="relative bg-yellow-200 overflow-hidden py-20 px-4 md:px-12 lg:px-20 flex flex-col lg:flex-row
    items-center justify-between">
        <div className='flex-1 w-full lg:mr-8 xl:mr-12 relative order-2
        lg:order-1 mt-10 lg:mt-0'>
            <div className=" w-full max-w-md mx-auto lg:max-w-xl h-75 sm:h-87.5 md:h-100 lg:h-125
            overflow-hidden shadow-lg md:shadow-xl relative z-10 -rotate-2
            rounded-[40%_60%_70%_30%/40%_50%_60%_60%] border-12 border-[#FCB520] hover:rotate-0 transition-transform
            duration-700"
            data-aos="fade-right"
            data-aos-delay="200">
                <img src={about} alt="About" 
                className="object-cover w-full h-full transform hover:scale-110 transition-transform
                duration-700"/>
            </div>

            <div className="hidden md:block absolute -bottom-4 -right-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24
            z-0 pointer-events-none">
                <img 
                    src={roundIcon} 
                    alt="Dekorasi Background" 
                    className="w-full h-full object-contain opacity-70" 
                />
            </div>

            <div className="hidden md:block absolute -top-4 -left-10 w-16 h-16 md:w-20 md:h-20 lg:w-40 lg:h-40
            z-0 pointer-events-none">
                <img 
                    src={roundIcon} 
                    alt="Dekorasi Background" 
                    className="w-full h-full object-contain opacity-70" 
                />
            </div>
        </div>
        <div className='flex-1 w-full max-w-2xl mx-auto lg:mx-0 space-y-4 md:space-y-6 relative
        z-20 order-1 lg:order-2'>
            <div className='mb-6 md:mb-8' data-aos="fade-down">
                <h2 className=' text-3xl sm:text-5xl text-[#202D64]
                text-center lg:text-left'>
                    Tentang <span className='font-bold text-[#202D64]'> Kami</span>
                </h2>
            </div>
            <div className='space-y-2'>
            <p className='text-sm sm:text-base text-slate-700  leading-relaxed
            lg:text-justify text-left'
            data-aos="fade-left"
            data-aos-delay="100">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Quibusdam ab molestias doloribus ex mollitia pariatur atque 
                labore maxime. Doloribus, cupiditate!
            </p>
            <div className=' border-l-4 border-[#202D64] p-2'>
                <p className='text-base italic font-medium sm:text-lg text-[#202D64] pl-4 leading-relaxed
                text-left lg:text-justify'
                data-aos="fade-left"
                data-aos-delay="100">
                    "Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                    Mollitia ea natus laudantium deleniti nam eaque molestiae, tenetur, 
                    cupiditate similique ullam optio. Exercitationem distinctio molestias 
                    aliquam earum iste ratione assumenda mollitia!"
                </p>
            </div>
            <p className='text-sm sm:text-base text-slate-700  leading-relaxed
            lg:text-justify text-left'
            data-aos="fade-left"
            data-aos-delay="100">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Quibusdam ab molestias doloribus ex mollitia pariatur atque 
                labore maxime. Doloribus, cupiditate!
            </p>
            </div>
            <div className='flex justify-center lg:justify-start mt-6 md:mt-10'
            >
                <a href='https://wa.me/6285808587478' 
                       target='_blank' 
                       rel="noopener noreferrer" 
                       className="px-3.5 py-2 rounded-xl relative group w-full sm:w-max flex 
                       justify-center overflow-hidden bg-[#202D64] transition-all duration-300">
                        <span className="relative flex items-center font-sf-display justify-center 
                        text-white font-semibold text-sm md:text-base gap-4">
                                Hubungi Kami 
                            <span className="p-1 rounded-lg bg-transparent text-white transition-all duration-300 
                            group-hover:bg-white group-hover:text-[#202D64] flex items-center justify-center">
                                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300"/>
                            </span>
                        </span>
                    </a>
            </div>
        </div>        
    </section>
  );
};

export default About
"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/context/translations";

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  return (
    <nav className="sticky top-0 z-50 bg-background-light/95  backdrop-blur-md border-b border-nordic-dark/10 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center">
              <span className="material-icons text-white text-lg">apartment</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-nordic-dark ">
              LuxeEstate
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              className="text-mosque font-medium text-sm border-b-2 border-mosque px-1 py-1"
              href="#"
            >
              {t('buy')}
            </a>
            <a
              className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all"
              href="#"
            >
              {t('rent')}
            </a>
            <a
              className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all"
              href="#"
            >
              {t('sell')}
            </a>
            <a
              className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all"
              href="#"
            >
              {t('saved_homes')}
            </a>
          </div>
          <div className="flex items-center space-x-6">
            <div className="relative group hover:cursor-pointer">
              <button className="flex items-center gap-1 text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white font-medium text-sm transition-colors py-2">
                <span className="material-icons text-base">language</span>
                <span className="hidden sm:inline">{language.toUpperCase()}</span>
                <span className="material-icons text-sm transition-transform group-hover:rotate-180">expand_more</span>
              </button>
              <div className="absolute right-0 top-full w-32 bg-white dark:bg-background-dark rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-nordic-dark/5 dark:border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:-translate-y-1 z-50 overflow-hidden py-1">
                <button 
                  onClick={() => setLanguage("en")}
                  className={`w-full text-left flex items-center px-4 py-2.5 text-sm font-medium transition-colors ${language === 'en' ? 'text-mosque bg-mosque/5' : 'text-nordic-muted hover:text-nordic-dark hover:bg-black/5'}`}>
                    {t('en_full')}
                </button>
                <button 
                  onClick={() => setLanguage("es")}
                  className={`w-full text-left flex items-center px-4 py-2.5 text-sm font-medium transition-colors ${language === 'es' ? 'text-mosque bg-mosque/5' : 'text-nordic-muted hover:text-nordic-dark hover:bg-black/5'}`}>
                    {t('es_full')}
                </button>
                <button 
                  onClick={() => setLanguage("pt")}
                  className={`w-full text-left flex items-center px-4 py-2.5 text-sm font-medium transition-colors ${language === 'pt' ? 'text-mosque bg-mosque/5' : 'text-nordic-muted hover:text-nordic-dark hover:bg-black/5'}`}>
                    {t('pt_full')}
                </button>
              </div>
            </div>
            <button className="text-nordic-dark hover:text-mosque  :text-white transition-colors">
              <span className="material-icons">search</span>
            </button>
            <button className="text-nordic-dark hover:text-mosque  :text-white transition-colors relative">
              <span className="material-icons">notifications_none</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light "></span>
            </button>
            <button className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10  ml-2">
              <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-mosque transition-all">
                <img
                  alt="Profile"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAWhQZ663Bd08kmzjbOPmUk4UIxYooNONShMEFXLR-DtmVi6Oz-TiaY77SPwFk7g0OobkeZEOMvt6v29mSOD0Xm2g95WbBG3ZjWXmiABOUwGU0LOySRfVDo-JTXQ0-gtwjWxbmue0qDm91m-zEOEZwAW6iRFB1qC1bAU-wkjxm67Sbztq8w7srHkFT9bVEC86qG-FzhOBTomhAurNRmx9l8Yfqabk328NfdKuVLckgCdaPsNFE3yN65MeoRi05GA_gXIMwG4YDIeA"
                />
              </div>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu (Hidden by default, can be toggled via state) */}
      <div className="md:hidden border-t border-nordic-dark/5 bg-background-light  overflow-hidden h-0 transition-all duration-300">
        <div className="px-4 py-2 space-y-1">
          <a
            className="block px-3 py-2 rounded-md text-base font-medium text-mosque bg-mosque/10"
            href="#"
          >
            {t('buy')}
          </a>
          <a
            className="block px-3 py-2 rounded-md text-base font-medium text-nordic-dark hover:bg-black/5"
            href="#"
          >
            {t('rent')}
          </a>
          <a
            className="block px-3 py-2 rounded-md text-base font-medium text-nordic-dark hover:bg-black/5"
            href="#"
          >
            {t('sell')}
          </a>
          <a
            className="block px-3 py-2 rounded-md text-base font-medium text-nordic-dark hover:bg-black/5"
            href="#"
          >
            {t('saved_homes')}
          </a>
        </div>
      </div>
    </nav>
  );
}

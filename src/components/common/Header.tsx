import React, { useEffect, useRef, useState } from 'react';
import { Menu, GraduationCap, ShieldCheck, Phone, MessageSquare, ChevronDown } from 'lucide-react';
import { useApp, PublicRoute } from '../../context/AppContext.tsx';
import { INSTITUTION_INFO } from '../../data/initialData.ts';
import { MobileMenu } from './MobileMenu.tsx';
import { Logo } from './Logo.tsx';

export const Header: React.FC = () => {
  const {
    publicRoute,
    setPublicRoute,
    activeSection,
    setActiveSection,
    setIsAuthModalOpen,
    setAuthModalTab,
    currentUser,
    logout,
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccessDropdownOpen, setIsAccessDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isAccessDropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAccessDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAccessDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAccessDropdownOpen]);

  const navLinks: { label: string; route: PublicRoute }[] = [
    { label: 'Início', route: 'home' },
    { label: 'Sobre', route: 'sobre' },
    { label: 'Cursos', route: 'cursos' },
    { label: 'Matrículas', route: 'matriculas' },
    { label: 'Notícias', route: 'noticias' },
    { label: 'Galeria', route: 'galeria' },
    { label: 'Contactos', route: 'contactos' },
  ];

  const handleNavClick = (route: PublicRoute) => {
    setActiveSection('public');
    setPublicRoute(route);
  };

  const handleOpenAuth = (tab: 'student-login' | 'admin') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
    setIsAccessDropdownOpen(false);
  };

  return (
    <>
      <header className="site-header sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-colors">
        {/* Top Institutional Notification Bar */}
        <div className="bg-[#10385F] text-white text-[11px] py-1.5 px-4 hidden sm:block">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <span className="text-slate-200 font-medium truncate">
                Matrículas abertas para a 10.ª e 11.ª classes
              </span>
              <span className="text-slate-400 hidden md:inline" aria-hidden="true">|</span>
              <span className="text-slate-300 hidden md:inline truncate">
                Bairro Social, Luena - Moxico (Zona Militar)
              </span>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <a
                href={`tel:${INSTITUTION_INFO.phone1Raw}`}
                className="flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3 h-3 text-[#F28C28]" />
                <span>{INSTITUTION_INFO.phone1}</span>
              </a>
              <span className="text-slate-500" aria-hidden="true">•</span>
              <a
                href={`https://wa.me/${INSTITUTION_INFO.phone1Raw}?text=Olá,%20gostaria%20de%20informações%20sobre%20as%20matrículas%20no%20ITPSS`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-emerald-300 hover:text-emerald-200 transition-colors font-medium"
              >
                <MessageSquare className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
              <span className="text-slate-500 hidden lg:inline" aria-hidden="true">•</span>
              <span className="text-slate-200 font-medium hidden lg:inline tabular-nums">
                Licença {INSTITUTION_INFO.license}
              </span>
            </div>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="site-header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 h-20">
            {/* Logo with official circular emblem */}
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="group cursor-pointer text-left shrink-0"
              aria-label="Ir para a página inicial do ITPSS"
            >
              <Logo size="md" subtitleClassName="lg:hidden xl:block" />
            </button>

            {/* Desktop Navigation Links */}
            <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === 'public' && publicRoute === link.route;
                return (
                  <button
                    key={link.route}
                    type="button"
                    onClick={() => handleNavClick(link.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-2.5 xl:px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer relative whitespace-nowrap ${
                      isActive
                        ? 'text-[#1456A0] font-semibold'
                        : 'text-slate-600 hover:text-[#10385F] hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-2.5 right-2.5 xl:left-3.5 xl:right-3.5 h-0.5 bg-[#1456A0] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              {/* Access dropdown (Student / Admin) */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsAccessDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-[#10385F] bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-all cursor-pointer border border-slate-200 whitespace-nowrap"
                  aria-expanded={isAccessDropdownOpen}
                  aria-haspopup="true"
                >
                  <GraduationCap className="w-4 h-4 text-[#1456A0]" />
                  <span>Áreas Restritas</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      isAccessDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isAccessDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200/80 py-2 z-50 animate-fade-in-down">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Acesso aos Portais
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenAuth('student-login')}
                      className="w-full px-4 py-2.5 text-left text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-[#1456A0] flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <GraduationCap className="w-4 h-4 text-[#1456A0]" />
                      <div>
                        <div className="font-semibold">Portal do Aluno</div>
                        <div className="text-[10px] text-slate-400">Consultar notas e horários</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenAuth('admin')}
                      className="w-full px-4 py-2.5 text-left text-xs font-medium text-slate-700 hover:bg-amber-50 hover:text-[#F28C28] flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#F28C28]" />
                      <div>
                        <div className="font-semibold">Painel Administrativo</div>
                        <div className="text-[10px] text-slate-400">Gestão e secretaria</div>
                      </div>
                    </button>

                    {currentUser && (
                      <div className="pt-2 mt-1 border-t border-slate-100 px-4 py-1">
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setIsAccessDropdownOpen(false);
                          }}
                          className="text-[11px] text-rose-600 hover:underline cursor-pointer w-full text-left"
                        >
                          Terminar Sessão ({currentUser.name})
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Matrículas Orange CTA Button */}
              <button
                type="button"
                onClick={() => handleNavClick('matriculas')}
                className="px-4 xl:px-5 py-2.5 bg-[#F28C28] hover:bg-[#e07b16] text-white font-semibold text-sm rounded-xl shadow-sm hover:shadow transition-all btn-tactile cursor-pointer flex items-center gap-2 whitespace-nowrap"
              >
                <span>Matrículas</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2.5 text-slate-700 hover:text-[#10385F] hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                aria-label="Abrir menu de navegação"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Responsive Hamburger Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};

import React, { useState } from "react";
import { User, X, Menu } from "lucide-react";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-[#1F6482] text-white py-6 relative">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img src="/logo-uane.png" alt="Logo UANE" />
        </div>

        <nav className="hidden md:flex space-x-6 font-bold text-xs uppercase tracking-normal leading-tight font-noto items-center">
          <a href="#" className="hover:text-teal-200 transition-colors">
            CURSOS
          </a>
          <a href="#" className="hover:text-teal-200 transition-colors">
            PROFESSORES
          </a>
          <a href="#" className="hover:text-teal-200 transition-colors">
            SOBRE A UANE
          </a>
          <a href="#" className="hover:text-teal-200 transition-colors">
            PARCERIAS
          </a>
          <a
            href="#"
            className="hover:text-teal-200 transition-colors flex items-center group"
          >
            <div className="bg-white group-hover:bg-teal-200 rounded-full p-1 flex items-center justify-center transition-colors mr-2">
              <User className="text-black w-4 h-4" />
            </div>
            PORTAL DO ALUNO
          </a>
        </nav>

        <button
          className="md:hidden text-white z-50 relative"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={closeMenu}
        />
      )}

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#1F6482] shadow-lg border-t border-teal-200 z-50 transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-4"
        }`}
      >
        <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
          <a
            href="#"
            className="hover:text-teal-200 transition-colors font-bold text-sm uppercase tracking-normal py-2 px-2 hover:bg-[#2a7a95] rounded"
            onClick={closeMenu}
          >
            CURSOS
          </a>
          <a
            href="#"
            className="hover:text-teal-200 transition-colors font-bold text-sm uppercase tracking-normal py-2 px-2 hover:bg-[#2a7a95] rounded"
            onClick={closeMenu}
          >
            PROFESSORES
          </a>
          <a
            href="#"
            className="hover:text-teal-200 transition-colors font-bold text-sm uppercase tracking-normal py-2 px-2 hover:bg-[#2a7a95] rounded"
            onClick={closeMenu}
          >
            SOBRE A UANE
          </a>
          <a
            href="#"
            className="hover:text-teal-200 transition-colors font-bold text-sm uppercase tracking-normal py-2 px-2 hover:bg-[#2a7a95] rounded"
            onClick={closeMenu}
          >
            PARCERIAS
          </a>
          <a
            href="#"
            className="hover:text-teal-200 transition-colors flex items-center group font-bold text-sm uppercase tracking-normal py-2 px-2 hover:bg-[#2a7a95] rounded"
            onClick={closeMenu}
          >
            <div className="bg-white group-hover:bg-teal-200 rounded-full p-1 flex items-center justify-center transition-colors mr-2">
              <User className="text-black w-4 h-4" />
            </div>
            PORTAL DO ALUNO
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

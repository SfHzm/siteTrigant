import { useState, useEffect, useRef } from "react";
import LogoTrigantBlanc from "../assets/logo/TrigantBlanc.png";
import LogoTrigantNoir from "../assets/logo/TrigantNoir.png";
import pessacLogoBlanc from "../assets/logo/LogoPessacBlanc.png";
import pessacLogoNoir from "../assets/logo/LogoPessacNoir.png";
import "./navbar.scss";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef(null);
  const location = useLocation();

  // Fermer quand on clique à l'extérieur
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Détecter le scroll
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 0);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`navbar justify-center items-start top-0 fixed lg:py-10 ${
        scrolled
          ? `${menuOpen ? "bg-transparent" : "bg-menu-scroll"}`
          : "bg-transparent"
      }  `}
      style={{ zIndex: 30 }}
    >
      <div className="navbar-start left-0 top-0 fixed w-fit">
        <div className="relative" ref={dropdownRef}>
          <label className="swap swap-rotate p-1 z-[100] absolute left-0 top-0 lg:pt-10 lg:pl-10">
            <input
              type="checkbox"
              checked={menuOpen}
              onChange={() => setMenuOpen(!menuOpen)}
            />

            <svg
              className={`swap-off ${
                scrolled ? "fill-black" : "fill-bg"
              } w-[24px] h-[24px] md:w-[38px] md:h-[38px] lg:w-[40px] lg:h-[40px]`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
            </svg>

            <svg
              className={`swap-on fill-bg  w-[24px] h-[24px] md:w-[38px] md:h-[38px] lg:w-[40px] lg:h-[40px]`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
            </svg>
          </label>
          <ul
            tabIndex="0"
            className={`menu bg-menu absolute top-0 text-white-text divide-y-1 divide-white-text font-artemisia text-sm w-50 h-fit py-12 items-center my-slide-menu md:w-[40vw] md:h-fit md:text-lg lg:w-70 lg:py-20
              ${menuOpen ? "open" : "closed"}`}
            style={{ zIndex: 60 }}
          >
            <Link
              to="/"
              className={`link-container ${
                location.pathname === "/" ? "text-accent-gold" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              ACCUEIL
            </Link>
            <Link
              to="/histoire"
              className={`link-container ${
                location.pathname === "/histoire" ? "text-accent-gold" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              HISTOIRE
            </Link>
            <Link
              to="/mariage"
              className={`link-container ${
                location.pathname === "/mariage" ? "text-accent-gold" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              MARIAGES
            </Link>

            <Link
              to="/evenements-professionnels"
              className={`link-container ${
                location.pathname === "/evenements-professionnels" ? "text-accent-gold" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              ÉVÉNEMENTS PROFESSIONNELS
            </Link>

            {/* Bouton CTA séparé des liens */}
            <div className="w-full flex justify-center mt-8 mb-2 !border-t-0">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-block font-artemisia-bold text-sm md:text-base tracking-wide border-2 border-accent-gold text-accent-gold bg-transparent hover:bg-accent-gold/15 active:bg-accent-gold/25 py-2.5 px-7 rounded-md transition-colors duration-300"
              >
                Nous contacter
              </Link>
            </div>
          </ul>
        </div>
      </div>
      <div
        className={`navbar-center w-fit ${
          menuOpen ? "menu-open" : "menu-closed"
        }`}
      >
        <Link to={"/"} className="flex flex-col gap-1.5 items-center">
          <img
            src={scrolled ? LogoTrigantNoir : LogoTrigantBlanc}
            alt="Trigant Logo"
            className={`w-40 md:w-70 lg:w-80`}
          />
          <img
            src={scrolled ? pessacLogoNoir : pessacLogoBlanc}
            alt="Pessac-Leognan Logo"
            className={`w-30 md:w-50`}
          />
        </Link>
      </div>

      {scrolled && (
        <div
          className="navbar-end right-10 bottom-10 fixed w-fit border-white/20 bg-accent-gold text-white rounded-full p-1.5 cursor-pointer hover:bg-white/90 hover:text-accent-gold border-2 hover:border-accent-gold transition-colors duration-300"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </div>
      )}
    </div>
  );
}

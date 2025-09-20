import { createPortal } from "react-dom";
import { useMap } from "react-leaflet";
import {
  MapControlsContainer,
  LanguageDropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
} from "../styles/festivalMapFunctions/MapControls.styled";
import i18n from "../../utils/i18n";
import { useState, useEffect, useRef } from "react";
import { languages } from "../../utils/languages";
import { CSSTransition } from "react-transition-group";
import "../styles/global/ModalTransition.css";

// icons
import { FiPlus, FiMinus, FiChevronDown } from "react-icons/fi";
import { MdGpsFixed } from "react-icons/md";
import L from "leaflet";

export function MapControls({ requestLocation }) {
  const nodeRef = useRef(null);
  const map = useMap();
  if (!map) return null;

  const mapContainer = map.getContainer();
  const [currentLang, setCurrentLang] = useState(i18n.language);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const wrapperRef = useRef(null);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setCurrentLang(code);
    setDropdownOpen(false);
  };

  // Listen for external language changes
  useEffect(() => {
    const handleLanguageChanged = (lng) => setCurrentLang(lng);
    i18n.on("languageChanged", handleLanguageChanged);
    return () => i18n.off("languageChanged", handleLanguageChanged);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Prevent clicks propagating to the map
  useEffect(() => {
    if (wrapperRef.current) {
      L.DomEvent.disableClickPropagation(wrapperRef.current);
      L.DomEvent.on(
        wrapperRef.current,
        "touchstart touchmove touchend touchcancel",
        L.DomEvent.stopPropagation
      );
    }
  }, []);

  const currentLanguageObj = languages.find((l) => l.code === currentLang);

  return createPortal(
    <MapControlsContainer ref={wrapperRef}>
      <button onClick={() => map.zoomIn()}>
        <FiPlus size={20} />
      </button>
      <button onClick={() => map.zoomOut()}>
        <FiMinus size={20} />
      </button>
      <button onClick={requestLocation}>
        <MdGpsFixed size={20} />
      </button>

      {/* language */}
      <LanguageDropdown ref={dropdownRef}>
        <DropdownButton onClick={() => setDropdownOpen(!dropdownOpen)}>
          <span
            style={{ fontSize: "14px" }}
            className={currentLanguageObj.flagClass}
          ></span>
          <FiChevronDown />
        </DropdownButton>

        <CSSTransition
          in={dropdownOpen}
          timeout={400}
          classNames="fade"
          unmountOnExit
          nodeRef={nodeRef}
        >
          <DropdownMenu ref={nodeRef}>
            {languages.map((lang) => (
              <DropdownItem
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
              >
                <span className={lang.flagClass}></span> {lang.label}
              </DropdownItem>
            ))}
          </DropdownMenu>
        </CSSTransition>
      </LanguageDropdown>
    </MapControlsContainer>,
    mapContainer
  );
}

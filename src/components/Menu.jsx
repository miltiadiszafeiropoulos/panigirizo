import { useRef, useEffect, useState } from "react";
import { useMap } from "react-leaflet";
import { createPortal } from "react-dom";
import {
  Container,
  LogoWrapper,
  CloseButton,
  Overlay,
  Content,
} from "./styles/Menu.styled";
import { CSSTransition } from "react-transition-group";
import "../components/styles/global/ModalTransition.css";
// icons
import { IoCloseCircle } from "react-icons/io5";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa"; // example social icons

export function Menu({ isOpen, close }) {
  const wrapperRef = useRef(null);
  const nodeRef = useRef(null);

  const map = useMap();
  if (!map) return null;
  const mapContainer = map.getContainer();

  // Left swipe wrapper for closing menu
  function LeftSwipeWrapper({ children, close, swipeThreshold = 100 }) {
    const [touchStartX, setTouchStartX] = useState(null);
    const [touchEndX, setTouchEndX] = useState(null);

    const handleTouchStart = (e) => {
      setTouchStartX(e.touches[0].clientX);
    };

    const handleTouchMove = (e) => {
      setTouchEndX(e.touches[0].clientX);
    };

    const handleTouchEnd = () => {
      if (touchStartX !== null && touchEndX !== null) {
        const swipeDistance = touchEndX - touchStartX;
        if (swipeDistance < -swipeThreshold) {
          close();
        }
      }
      setTouchStartX(null);
      setTouchEndX(null);
    };

    return (
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "pan-y" }} // allow vertical scroll
      >
        {children}
      </div>
    );
  }

  // Disable map gestures when menu is open
  useEffect(() => {
    if (!map) return;

    if (isOpen) {
      map.dragging.disable();
      map.scrollWheelZoom.disable();
      map.doubleClickZoom.disable();
      map.touchZoom.disable();
    } else {
      map.dragging.enable();
      map.scrollWheelZoom.enable();
      map.doubleClickZoom.enable();
      map.touchZoom.enable();
    }
  }, [isOpen, map]);

  return createPortal(
    <CSSTransition
      in={isOpen}
      timeout={400}
      classNames="slide"
      unmountOnExit
      nodeRef={nodeRef}
    >
      <>
        {/* Overlay */}
        <Overlay onClick={close} />

        {/* Menu with swipe support */}
        <LeftSwipeWrapper close={close}>
          <Container
            ref={(el) => {
              nodeRef.current = el;
              wrapperRef.current = el;
            }}
          >
            <CloseButton onClick={close}>
              <IoCloseCircle size={35} />
            </CloseButton>

            <LogoWrapper>
              <img src="/LOGO.png" alt="Logo" />
            </LogoWrapper>

            <Content>
              <h2>Το πανηγυρίζω είναι ...</h2>
              <p>
                Αυτό είναι ένα παράδειγμα παραγράφου που περιγράφει το
                περιεχόμενο του μενού. Μπορεί να περιλαμβάνει πληροφορίες για το
                πανηγύρι, περιγραφή ή οτιδήποτε άλλο θέλεις.
              </p>

              <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <FaFacebookF size={25} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaInstagram size={25} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <FaTwitter size={25} />
                </a>
              </div>
            </Content>
          </Container>
        </LeftSwipeWrapper>
      </>
    </CSSTransition>,
    mapContainer
  );
}

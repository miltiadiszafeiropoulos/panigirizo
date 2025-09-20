import { useEffect, useRef, useState } from "react";
import { CSSTransition } from "react-transition-group";
import { useTranslation } from "react-i18next";
import {
  StyledModal,
  InsideModal,
  ButtonShare,
  ShareDropdown,
  CalendarButton,
  ToolTipCopy,
  DivSlider,
  ButtonDate,
  DivPeriexomeno,
  CategoryBadge,
  MapBadge,
  CloseButton,
  Eikona,
  BottomButtons,
  ActionButton,
} from "./styles/ModalFestival.styled";
import "./styles/global/ModalTransition.css";

// icons
import {
  FaMapLocationDot,
  FaClock,
  FaFacebook,
  FaXTwitter,
  FaLink,
} from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { FaShareAlt, FaCalendarAlt } from "react-icons/fa";
import { SiGooglecalendar } from "react-icons/si";
import { BsFillSignTurnRightFill } from "react-icons/bs";
import { IoTicketSharp } from "react-icons/io5";

export function ModalFestival({ isOpen, onClose, festival }) {
  const nodeRef = useRef(null);
  const shareRef = useRef(null);
  const { t } = useTranslation();
  const buttonRefs = useRef([]);
  const [showShare, setShowShare] = useState(false);
  const [showCopiedTooltip, setShowCopiedTooltip] = useState(false);
  // swipe
  const [touchStartY, setTouchStartY] = useState(null);
  const [touchEndY, setTouchEndY] = useState(null);

  // tabs with all festivals(dates)
  const festivals = Array.isArray(festival) ? festival : [festival]; //all festivals group info
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
    }
  }, [isOpen]);

  // scroll effect for tabs with dates
  useEffect(() => {
    if (buttonRefs.current[activeIndex]) {
      buttonRefs.current[activeIndex].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  const current = festivals[activeIndex]; // current festival info

  // change url for each tab the user chooses
  useEffect(() => {
    if (!isOpen || !festivals[activeIndex]) return;

    const url = new URL(window.location.href);
    url.searchParams.set("festivalId", festivals[activeIndex].id);
    window.history.replaceState(null, "", url.toString());
  }, [activeIndex, isOpen, festivals]);

  // ────────────────────────────────────────────────────────────────────────────
  //  Swipe‑to‑close on mobile
  // ────────────────────────────────────────────────────────────────────────────
  const handleTouchStart = (e) => setTouchStartY(e.touches[0].clientY);
  const handleTouchMove = (e) => setTouchEndY(e.touches[0].clientY);
  const handleTouchEnd = () => {
    if (touchStartY != null && touchEndY != null) {
      const dy = touchEndY - touchStartY;
      if (dy > 300) onClose();
    }
    setTouchStartY(null);
    setTouchEndY(null);
  };

  // for google maps navigation
  const handleNavigate = () => {
    if (!current?.position) return;
    const [lat, lng] = current.position;
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
      "_blank"
    );
  };

  // for google calendar pass the data
  const handleAddToCalendar = () => {
    if (!current?.date || !current?.title) return;
    const text = encodeURIComponent(current.title);
    const details = encodeURIComponent(current.description || "");
    const location = encodeURIComponent(current.location || "");
    const dates = encodeURIComponent(current.date.replace(/-/g, ""));
    window.open(
      `https://www.google.com/calendar/render?action=TEMPLATE&text=${text}&details=${details}&location=${location}&dates=${dates}/${dates}`,
      "_blank"
    );
  };

  const handleShare = (platform) => {
    const shareUrl = window.location.href;
    const text = encodeURIComponent(
      `${current?.title} - ${current?.location || ""}`
    );
    let url = "";

    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
        window.open(url, "_blank");
        break;
      case "x":
        url = `https://twitter.com/intent/tweet?text=${text}&url=${shareUrl}`;
        window.open(url, "_blank");
        break;
      case "copy":
        navigator.clipboard
          .writeText(shareUrl)
          .then(() => {
            setShowCopiedTooltip(true);
            setTimeout(() => setShowCopiedTooltip(false), 2000); // hide after 2s
          })
          .catch(() => {
            console.error("Failed to copy URL");
          });
        break;
      default:
        return;
    }
  };

  useEffect(() => {
    const mapContainer = document.querySelector(".leaflet-container");
    if (!mapContainer) return;

    if (isOpen) {
      mapContainer.style.pointerEvents = "none";
    } else {
      mapContainer.style.pointerEvents = "auto";
    }
  }, [isOpen]);

  return (
    <CSSTransition
      in={isOpen}
      timeout={400}
      classNames="modal"
      nodeRef={nodeRef}
      unmountOnExit
    >
      <StyledModal
        onClick={() => {
          onClose();
          setShowShare(false);
        }}
      >
        <CloseButton
          onClick={() => {
            onClose();
            setShowShare(false);
          }}
        >
          <IoClose size={28} />
        </CloseButton>

        <InsideModal
          ref={nodeRef}
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Image with category badge */}
          <div>
          <div style={{ display: "flex" }}>
            <Eikona src={current?.image} />
            {current?.category && (
              <CategoryBadge>{current.category}</CategoryBadge>
            )}

            {/* Share button */}
            <div style={{ position: "absolute", top: "10px", right: "20px" }}>
              <ButtonShare onClick={() => setShowShare((prev) => !prev)}>
                <FaShareAlt size={18} />
              </ButtonShare>

              <CSSTransition
                in={showShare}
                timeout={200}
                classNames="fade"
                unmountOnExit
                nodeRef={shareRef}
              >
                <ShareDropdown ref={shareRef}>
                  <FaFacebook
                    size={20}
                    color="#1877F2"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleShare("facebook")}
                  />
                  <FaXTwitter
                    size={20}
                    color="black"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleShare("x")}
                  />
                  <div style={{ position: "relative" }}>
                    <FaLink
                      size={20}
                      color="black"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleShare("copy")}
                    />
                    {showCopiedTooltip && (
                      <ToolTipCopy>{t("copied")}</ToolTipCopy>
                    )}
                  </div>
                </ShareDropdown>
              </CSSTransition>
              <CalendarButton onClick={handleAddToCalendar}>
                <SiGooglecalendar size={18} />
              </CalendarButton>
            </div>
          </div>

          {/* Date slider always below image */}
          <DivSlider>
            {festivals.map((f, i) => (
              <ButtonDate
                key={f?.id || i}
                ref={(el) => (buttonRefs.current[i] = el)}
                onClick={() => setActiveIndex(i)}
                $isActive={i === activeIndex}
              >
                <FaCalendarAlt size={14} />
                {f?.date} | <FaClock size={14} /> {f?.time}
              </ButtonDate>
            ))}
          </DivSlider>

          {/* Modal content */}
          <DivPeriexomeno>
            {/* location section */}
            {current?.location && (
              <MapBadge style={{ justifyContent: "flex-start" }}>
                <FaMapLocationDot
                  style={{ marginRight: "10px", fontSize: "20px" }}
                />
                {current.location}
              </MapBadge>
            )}

            <div>
              <h2>{current?.title}</h2>
              <p>{current?.description}</p>
            </div>
          </DivPeriexomeno>
</div>

          {/* Bottom action buttons */}
          <BottomButtons>
            <ActionButton className="maps" onClick={handleNavigate}>
              <BsFillSignTurnRightFill size={20} /> {t("navigation")}
            </ActionButton>

            {current?.link ? (
              <a
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", flex: 1, display: "contents" }}
              >
                <ActionButton className="link">
                  <IoTicketSharp size={20} /> {t("ticket")}
                </ActionButton>
              </a>
            ) : (
              <ActionButton className="link" disabled>
                <IoTicketSharp size={20} /> {t("ticket")}
              </ActionButton>
            )}
          </BottomButtons>
        </InsideModal>
      </StyledModal>
    </CSSTransition>
  );
}

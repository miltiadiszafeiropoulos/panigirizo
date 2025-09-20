import { useState, useEffect, useRef } from "react";
import { useMap, Circle, Tooltip } from "react-leaflet";
import { createPortal } from "react-dom";
import { FiMapPin, FiMusic, FiChevronUp, FiChevronDown } from "react-icons/fi";
import L from "leaflet";
import {
  SearchWrapper,
  SearchBox,
  SearchInput,
  ToggleButton,
  DropdownTop,
  SuggestionsBox,
  SuggestionItem,
  LeafletBottomCenter,
} from "../styles/festivalFilter/SearchFilter.styled";
import { useTranslation } from "react-i18next";
import { CSSTransition } from "react-transition-group";
import "../styles/global/ModalTransition.css";

export function SearchContent({ festivals, onSearchTypeChange, onFestivalSelect }) {
  const map = useMap();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState("");
  const [searchType, setSearchType] = useState("festival"); // "festival" or "location"
  const [suggestions, setSuggestions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [circlePosition, setCirclePosition] = useState(null);
  const [circleLabel, setCircleLabel] = useState("");
  const typingTimeout = useRef(null);
  const wrapperRef = useRef(null);
  const nodeRef = useRef(null);

  const SUGGESTION_LIMIT = 10;

  const searchOptions = [
    { type: "festival", label: t("festival"), icon: <FiMusic size={16} /> },
    { type: "location", label: t("location"), icon: <FiMapPin size={16} /> },
  ];

  // Disable map interactions on search wrapper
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

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
    onSearchTypeChange?.(type);
    setDropdownOpen(false);
    setSearchText("");
    setSuggestions([]);
    setCirclePosition(null);
  };

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const handleInputChange = (text) => {
    setSearchText(text);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);

    typingTimeout.current = setTimeout(async () => {
      if (searchType === "festival" && text.length > 0) {
        const matches = festivals
          .filter((f) => f.title.toLowerCase().includes(text.toLowerCase()))
          .sort((a, b) => {
            const indexA = a.title.toLowerCase().indexOf(text.toLowerCase());
            const indexB = b.title.toLowerCase().indexOf(text.toLowerCase());
            return indexA - indexB;
          });
        setSuggestions(matches.slice(0, SUGGESTION_LIMIT));
      } else if (searchType === "location" && text.length >= 2) {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
              text
            )}&addressdetails=1&limit=5`,
            { headers: { "Accept-Language": "el" } }
          );
          const data = await res.json();
          setSuggestions(
            data.map((item, idx) => ({
              id: `loc-${idx}`,
              title: item.display_name,
              position: [parseFloat(item.lat), parseFloat(item.lon)],
              type: "location",
            }))
          );
        } catch (err) {
          console.error(err);
        }
      } else {
        setSuggestions([]);
      }
    }, 400);
  };

  const selectFestival = (festival) => {
    if (festival.position) map.setView(festival.position, 20);
    setSearchText(festival.title);
    setSuggestions([]);
    onFestivalSelect?.(festival);
    setCirclePosition(null);
  };

  const selectSuggestion = (item) => {
    if (searchType === "festival") {
      selectFestival(item);
    } else if (searchType === "location") {
      map.setView(item.position, 18);
      setCirclePosition(item.position);
      setCircleLabel(item.title);
      setSearchText(item.title);
      setSuggestions([]);
    }
  };

  const handleSearch = async () => {
    if (!map || !searchText.trim()) return;
    const input = searchText.trim();

    if (searchType === "festival") {
      if (input.length === 0) {
        setSuggestions([]);
        return;
      }
      const matches = festivals
        .filter((f) => f.title.toLowerCase().includes(input.toLowerCase()))
        .sort((a, b) => {
          const indexA = a.title.toLowerCase().indexOf(input.toLowerCase());
          const indexB = b.title.toLowerCase().indexOf(input.toLowerCase());
          return indexA - indexB;
        });

      if (matches.length === 0) {
        setSuggestions([{ id: "no-results", title: t("noFestivalFound"), type: "none" }]);
      } else if (matches.length === 1) {
        selectFestival(matches[0]);
      } else {
        setSuggestions(matches.slice(0, SUGGESTION_LIMIT));
      }

      setCirclePosition(null);
    } else if (searchType === "location") {
      // location search logic (unchanged)
      let exactLocation = null;
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            input
          )}&addressdetails=1&limit=1`
        );
        const data = await res.json();
        if (data.length > 0) exactLocation = data[0];

        if (exactLocation) {
          const position = [parseFloat(exactLocation.lat), parseFloat(exactLocation.lon)];
          map.setView(position, 18);
          setCirclePosition(position);
          setCircleLabel(searchText);
          setSearchText(exactLocation.display_name);
          setSuggestions([]);
        } else {
          setSuggestions([{ id: "location-unavailable", title: t("locationUnavailable"), type: "none" }]);
          setCirclePosition(null);
        }
      } catch (err) {
        console.error(err);
        setCirclePosition(null);
      }
    }
  };

  const selectedOption = searchOptions.find((o) => o.type === searchType);

  return (
    <SearchWrapper ref={wrapperRef}>
      <SearchBox>
        <ToggleButton onClick={toggleDropdown}>
          {selectedOption.icon}
          <span style={{ marginLeft: "5px" }}>{selectedOption.label}</span>
          {dropdownOpen ? (
            <FiChevronUp size={14} style={{ marginLeft: "5px" }} />
          ) : (
            <FiChevronDown size={14} style={{ marginLeft: "5px" }} />
          )}
        </ToggleButton>

        <CSSTransition in={dropdownOpen} timeout={400} classNames="fade" unmountOnExit nodeRef={nodeRef}>
          <DropdownTop ref={nodeRef}>
            {searchOptions.map((opt) => (
              <label key={opt.type} style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                {opt.icon}
                {opt.label}
                <input
                  type="radio"
                  name="searchType"
                  value={opt.type}
                  checked={searchType === opt.type}
                  onChange={() => handleSearchTypeChange(opt.type)}
                  style={{ marginLeft: "auto" }}
                />
              </label>
            ))}
          </DropdownTop>
        </CSSTransition>

        <SearchInput
          type="text"
          value={searchText}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={searchType === "festival" ? t("searchFestival") : t("searchLocation")}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (suggestions.length > 0 && suggestions[0].type !== "none") {
                selectSuggestion(suggestions[0]);
              } else {
                handleSearch();
              }
              e.target.blur();
            }
          }}
        />
      </SearchBox>

      {suggestions.length > 0 && (
        <SuggestionsBox>
          {suggestions.map((item, index) => (
            <SuggestionItem
              key={item.id}
              onClick={() => item.type !== "none" && selectSuggestion(item)}
              style={{
                cursor: item.type === "none" ? "default" : "pointer",
                opacity: item.type === "none" ? 0.6 : 1,
                backgroundColor: index === 0 && item.type !== "none" ? "#f0f0f0" : "transparent",
              }}
            >
              {item.title}
            </SuggestionItem>
          ))}
        </SuggestionsBox>
      )}

      {circlePosition && searchType === "location" && (
        <Circle center={circlePosition} radius={10} pathOptions={{ color: "red" }}>
          <Tooltip>{circleLabel}</Tooltip>
        </Circle>
      )}
    </SearchWrapper>
  );
}

export function SearchFilter({ festivals, onSearchTypeChange, onFestivalSelect }) {
  const map = useMap();
  if (!map) return null;

  return createPortal(
    <LeafletBottomCenter>
      <SearchContent
        festivals={festivals}
        onSearchTypeChange={onSearchTypeChange}
        onFestivalSelect={onFestivalSelect}
      />
    </LeafletBottomCenter>,
    document.body
  );
}

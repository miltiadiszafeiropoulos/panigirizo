import { useState, useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import { createPortal } from "react-dom";
import { FiFilter } from "react-icons/fi";
import {
  FilterWrapper,
  FilterButton,
  Dropdown,
  ResetButton,
  SubmitButton,
} from "../styles/festivalFilter/FilterDropdown.styled";
import { DateFilter } from "./DateFilter";
import { CategoryFilter } from "./CategoryFilter";
import L from "leaflet";
import { CSSTransition } from "react-transition-group";
import "../styles/global/ModalTransition.css";
import { useTranslation } from "react-i18next";

export function FilterDropdown({ onDateFilter, onCategorySelect }) {
  const { t } = useTranslation();
  const map = useMap();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const nodeRef = useRef(null); // css transition

  const today = new Date().toISOString().split("T")[0];

  // Local state (editing, not yet applied)
  const [dateRange, setDateRange] = useState({ start: today, end: "" });
  const [categories, setCategories] = useState([]);

  // Applied state (only changes after submit)
  const [appliedDate, setAppliedDate] = useState({ start: today, end: "" });
  const [appliedCategories, setAppliedCategories] = useState([]);

  // Prevent clicks propagating to map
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

  // close dropdown when click outside dropdown
  useEffect(() => {
  function handleClickOutside(event) {
    if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
      setOpen(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  document.addEventListener("touchstart", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
    document.removeEventListener("touchstart", handleClickOutside);
  };
}, [wrapperRef]);


  const handleResetAll = () => {
    const resetDates = { start: today, end: "" };
    const resetCategories = [];
    setDateRange(resetDates);
    setCategories(resetCategories);
    // Also reset applied filters
    setAppliedDate(resetDates);
    setAppliedCategories(resetCategories);
    onDateFilter?.(resetDates);
    onCategorySelect?.(resetCategories);
  };

  const handleSubmit = () => {
    setAppliedDate(dateRange);
    setAppliedCategories(categories);
    onDateFilter?.(dateRange);
    onCategorySelect?.(categories);
    setOpen(false);
  };

  // ✅ Active count is based on applied state only
  const activeCount =
    appliedCategories.length +
    (appliedDate.start !== today ? 1 : 0) +
    (appliedDate.end ? 1 : 0);

  if (!map) return null;

  return createPortal(
    <FilterWrapper ref={wrapperRef}>
      <FilterButton $active={activeCount > 0} onClick={() => setOpen(!open)}>
        <FiFilter size={20} />
        {activeCount > 0 && <span className="counter">{activeCount}</span>}
      </FilterButton>
      {/* ✅ Animate Dropdown */}
      <CSSTransition
        in={open}
        timeout={400}
        classNames="fade"
        unmountOnExit
        nodeRef={nodeRef}
      >
        <Dropdown ref={nodeRef}>
          <DateFilter
            start={dateRange.start}
            end={dateRange.end}
            onDateChange={setDateRange}
          />
          <CategoryFilter
            selected={categories}
            onCategoryChange={setCategories}
          />
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            <SubmitButton type="button" onClick={handleSubmit}>
              {t("submit")}
            </SubmitButton>
            <ResetButton type="button" onClick={handleResetAll}>
              {t("reset")}
            </ResetButton>
          </div>
        </Dropdown>
      </CSSTransition>
    </FilterWrapper>,
    // map.getContainer()
    document.body // ⬅️ instead of map.getContainer()
  );
}

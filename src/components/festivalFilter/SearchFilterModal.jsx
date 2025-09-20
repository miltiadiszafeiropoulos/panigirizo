import { useState, useEffect } from "react";
import {
  SearchWrapper,
  SearchBox,
  SearchInput,
  SuggestionsBox,
  SuggestionItem,
} from "../styles/festivalFilter/SearchFilterModal.styled";
import { useTranslation } from "react-i18next";

export function SearchFilterModal({
  searchTerm,
  setSearchTerm,
  onSearchSubmit,
  festivals,
  onFestivalClick,
}) {
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [arrowNavigation, setArrowNavigation] = useState(false); // track if user used arrow keys

  // Filter suggestions
  const suggestions = festivals
    .filter((f) => f.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .slice(0, 10);

  // Reset active index whenever searchTerm changes
  useEffect(() => {
    setActiveIndex(0);
    setArrowNavigation(false); // reset arrow navigation when user types
  }, [searchTerm]);

  // Handle keyboard navigation
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      if (suggestions[activeIndex]) {
        const selected = suggestions[activeIndex];
        setSearchTerm(selected.title); // fill input with selected
        onFestivalClick(selected);
        setArrowNavigation(false); // reset
      } else {
        onSearchSubmit?.();
      }
    } else if (e.key === "ArrowDown") {
      setArrowNavigation(true);
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      setArrowNavigation(true);
      setActiveIndex(
        (prev) => (prev - 1 + suggestions.length) % suggestions.length
      );
    }
  };

  // Handle clicking a suggestion
  const handleClickSuggestion = (index) => {
    const selected = suggestions[index];
    if (!selected) return;
    setSearchTerm(selected.title);
    onFestivalClick(selected);
    setActiveIndex(0);
    setArrowNavigation(false);
  };

  // Only update input when user navigates with arrows
  useEffect(() => {
    if (arrowNavigation && suggestions[activeIndex]) {
      setSearchTerm(suggestions[activeIndex].title);
    }
  }, [activeIndex, arrowNavigation]);

  return (
    <SearchWrapper>
      <SearchBox>
        <SearchInput
          type="text"
          placeholder={t("allFestivals.search")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 150)}
        />
      </SearchBox>

      {isFocused && searchTerm.length > 0 && suggestions.length > 0 && (
        <SuggestionsBox>
          {suggestions.map((f, i) => (
            <SuggestionItem
              key={f.id}
              onClick={() => handleClickSuggestion(i)}
              style={{
                backgroundColor: i === activeIndex ? "#f0f0f0" : "transparent",
              }}
            >
              {f.title}
            </SuggestionItem>
          ))}
        </SuggestionsBox>
      )}
    </SearchWrapper>
  );
}

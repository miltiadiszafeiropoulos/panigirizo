import { useRef, useState, useMemo, useEffect } from "react";
import { CSSTransition } from "react-transition-group";
import { SearchFilterModal } from "../components/festivalFilter/SearchFilterModal.jsx";
import { IoCloseCircle } from "react-icons/io5";
import { MdLocationOn, MdEvent, MdAccessTime, MdSort, MdArrowUpward, MdArrowDownward } from "react-icons/md";
import { GiClick } from "react-icons/gi";

import {
  StyledModal,
  InsideModal,
  CloseButton,
  FestivalGrid,
  ModalContent,
  FestivalCard,
  FestivalImage,
  FestivalInfo,
  FestivalTitle,
  FestivalDateTime,
  FestivalLocation,
  PaginationWrapper,
  PaginationButton,
  CardActionIcon,
  EmptyMessage,
  SortButton,
  SortDropdown,
  SortOption,
  TopInfo
} from "./styles/AllFestivalsModal.styled";

import "./styles/global/ModalTransition.css";
import { useTranslation } from "react-i18next";

export function AllFestivalsModal({ isOpen, onClose, festivals, onFestivalClick }) {
  const nodeRef = useRef(null);
  const { t } = useTranslation();

  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const itemsPerPage = 18;

  // Reset search and pagination when modal closes
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm("");
      setCurrentPage(1);
    }
  }, [isOpen]);

  // Filter festivals by search term
  const filteredFestivals = useMemo(() => {
    return festivals.filter((f) =>
      f.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [festivals, searchTerm]);

  // Sort festivals by date
  const sortedFestivals = useMemo(() => {
    return [...filteredFestivals].sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });
  }, [filteredFestivals, sortOrder]);

  // Paginate festivals
  const paginatedFestivals = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return sortedFestivals.slice(start, end);
  }, [sortedFestivals, currentPage]);

  const totalPages = Math.ceil(sortedFestivals.length / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, sortedFestivals.length);

  const hasFestivals = paginatedFestivals.length > 0;

  // Function to generate pagination numbers with "..." if too many pages
  const getPaginationNumbers = () => {
    const pages = [];
    if (totalPages <= 10) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 4) pages.push("...");
      for (let i = Math.max(2, currentPage - 2); i <= Math.min(totalPages - 1, currentPage + 2); i++) {
        pages.push(i);
      }
      if (currentPage < totalPages - 3) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

 return (
  <CSSTransition in={isOpen} timeout={400} classNames="modal" nodeRef={nodeRef} unmountOnExit>
    <StyledModal>
      <InsideModal ref={nodeRef}>
        {/* Top bar: counter + buttons */}
        <TopInfo>

          {/* Buttons aligned to right */}
            <SortButton onClick={() => setSortDropdownOpen(!sortDropdownOpen)}>
              <MdSort size={35} />
            </SortButton>

          {(t("festival"))} ({startItem}-{endItem} / {sortedFestivals.length})

            <CloseButton onClick={onClose}>
              <IoCloseCircle size={35} />
            </CloseButton>

          {/* Sort Dropdown */}
          {sortDropdownOpen && (
            <SortDropdown>
              <SortOption
                active={sortOrder === "asc"}
                onClick={() => {
                  setSortOrder("asc");
                  setSortDropdownOpen(false);
                }}
              >
                {t("allFestivals.sortAsc") || "Αύξουσα"} <MdArrowUpward style={{ marginLeft: "8px" }} />
              </SortOption>
              <SortOption
                active={sortOrder === "desc"}
                onClick={() => {
                  setSortOrder("desc");
                  setSortDropdownOpen(false);
                }}
              >
                {t("allFestivals.sortDesc") || "Φθίνουσα"} <MdArrowDownward style={{ marginLeft: "8px" }} />
              </SortOption>
            </SortDropdown>
          )}
        </TopInfo>

        {/* Modal Content */}
        <ModalContent>
          {hasFestivals ? (
            <>
              <FestivalGrid>
                {paginatedFestivals.map((festival) => (
                  <FestivalCard key={festival.id} onClick={() => onFestivalClick(festival)}>
                    <FestivalImage src={festival.image} alt={festival.title} />
                    <FestivalInfo>
                      <FestivalTitle>{festival.title}</FestivalTitle>
                      <FestivalDateTime>
                        <MdEvent size={16} /> {new Date(festival.date).toLocaleDateString()}
                      </FestivalDateTime>
                      <FestivalDateTime>
                        <MdAccessTime size={16} /> {new Date(festival.date).toLocaleTimeString()}
                      </FestivalDateTime>
                      {festival.location && (
                        <FestivalLocation>
                          <MdLocationOn size={16} /> {festival.location}
                        </FestivalLocation>
                      )}
                    </FestivalInfo>
                      {/* icon for click the card */}
                      {/* <CardActionIcon>
                        <GiClick size={18} />
                      </CardActionIcon> */}
                  </FestivalCard>
                ))}
              </FestivalGrid>

              {/* Pagination */}
              <PaginationWrapper>
                <PaginationButton
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  {t("allFestivals.previous")}
                </PaginationButton>

                {getPaginationNumbers().map((p, idx) =>
                  p === "..." ? (
                    <span key={idx} style={{ margin: "0 5px" }}>…</span>
                  ) : (
                    <PaginationButton
                      key={idx}
                      active={p === currentPage}
                      onClick={() => setCurrentPage(p)}
                    >
                      {p}
                    </PaginationButton>
                  )
                )}

                <PaginationButton
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  {t("allFestivals.next")}
                </PaginationButton>
              </PaginationWrapper>
            </>
          ) : (
            <EmptyMessage>{t("allFestivals.noResults") || "No festivals found."}</EmptyMessage>
          )}
        </ModalContent>

        {/* Search Input */}
        <SearchFilterModal
          searchTerm={searchTerm}
          setSearchTerm={(value) => {
            setSearchTerm(value);
            setCurrentPage(1);
          }}
          onSearchSubmit={() => console.log("Search submitted")}
          festivals={filteredFestivals}
          onFestivalClick={onFestivalClick}
        />
      </InsideModal>
    </StyledModal>
  </CSSTransition>
);
}
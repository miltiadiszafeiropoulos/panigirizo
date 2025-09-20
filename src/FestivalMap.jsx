import ReactDOMServer from "react-dom/server";
import { useEffect, useState, useRef } from "react";
import { FestivalHttpService } from "./httpServices/FestivalHttpService";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import { useTranslation } from "react-i18next";

// icons
import { IoMenu } from "react-icons/io5"; // for menu
import { BiSolidParty } from "react-icons/bi"; // for festivals

// Styled components for marker and cluster display
import {
  ClusterIcon,
  MarkerWrapper,
  MarkerImage,
  Triangle,
  CountBadge,
  MenuDiv,
  FestivalsButton,
} from "./components/styles/FestivalMap.styled";

// Modal component for festival details
import { ModalFestival } from "./components/ModalFestival";

// modal with all festivals
import { AllFestivalsModal } from "./components/AllFestivalsModal";

// Map control components
import { MapControls } from "./components/festivalMapFunctions/MapControls";
import { RecenterMap } from "./components/festivalMapFunctions/RecenterMap";

// Filter components
import { SearchFilter } from "./components/festivalFilter/SearchFilter";
import { FilterDropdown } from "./components/festivalFilter/FilterDropdown";
import { groupFestivalsByPosition } from "./components/festivalFilter/GroupByPosition";

// Menu
import { Menu } from "./components/Menu";

// Toast component for alerts
import { Toast } from "./utils/Toast";

//design
import { theme } from "./Theme"; // adjust the path if needed

/**
 * Generates a custom Leaflet icon for a festival group
 * Displays the festival image and a count badge if multiple festivals are at the same location
 */
const FestivalIcon = (group) => {
  const mainFestival = group[0];
  const count = group.length;

  return L.divIcon({
    html: ReactDOMServer.renderToString(
      <MarkerWrapper>
        <MarkerImage
          src={mainFestival.image}
          alt={mainFestival.title}
          loading="lazy"
        />
        {count > 1 && (
          <CountBadge style={{ background: theme.global.primary }}>
            {count}
          </CountBadge>
        )}
        <Triangle />
      </MarkerWrapper>
    ),
    iconSize: [45, 55],
    iconAnchor: [22, 55],
    popupAnchor: [0, -55],
    className: "",
  });
};

export function FestivalMap() {
  // translation
  const { t } = useTranslation();

  // State for modal from left (menu)
  const [isOpen, setIsOpen] = useState(false); // modal for menu info

  // State for toast notifications
  const [toast, setToast] = useState({ message: "", type: "" });

  // All festivals fetched from the server
  const [festivals, setFestivals] = useState([]);

  // Festivals after applying filters (date/category)
  const [filteredFestivals, setFilteredFestivals] = useState([]);

  // Default filter: today’s date
  const today = new Date().toISOString().split("T")[0];
  const [activeFilters, setActiveFilters] = useState({
    date: { start: today, end: "" },
    category: [],
  });

  // User geolocation
  const [userPosition, setUserPosition] = useState(null);

  // Currently selected festival group for modal
  const [selectedFestival, setSelectedFestival] = useState(null);

  // Modal open state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [festivalsModalOpen, setFestivalsModalOpen] = useState(false);

  // Reference to the Leaflet map instance
  const mapRef = useRef(null);

  /**
   * Fetch all festivals on component mount
   * If URL contains `?festivalId=`, open that festival modal automatically
   */
  useEffect(() => {
    FestivalHttpService.getFestivals()
      .then((data) => {
        setFestivals(data);
        setFilteredFestivals(data);

        // Check if URL has a festivalId param
        const params = new URLSearchParams(window.location.search);
        const festivalId = params.get("festivalId");

        if (festivalId) {
          const festival = data.find((f) => f.id.toString() === festivalId);
          if (festival) openFestivalModal([festival], { centerMap: true }); // center map if opened via URL
        }
      })
      .catch(console.error);
  }, []);

  /**
   * Apply filters whenever `festivals` or `activeFilters` change
   * Filters by date range and category
   */
  useEffect(() => {
    let filtered = [...festivals];

    if (activeFilters.date) {
      const { start, end } = activeFilters.date;
      if (start)
        filtered = filtered.filter((f) => new Date(f.date) >= new Date(start));
      if (end)
        filtered = filtered.filter((f) => new Date(f.date) <= new Date(end));
    }

    if (activeFilters.category?.length) {
      filtered = filtered.filter((f) =>
        activeFilters.category.includes(f.category)
      );
    }

    setFilteredFestivals(filtered);
  }, [activeFilters, festivals]);

  // Group festivals by position for clustering
  const groupedFestivals = groupFestivalsByPosition(filteredFestivals);

  /**
   * Request user geolocation and store in state
   * Shows a warning toast if location unavailable
   */
  const requestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserPosition([pos.coords.latitude, pos.coords.longitude]), //successCallback
        () => setToast({ message: t("locationUnavailable"), type: "warning" }) //errorcallback
      );
    }
  };
  useEffect(() => {
    requestLocation();
  }, []);

  /**
   * Open festival modal
   * Updates URL with `festivalId` param
   * Optionally centers map if `centerMap` is true
   */
  const openFestivalModal = (festivalGroup, options = { centerMap: false }) => {
    setSelectedFestival(festivalGroup);
    setIsModalOpen(true);

    // Update URL without page reload
    const url = new URL(window.location.href);
    url.searchParams.set("festivalId", festivalGroup[0].id);
    window.history.replaceState(null, "", url.toString());

    // Center map only if requested
    if (options.centerMap && festivalGroup[0].position && mapRef.current) {
      mapRef.current.setView(festivalGroup[0].position, 12);
    }
  };

  /**
   * Close festival modal
   * Cleans URL by removing `festivalId`
   */
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFestival(null);

    const url = new URL(window.location.href);
    url.searchParams.delete("festivalId");
    window.history.replaceState(null, "", url.toString());
  };

  return (
    <div className="relative">
      <MapContainer
        ref={mapRef}
        center={[38.0, 23.7]}
        zoom={7}
        minZoom={5}
        zoomControl={false}
        style={{ height: "100vh", width: "100%" }}
        attributionControl={false}
      >
        {/* Base map tiles */}
        <TileLayer
          url="https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=qVNbL5ecaRPS1MJPvBIw&language=el"
          tileSize={512}
          zoomOffset={-1}
          attributionControl={true}
          crossOrigin={true}
        />

        {/* Clustered festival markers */}
        <MarkerClusterGroup
          chunkedLoading
          spiderfyOnMaxZoom={false}
          maxClusterRadius={50}
          disableClusteringAtZoom={15}
          showCoverageOnHover={true}
          iconCreateFunction={(cluster) => {
            const count = cluster.getChildCount();
            const html = ReactDOMServer.renderToString(
              <ClusterIcon>{count}</ClusterIcon>
            );
            return L.divIcon({
              html,
              className: "",
              iconSize: L.point(40, 40, true),
            });
          }}
        >
          {groupedFestivals.map((group, idx) => (
            <Marker
              key={idx}
              position={group[0].position}
              icon={FestivalIcon(group)}
              eventHandlers={{
                // Clicking marker opens modal but does NOT center map
                click: () => openFestivalModal(group),
              }}
            />
          ))}
        </MarkerClusterGroup>

        {/* User marker */}
        {userPosition && (
          <Marker position={userPosition}>
            <Tooltip
              direction="top"
              offset={[-15, -10]}
              opacity={1}
              permanent={false}
            >
              {t("yourLocation")}
            </Tooltip>
          </Marker>
        )}

        {/* Recenter map button */}
        <RecenterMap userPosition={userPosition} />

        {/* Map control buttons */}
        <MapControls requestLocation={requestLocation} />

        {/* Filters */}
        <SearchFilter
          context="map"
          festivals={filteredFestivals}
          onSearchTypeChange={() => {}}
          onFestivalSelect={(f) => openFestivalModal([f])}
        />
        <FilterDropdown
          onDateFilter={(range) =>
            setActiveFilters((prev) => ({ ...prev, date: range }))
          }
          onCategorySelect={(category) =>
            setActiveFilters((prev) => ({ ...prev, category }))
          }
        />

        {/* Menu - left modal for info*/}
        <Menu isOpen={isOpen} close={() => setIsOpen(false)} />

        {/* Attribution */}
        <div
          className="leaflet-control leaflet-control-attribution"
          style={{
            position: "absolute",
            top: 0,
            right: "0%",
            fontSize: "10.5px",
            paddingRight: "10px",
          }}
        >
          &copy; OpenStreetMap | MapTiler
        </div>
      </MapContainer>

      {/* Menu toggle button */}
      <MenuDiv>
        <button onClick={() => setIsOpen(true)}>
          <IoMenu size={20} />
        </button>
      </MenuDiv>

      {/* Festival count display | button for modal to open with all festivals */}
    <FestivalsButton onClick={() => setFestivalsModalOpen(true)}>
      <BiSolidParty size={20} />
      {filteredFestivals.length > 0 && (
        <span className="counter">{filteredFestivals.length}</span>
      )}
    </FestivalsButton>

      {/* Festival modal info*/}
      <ModalFestival
        isOpen={isModalOpen}
        onClose={closeModal}
        festival={selectedFestival} //the group is selectedFestival
      />

      {/* ALL FESTIVALS modal */}
      <AllFestivalsModal
        isOpen={festivalsModalOpen}
        onClose={() => setFestivalsModalOpen(false)}
        festivals={filteredFestivals}
        onFestivalClick={(f) => {
          openFestivalModal([f]); // ✅ keep AllFestivalsModal open
        }}
      />

      {/* Toast notifications */}
      {toast.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ message: "" })}
        />
      )}
    </div>
  );
}

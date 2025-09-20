import { Wrapper, CheckboxLabel } from "../styles/festivalFilter/CategoryFilter.styled";

export function CategoryFilter({ selected = [], onCategoryChange }) {
  const categories = [
    "Γλέντια & Εκδηλώσεις συλλόγων",
    "Στέκια με ζωντανή μουσική",
    "Πανηγύρια",
    "Ήθη & Έθιμα",
  ];

  const toggleCategory = (category) => {
    const newSelected = selected.includes(category)
      ? selected.filter((c) => c !== category)
      : [...selected, category];
    onCategoryChange?.(newSelected);
  };

  return (
    <Wrapper>
      {categories.map((category) => (
        <CheckboxLabel key={category}>
          <input
            type="checkbox"
            checked={selected.includes(category)}
            onChange={() => toggleCategory(category)}
          />
          {category}
        </CheckboxLabel>
      ))}
    </Wrapper>
  );
}

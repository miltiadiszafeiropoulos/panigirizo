import {
  Wrapper,
  InputWrapper,
  Label,
  CalendarIcon,
  DateText,
  HiddenInput,
} from "../styles/festivalFilter/DateFilter.styled";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect, useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import el from "date-fns/locale/el"; // change language date
import enUS from "date-fns/locale/en-US"; // change language date
import { useTranslation } from "react-i18next";

export function DateFilter({ start, end, onDateChange }) {
  const { t, i18n } = useTranslation();
  const [isMobile, setIsMobile] = useState(false);
  const today = new Date();

  // Choose locale dynamically
  const locale = i18n.language === "gr" ? el : enUS;

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
  }, []);

  const parseDate = (iso) => (iso ? new Date(iso) : null);
  const formatDate = (date) => (date ? date.toISOString().split("T")[0] : "");
  const getNextDay = (date) => {
    const next = new Date(date);
    next.setDate(next.getDate() + 1);
    return next;
  };

  const handleChange = (type, date) => {
    const newRange = {
      start: type === "start" ? (isMobile ? date : formatDate(date)) : start,
      end: type === "end" ? (isMobile ? date : formatDate(date)) : end,
    };

    if (
      newRange.end &&
      new Date(newRange.end) < getNextDay(parseDate(newRange.start))
    ) {
      newRange.end = "";
    }

    onDateChange?.(newRange);
  };

  const renderDateInput = (type, value, minDate) => {
    if (isMobile) {
      return (
        <InputWrapper>
          <CalendarIcon>
            <FaCalendarAlt />
          </CalendarIcon>
          <DateText $hasValue={!!value}>
            {value ? value : t("date.selectDate")}
          </DateText>
          <HiddenInput
            type="date"
            value={value || ""}
            min={formatDate(minDate)}
            onChange={(e) => handleChange(type, e.target.value)}
          />
        </InputWrapper>
      );
    } else {
      return (
        <DatePicker
          selected={parseDate(value)}
          onChange={(date) => handleChange(type, date)}
          minDate={minDate}
          placeholderText={t("date.selectDate")}
          dateFormat="dd/MM/yyyy"
          locale={locale} // dynamically switch locale language
          className="custom-date-input"
          isClearable={type === "end"}
          wrapperClassName="custom-date-wrapper"
          showIcon
          toggleCalendarOnIconClick
        />
      );
    }
  };

  return (
    <Wrapper>
      <Label>{t("date.from")}</Label>
      <InputWrapper style={{ width: "100%" }}>
        {renderDateInput("start", start, today)}
      </InputWrapper>

      <Label>{t("date.to")}</Label>
      <InputWrapper style={{ width: "100%" }}>
        {renderDateInput(
          "end",
          end,
          start ? getNextDay(parseDate(start)) : today
        )}
      </InputWrapper>
    </Wrapper>
  );
}

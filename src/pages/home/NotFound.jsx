import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa"; // Home icon
import {
  NotFoundContainer,
  NotFoundTitle,
  NotFoundText,
  HomeButton
} from "../../components/styles/pages/NotFound.styled";
import { useTranslation } from "react-i18next";

export function NotFound() {
  const { t } = useTranslation();

  return (
    <NotFoundContainer>
      <NotFoundTitle>404</NotFoundTitle>
      <NotFoundText>{t("404.pageNotFound")}</NotFoundText>
      <HomeButton as={Link} to="/">
        <FaHome style={{ marginRight: "8px" }} />
        {t("404.goHome")}
      </HomeButton>
    </NotFoundContainer>
  );
}

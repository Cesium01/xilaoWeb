import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";

export default function About() {
  const {t} = useTranslation();
  return (
    <>
      <h1>{t("about.title")}</h1>
      <p><ReactMarkdown rehypePlugins={[rehypeSanitize]}>{t("about.info")}</ReactMarkdown></p>
    </>
  )
}
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";

export default function Contact() {
  const {t} = useTranslation();
  return (
    <>
      <h1>{t("contact.title")}</h1>
      <p><ReactMarkdown rehypePlugins={[rehypeSanitize]}>{t("contact.reach_out")}</ReactMarkdown></p>
    </>
  )
}
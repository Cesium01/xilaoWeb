import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';

const Home = () => {
  const {t} = useTranslation();

  return (
    <>
      <h1>{t("home.title")}</h1>
      <p><ReactMarkdown rehypePlugins={[rehypeSanitize]}>{t("home.welcome")}</ReactMarkdown></p>
    </>
  )
}

export default Home

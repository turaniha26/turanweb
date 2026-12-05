// Home page (/ and /en). The hero and home sections are added in week 2.
import { useTranslation } from 'react-i18next';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';

// TODO(content): hero video (WebM + MP4 + poster, < 2 MB) prepared by the team; sections in week 2.
export default function Home() {
  const { t } = useTranslation();
  useDocumentMeta();
  return <h1>{t('pages.home.title')}</h1>;
}

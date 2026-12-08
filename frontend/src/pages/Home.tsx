// Home page (/ and /en). Layout plan for week 2: every Slot box marks where real content will go.
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { Slot } from '../components/Slot';
import styles from './Home.module.css';

// TODO(content): replace every <Slot> with real content from the team. Texts stay Turkish placeholders until then.
export default function Home() {
  useDocumentMeta();
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroMedia}>
          <Slot kind="video" label="HERO VİDEO" note="Ekip hazırlayacak: WebM + MP4 + kapak görseli, en fazla 2 MB, sessiz, döngü" ratio="16 / 9" />
        </div>
        <div className={styles.heroText}>
          <h1 id="hero-title" className={styles.heroTitle}>Turan İHA Takımı</h1>
          <Slot kind="text" label="METİN 1: Kısa tanıtım cümlesi" note="Örn. takımın ne yaptığını anlatan 1–2 cümle" />
          <Slot kind="text" label="BUTON: Projeleri gör / Bize ulaş" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="facts">
        <h2 id="facts" className={styles.kicker}>01 · Rakamlarla</h2>
        <div className={styles.grid3}>
          <Slot kind="text" label="SAYI 1" note="Örn. kuruluş yılı (doğrulanabilir)" />
          <Slot kind="text" label="SAYI 2" note="Örn. yarışma sayısı" />
          <Slot kind="text" label="SAYI 3" note="Örn. ekip üye sayısı" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="about">
        <h2 id="about" className={styles.kicker}>02 · Hakkımızda</h2>
        <div className={styles.split}>
          <Slot kind="text" label="METİN 2: Kulüp hakkında paragraf" note="Okul, amaç, neler yapıldığı (Instagram'dan)" />
          <Slot kind="image" label="GÖRSEL 1: Ekip fotoğrafı" ratio="4 / 3" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="projects">
        <h2 id="projects" className={styles.kicker}>03 · Projeler</h2>
        <div className={styles.grid3}>
          <Slot kind="image" label="PROJE 1: görsel + ad + durum" ratio="4 / 3" />
          <Slot kind="image" label="PROJE 2: görsel + ad + durum" ratio="4 / 3" />
          <Slot kind="image" label="PROJE 3: görsel + ad + durum" ratio="4 / 3" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="history">
        <h2 id="history" className={styles.kicker}>04 · Yolculuğumuz</h2>
        <Slot kind="text" label="ZAMAN ÇİZELGESİ: son 3 olay (tarih + başlık)" note="content/history/index.json dosyasından gelir" />
      </section>

      <section className={styles.section} aria-labelledby="sponsors">
        <h2 id="sponsors" className={styles.kicker}>05 · Sponsorlar</h2>
        <div className={styles.grid4}>
          <Slot kind="image" label="SPONSOR LOGO 1" />
          <Slot kind="image" label="SPONSOR LOGO 2" />
          <Slot kind="image" label="SPONSOR LOGO 3" />
          <Slot kind="image" label="SPONSOR LOGO 4" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="contact">
        <h2 id="contact" className={styles.kicker}>06 · İletişim</h2>
        <Slot kind="text" label="METİN 3: Bize katıl / sponsor ol çağrısı + Instagram bağlantısı" />
      </section>
    </>
  );
}

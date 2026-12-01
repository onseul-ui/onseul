import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { asset } from "@/lib/site";
import CopyEmail from "../CopyEmail";
import styles from "./Contact.module.css";

/** CONTACT — 연락처 + 이력서 + 푸터 통합. 모든 페이지 하단에 표시됩니다. */
export default function Contact() {
  const resume = asset(contact.resume.href);
  return (
    <footer id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="container">
        <div className={`section-head ${styles.head}`}>
          <h2 id="contact-title" className="section-title">Contact</h2>
          <p className="section-aside">연락처 · 이력서</p>
        </div>

        <div className={`${styles.body} reveal`}>
          <div>
            <p className={styles.closing}>{contact.closingTitle}</p>
            <p className={styles.text}>{contact.closingText}</p>
          </div>

          <dl className={styles.list}>
            <div className={styles.row}>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className={styles.email}>
                  {contact.email}
                </a>
                <CopyEmail email={contact.email} />
              </dd>
            </div>
            <div className={styles.row}>
              <dt>Resume</dt>
              <dd className={styles.actions}>
                <a href={resume} target="_blank" rel="noopener" className="btn btn--sm">
                  이력서 보기
                </a>
                <a href={resume} download={contact.resume.fileName} className="btn btn--sm btn--ghost">
                  PDF 다운로드
                </a>
                {contact.resume.isSample && <span className={styles.note}>현재 샘플 파일</span>}
              </dd>
            </div>
            {contact.links.length > 0 && (
              <div className={styles.row}>
                <dt>Links</dt>
                <dd className={styles.actions}>
                  {contact.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">
                      {l.label}
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {profile.nameEn ?? profile.name}
          </p>
          <a href="#top" className={styles.top}>
            맨 위로 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

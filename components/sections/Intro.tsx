import Link from "next/link";
import { profile } from "@/content/profile";
import { contact } from "@/content/contact";
import { asset } from "@/lib/site";
import { Avatar } from "../Media";
import styles from "./Intro.module.css";

/** INTRO — 큰 헤드라인(레퍼런스 4) + 사진·인사·소개(레퍼런스 5) + 이력서/연락 */
export default function Intro() {
  return (
    <section className={styles.intro} aria-labelledby="intro-title">
      <div className="container">
        <h1 id="intro-title" className={`${styles.headline} reveal`}>
          {profile.headline}
        </h1>
        <div className={`${styles.profile} reveal`}>
          <Avatar image={profile.photo} />
          <div className={styles.text}>
            <p className={styles.greeting}>{profile.greeting}</p>
            <p className={styles.desc}>{profile.intro}</p>
            <div className={styles.ctas}>
              <a href={asset(contact.resume.href)} target="_blank" rel="noopener" className="btn">
                이력서 보기
              </a>
              <Link href="/#contact" className="btn btn--ghost">
                연락하기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

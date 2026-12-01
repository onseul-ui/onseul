"use client";

import { useRef } from "react";
import styles from "./Detail.module.css";

/** 클릭하면 dialog로 크게 보여줍니다. ESC·배경 클릭·닫기 버튼으로 닫힘 */
export default function Zoomable({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className={styles.zoomBtn}
        onClick={() => ref.current?.showModal()}
        aria-label={`${label} 크게 보기`}
      >
        {children}
      </button>
      <dialog
        ref={ref}
        className={styles.dialog}
        aria-label={label}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className={styles.dialogInner}>{children}</div>
        <button type="button" className={styles.dialogClose} onClick={() => ref.current?.close()}>
          닫기 ✕
        </button>
      </dialog>
    </>
  );
}

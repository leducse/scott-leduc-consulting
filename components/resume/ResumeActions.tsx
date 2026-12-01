"use client";

import { Download, FileText, Printer } from "lucide-react";
import styles from "@/app/resume/resume.module.css";

export default function ResumeActions() {
  return (
    <div className={styles.actions}>
      <a className={styles.download} href="/Scott_LeDuc_Resume.pdf" download="Scott_LeDuc_Resume.pdf" type="application/pdf">
        <Download size={17} aria-hidden="true" /> Download PDF
      </a>
      <div className={styles.secondaryActions}>
        <button type="button" onClick={() => window.print()}><Printer size={15} aria-hidden="true" /> Print</button>
        <a href="/Scott_LeDuc_Resume.md" download="Scott_LeDuc_Resume.md"><FileText size={15} aria-hidden="true" /> Text version</a>
      </div>
    </div>
  );
}

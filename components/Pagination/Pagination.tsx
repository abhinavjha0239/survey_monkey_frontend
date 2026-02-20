import React from "react";
import { CaretIcon, ChevronLeftIcon, ChevronRightIcon } from "../icons/SurveyMonkeyIcons";
import styles from "./Pagination.module.css";

export default function Pagination() {
    return (
        <div className={styles.pagination}>
            <span className={styles.paginationAddon}>
                <span className={styles.paginationInfo}>Showing 1 - 2 of 2</span>
            </span>
            <span className={styles.paginationAddon}>
                <div className={styles.pageSelect}>
                    <span>Page 1</span>
                    <CaretIcon size={16} />
                </div>
            </span>
            <span className={styles.paginationAddon}>
                <div className={styles.pageBtnGroup}>
                    <button className={styles.pageBtn} disabled aria-label="Previous Page">
                        <ChevronLeftIcon />
                    </button>
                    <button className={styles.pageBtn} disabled aria-label="Next Page">
                        <ChevronRightIcon />
                    </button>
                </div>
            </span>
        </div>
    );
}

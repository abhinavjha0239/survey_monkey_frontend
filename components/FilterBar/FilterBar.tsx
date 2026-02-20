import React from "react";
import { SearchIcon, CaretIcon } from "../icons/SurveyMonkeyIcons";
import styles from "./FilterBar.module.css";

export default function FilterBar() {
    return (
        <div className={styles.projectsListHeader}>
            <div className={styles.headerLeft}>
                <a href="/create/start" className={styles.btnPrimary}>Create survey</a>
            </div>
            <div className={styles.headerRight}>
                {/* Search */}
                <div className={styles.searchWrapper}>
                    <span className={styles.searchIcon}>
                        <SearchIcon />
                    </span>
                    <input
                        type="text"
                        className={styles.searchInput}
                        id="searchProjects"
                        placeholder="Search surveys…"
                    />
                </div>

                {/* Filters */}
                <div className={styles.filters}>
                    <button className={styles.filterBtn}>
                        <span className={styles.filterLabel}>Status: All</span>
                        <CaretIcon />
                    </button>
                    <button className={styles.filterBtn}>
                        <span className={styles.filterLabel}>Owner: All</span>
                        <CaretIcon />
                    </button>
                    <button className={styles.filterBtn}>
                        <span className={styles.filterLabel}>Sort by: Last updated</span>
                        <CaretIcon />
                    </button>
                </div>
            </div>
        </div>
    );
}

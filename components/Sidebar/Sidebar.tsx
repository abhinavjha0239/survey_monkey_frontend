import React from "react";
import { HomeIcon, PlusIcon, AdCardIllustration } from "../icons/SurveyMonkeyIcons";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.sidebarSection}>
                {/* All surveys */}
                <div>
                    <div className={`${styles.sidebarItem} ${styles.sidebarItemActive}`}>
                        <span className={styles.sidebarItemIcon}>
                            <HomeIcon />
                        </span>
                        <span className={styles.sidebarItemLabel}>All surveys</span>
                    </div>
                </div>

                {/* Folders */}
                <div className={styles.foldersPanel}>
                    <div className={styles.foldersHeader}>
                        <span className={styles.foldersTitle}>Folders</span>
                        <button className={styles.foldersAddBtn} aria-label="Create new folder">
                            <PlusIcon />
                        </button>
                    </div>
                    <p className={styles.foldersEmpty}>
                        Create a folder to organize your surveys
                    </p>
                </div>
            </div>

            {/* Sidebar section 2: Ad card */}
            <div className={styles.sidebarSection}>
                <div className={styles.adCard}>
                    <div className={styles.adCardInner}>
                        <div className={styles.adCardIcon}>
                            <AdCardIllustration />
                        </div>
                        <div>
                            <div className={styles.adCardTitle}>Get more with a paid plan</div>
                            <ul className={styles.adCardList}>
                                <li>Get more responses</li>
                                <li>Use advanced question types</li>
                                <li>Collaborate with others</li>
                            </ul>
                            <a href="#" className={styles.btnSeePlans}>See plans</a>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}

import React from "react";
import { BrandLogo, BellIcon, HelpIcon } from "../icons/SurveyMonkeyIcons";
import styles from "./Header.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                {/* Left: Logo + Nav */}
                <span className={styles.navSection}>
                    <a href="#" className={styles.logoLink} aria-label="Home">
                        <BrandLogo size={24} />
                    </a>
                    <nav>
                        <ul className={styles.navLinks}>
                            <li>
                                <a href="#" className={`${styles.navLink} ${styles.navLinkActive}`}>
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#" className={styles.navLink}>
                                    Plans &amp; Pricing
                                </a>
                            </li>
                            <li>
                                <a href="#" className={styles.navLink}>
                                    Multi-survey Analysis
                                </a>
                            </li>
                        </ul>
                    </nav>
                </span>

                {/* Right: Actions + User */}
                <span className={`${styles.navSection} ${styles.navRight}`}>
                    <div className={styles.navActions}>
                        <a href="#" className={`${styles.btn} ${styles.btnUpgrade}`}>
                            Upgrade
                        </a>
                        <a href="/create/start" className={`${styles.btn} ${styles.btnSecondary}`}>
                            Create survey
                        </a>
                    </div>
                    <span className={styles.navDivider}></span>
                    <div className={styles.iconGroup}>
                        <div className={styles.iconBtnGroup}>
                            {/* Notifications */}
                            <button className={styles.btnTertiary} aria-label="View notifications">
                                <BellIcon />
                            </button>
                            {/* Help */}
                            <button className={styles.btnTertiary} aria-label="Help">
                                <HelpIcon />
                            </button>
                        </div>
                        {/* User avatar */}
                        <button className={styles.avatarBtn} aria-label="Open account menu">
                            <span className={styles.avatarBody}>AB</span>
                        </button>
                    </div>
                </span>
            </div>
        </header>
    );
}

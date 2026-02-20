import React from "react";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import FilterBar from "../../components/FilterBar/FilterBar";
import ProjectList from "../../components/ProjectList/ProjectList";
import Pagination from "../../components/Pagination/Pagination";
import styles from "./page.module.css";

export default function HomePage() {
    return (
        <>
            {/* ═══════════════ GLOBAL HEADER ═══════════════════════════ */}
            <Header />

            {/* ═══════════════ MAIN LAYOUT ════════════════════════════ */}
            <main>
                <div className={styles.mainWrapper}>
                    {/* ── Sidebar ───────────────────────────────────────── */}
                    <Sidebar />

                    {/* ── Content Area ──────────────────────────────────── */}
                    <div className={styles.contentArea}>
                        {/* Projects list header */}
                        <FilterBar />

                        {/* ── Survey Items ────────────────────────────────── */}
                        <ProjectList />

                        {/* ── Pagination ──────────────────────────────────── */}
                        <Pagination />
                    </div>
                </div>
            </main>

            {/* Feedback tab */}
            <a href="#" className={styles.feedbackTab}>Feedback</a>
        </>
    );
}

import React from "react";
import {
    CheckIcon,
    CalendarIcon,
    WarningIcon,
    ChartIcon,
    DotsIcon,
} from "../icons/SurveyMonkeyIcons";
import styles from "./ProjectList.module.css";

interface Survey {
    id: number;
    title: string;
    status: "draft" | "open";
    date: string;
    badgeType: "warning" | "responses";
    badgeText: string;
    actionLabel: string;
}

const surveys: Survey[] = [
    {
        id: 1,
        title: "Untitled",
        status: "draft",
        date: "Updated: 02/19/2026",
        badgeType: "warning",
        badgeText: "Add questions",
        actionLabel: "Edit survey",
    },
    {
        id: 2,
        title: "Meeting Feedback Template",
        status: "open",
        date: "Updated: 02/18/2026",
        badgeType: "responses",
        badgeText: "0 \u00A0/ 25 responses",
        actionLabel: "Send survey",
    },
];

export default function ProjectList() {
    return (
        <div id="projects">
            {surveys.map((survey) => (
                <div key={survey.id} className={styles.surveyListItem}>
                    <div className={styles.surveyRow}>
                        {/* Checkbox */}
                        <div>
                            <span className={styles.checkboxWrapper}>
                                <input
                                    type="checkbox"
                                    className={styles.checkboxNative}
                                    id={`project-checkbox-${survey.id}`}
                                    aria-label="Select survey"
                                />
                                <span className={styles.checkboxFaux}>
                                    <CheckIcon />
                                </span>
                            </span>
                        </div>

                        {/* Status */}
                        <div className={styles.statusCell}>
                            <span
                                className={`${styles.badge} ${survey.status === "draft" ? styles.badgeDraft : styles.badgeOpen
                                    }`}
                            >
                                {survey.status === "draft" ? "Draft" : "Open"}
                            </span>
                        </div>

                        {/* Info */}
                        <div className={styles.surveyInfo}>
                            <a href="#" className={styles.surveyTitleLink}>
                                {survey.title}
                            </a>
                            <div className={styles.surveyMeta}>
                                <CalendarIcon />
                                <span className={styles.surveyDate}>{survey.date}</span>
                            </div>
                        </div>

                        {/* Badge */}
                        <div className={styles.projectBadge}>
                            {survey.badgeType === "warning" ? (
                                <WarningIcon className={styles.projectBadgeIcon} />
                            ) : (
                                <ChartIcon className={styles.projectBadgeIcon} />
                            )}
                            <span className={styles.projectBadgeText}>
                                <b>{survey.badgeText}</b>
                            </span>
                        </div>

                        {/* Action */}
                        <div>
                            <a href="#" className={styles.surveyActionBtn}>
                                {survey.actionLabel}
                            </a>
                        </div>

                        {/* Spacer */}
                        <div></div>

                        {/* Menu */}
                        <div>
                            <button className={styles.menuDotsBtn} aria-label="Open menu">
                                <DotsIcon />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

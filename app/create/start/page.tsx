import React from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
    ScratchIcon,
    CopyIcon,
    BuildAIIcon,
    TemplateIcon,
    PasteIcon,
    AudienceIcon,
    ResearchIcon,
} from "@/components/icons/CreateSurveyIcons";
import styles from "./page.module.css";

export const metadata = {
    title: "Choose a starting point",
};

export default function CreateStartPage() {
    return (
        <>
            <Header />

            <main className={styles.pageContent}>
                <div className={styles.pageTitleWrapper}>
                    <h5 className={styles.pageTitle}>Choose a starting point</h5>
                </div>

                <div className={styles.cardsWrapper}>
                    <div className={styles.cardGrid}>
                        {/* Card 1 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <ScratchIcon />
                            </div>
                            <div className={styles.cardHeader}>Start from scratch</div>
                            <div className={styles.cardBody}>
                                Begin with a blank survey or form. Then add your questions, text, and images.
                            </div>
                        </button>

                        {/* Card 2 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <CopyIcon />
                            </div>
                            <div className={styles.cardHeader}>Copy an existing survey</div>
                            <div className={styles.cardBody}>
                                Start from a survey you&apos;ve already created in your account.
                            </div>
                        </button>

                        {/* Card 3 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <BuildAIIcon />
                                <span className={`${styles.badge} ${styles.badgeInfo}`}>New</span>
                            </div>
                            <div className={styles.cardHeader}>Build with AI</div>
                            <div className={styles.cardBody}>
                                Type a short prompt. AI will create a tailored survey or form just for you.
                            </div>
                        </button>

                        {/* Card 4 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <TemplateIcon />
                            </div>
                            <div className={styles.cardHeader}>Pick a popular template</div>
                            <div className={styles.cardBody}>
                                Ask the right questions and save time with a template built for your situation.
                            </div>
                        </button>

                        {/* Card 5 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <PasteIcon />
                                <span className={`${styles.badge} ${styles.badgeInfo}`}>Beta</span>
                            </div>
                            <div className={styles.cardHeader}>Paste your questions</div>
                            <div className={styles.cardBody}>
                                Use your pre-written content and AI will turn it into a survey for you.
                            </div>
                        </button>

                        {/* Card 6 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <AudienceIcon />
                            </div>
                            <div className={styles.cardHeader}>Build a target audience</div>
                            <div className={styles.cardBody}>
                                Choose audience demographics. Then build a survey when you&apos;re ready.
                            </div>
                        </button>

                        {/* Card 7 */}
                        <button className={styles.card} type="button">
                            <div className={styles.cardToolbar}>
                                <ResearchIcon />
                            </div>
                            <div className={styles.cardHeader}>Use proven research methods</div>
                            <div className={styles.cardBody}>
                                Launch studies with target audiences about product, marketing, and brand.
                            </div>
                        </button>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

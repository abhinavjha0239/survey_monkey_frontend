import React from "react";
import { CaretIcon } from "../icons/SurveyMonkeyIcons";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            {/* Language selector */}
            <div className={styles.footerContainer}>
                <div className={styles.footerLanguage}>
                    <div className={styles.langBtnGroup}>
                        <button className={styles.langBtn} type="button">English</button>
                        <button className={styles.langCaret} type="button" aria-label="Language dropdown">
                            <CaretIcon size={12} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer links */}
            <div className={styles.footerContainer}>
                <ul className={styles.footerLinks}>
                    <li><a href="#">About SurveyMonkey</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Careers</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Developers</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Privacy Notice</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">California Privacy Notice</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Email Opt-In</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Help</a><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Cookies Notice</a><span className={styles.bullet}>•</span></li>
                    <li><span className={styles.copyright}>Copyright © 1999-2026 SurveyMonkey</span><span className={styles.bullet}>•</span></li>
                    <li><a href="#">Customise</a></li>
                </ul>
            </div>

            {/* Trust seals */}
            <div className={`${styles.footerContainer} ${styles.footerSeals}`}>
                <div className={styles.seal}>
                    <svg version="1.1" width="123" height="47" viewBox="0 0 439 170">
                        <path fillRule="evenodd" clipRule="evenodd" fill="#0E7C98" stroke="#0E7C98" strokeWidth="3"
                            d="M430.5,134.429c0,11.09-8.99,20.08-20.08,20.08H29.474c-11.09,0-20.08-8.99-20.08-20.08V29.572c0-11.09,8.99-20.08,20.08-20.08H410.42c11.09,0,20.08,8.99,20.08,20.08V134.429z" />
                        <path fillRule="evenodd" clipRule="evenodd" fill="#FFFFFF"
                            d="M157,9.492H29.474c-11.09,0-20.08,8.99-20.08,20.08v104.857c0,11.09,8.99,20.08,20.08,20.08H157V9.492z" />
                        <path fill="#0E7C98"
                            d="M79.375,54.579l-6.272,8.636c-3.144,4.33-2.171,12.002,2.123,15.102l11.628,8.395c1.995,1.44,2.152,2.868,1.206,4.391l1.688,1.255l5.886-8.154c3.638-5.038,3.321-11.896-2.074-15.825l-11.724-8.54c-1.405-1.023-1.549-2.451-0.772-4.052L79.375,54.579z" />
                        <path fill="#0E7C98"
                            d="M89.437,16.395l-9.764,13.503c-4.579,6.333-2.914,17.148,3.342,21.739l16.052,11.781c3.254,2.388,3.678,8.47,1.31,11.589l1.361,1.021l11.071-15.578c4.973-6.995,4.684-17.331-3.123-23l-17.17-12.467c-2.403-1.745-3.604-4.711-1.602-7.543L89.437,16.395z" />
                        <path fill="#0E7C98"
                            d="M63.705,101.08h12.939l2.306,7.845h21.145l2.307-7.845h12.938l-1.696-5.77H65.401L63.705,101.08z" />
                        <g>
                            <path fill="#fff"
                                d="M222.977,65.311c-1.617-1.861-4.162-3.57-6.563-4.225c-1.044-0.285-2.206-0.427-3.485-0.427c-1.8,0-3.445,0.328-4.933,0.984c-1.487,0.657-2.767,1.573-3.837,2.75c-1.069,1.176-1.906,2.588-2.505,4.235c-0.601,1.646-0.9,3.46-0.9,5.442c0,2.056,0.287,3.907,0.861,5.553c0.574,1.647,1.389,3.053,2.447,4.218c1.058,1.163,2.316,2.062,3.778,2.693c1.461,0.631,3.092,0.947,4.893,0.947c3.317,0,9.063-1.815,10.7-5.049l-3.897-3.455c-1.108,1.764-4.568,3.339-6.646,3.339c-1.018,0-1.932-0.209-2.74-0.631c-0.809-0.421-1.494-1.003-2.055-1.746s-0.985-1.616-1.272-2.619c-0.287-1.002-0.431-2.086-0.431-3.25c0-1.213,0.144-2.322,0.431-3.325c0.288-1.003,0.705-1.87,1.252-2.601c0.548-0.73,1.227-1.3,2.036-1.708c0.809-0.409,1.722-0.613,2.74-0.613c2.058,0,4.966,1.364,6.326,3.153L222.977,65.311z" />
                        </g>
                        <path fill="#0E7C98"
                            d="M74.828,133.271c-0.551-3.73-2.054-4.624-5.061-5.949c2.273-1.33,3.67-3.286,3.67-5.967c0-5.359-4.391-7.543-9.18-7.543H50.878v28.449h13.254C69.793,142.261,75.792,139.786,74.828,133.271z M56.93,119.25h6.952c4.343,0,4.5,6.068,0.273,6.068H56.93V119.25z M64.683,136.885H56.93v-6.49h7.753C70.384,130.395,70.037,136.885,64.683,136.885z" />
                        <path fill="#0E7C98"
                            d="M101.393,133.271c-0.552-3.73-2.056-4.624-5.061-5.949c2.272-1.33,3.669-3.286,3.669-5.967c0-5.359-4.39-7.543-9.18-7.543H77.442v28.449h13.254C96.356,142.261,102.355,139.786,101.393,133.271z M83.494,119.25h6.952c4.344,0,4.5,6.068,0.273,6.068h-7.225V119.25z M91.246,136.885h-7.752v-6.49h7.752C96.947,130.395,96.601,136.885,91.246,136.885z" />
                        <path fill="#0E7C98"
                            d="M127.956,133.271c-0.552-3.73-2.055-4.624-5.061-5.949c2.273-1.33,3.669-3.286,3.669-5.967c0-5.359-4.39-7.543-9.179-7.543h-13.38v28.449h13.255C122.92,142.261,128.92,139.786,127.956,133.271z M110.058,119.25h6.951c4.344,0,4.5,6.068,0.273,6.068h-7.225V119.25z M117.81,136.885h-7.752v-6.49h7.752C123.512,130.395,123.164,136.885,117.81,136.885z" />
                        <text x="225" y="115" fill="#fff" fontSize="28" fontWeight="bold" fontFamily="Arial">ACCREDITED</text>
                        <text x="230" y="85" fill="#fff" fontSize="34" fontWeight="bold" fontFamily="Arial">BUSINESS</text>
                    </svg>
                </div>
                <div className={styles.seal}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://cdn.ywxi.net/meter/surveymonkey.com/202.svg"
                        alt="TrustedSite"
                        width={120}
                        height={50}
                        className={styles.sealImg}
                    />
                </div>
            </div>
        </footer>
    );
}

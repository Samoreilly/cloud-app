import React from 'react';
import {Link} from "react-router-dom";
import myImage from "./assets/JobTrackr.png";

export default function Terms() {
    return (
        <>
        <nav className="bg-white shadow-sm relative">
            <div className="max-w-7xl mx-auto py-2 flex justify-center items-center">

                <span className="text-3xl md:text-4xl font-bold text-blue-600">PathToHire</span>

            </div>
        </nav>
        <main style={styles.container}>

            <h1 style={styles.title}>Terms of Service</h1>

            <Link className="absolute top-0 left-0 m-3 font-bold mt-4" to="/">Back to landing</Link>
            <Link className="absolute top-0 left-50 m-3 font-bold mt-4 underline" to="/privacy-policy">Privacy policy</Link>
            <p style={styles.lastUpdated}>Last Updated: 26/5/2025</p>

            <p>
                Welcome to <strong>PathToHire</strong> (“we,” “our,” or “us”). By using our website and services (“Service”), you agree to the following terms and conditions. Please read them carefully.
            </p>

            <section style={styles.section}>
                <h2 style={styles.heading}>1. Acceptance of Terms</h2>
                <p>
                    By accessing or using our Service, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use the Service.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>2. Description of Service</h2>
                <p>
                    <strong>PathToHire</strong> is a platform that helps users organize and track their job applications and interview dates. We store limited personal information such as your email address and application data you submit.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>3. User Responsibilities</h2>
                <ul style={styles.list}>
                    <li>You are responsible for providing accurate information.</li>
                    <li>You agree not to misuse the Service or interfere with its operation.</li>
                    <li>You agree not to submit unlawful, harmful, or fraudulent content.</li>
                </ul>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>4. Accounts</h2>
                <ul style={styles.list}>
                    <li>You need an account to save applications.</li>
                    <li>Keep your password to yourself.</li>
                </ul>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>5. No Guarantee</h2>
                <p>We do not guarantee:</p>
                <ul style={styles.list}>
                    <li>That using the Service will lead to job offers or interviews.</li>
                    <li>The accuracy, completeness, or usefulness of any data or recommendations.</li>
                </ul>
                <p>The Service is provided “as is” without warranties of any kind.</p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>6. Privacy and Data Security</h2>
                <p>
                    Your personal data is handled according to our <a href="/privacy-policy" style={styles.link}>Privacy Policy</a>. We use reasonable measures to protect your data but cannot guarantee absolute security.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>7. Limitation of Liability</h2>
                <p>
                    To the fullest extent permitted by law, <strong>PathToHire</strong> and its affiliates are <strong>not liable</strong> for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the Service.
                </p>
                <p>
                    Our total liability to you for any claims related to the Service will not exceed the amount you have paid us in the last six months.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>8. Termination</h2>
                <p>
                    We may suspend or terminate your access to the Service at any time, without notice, for conduct that violates these Terms or is harmful to others.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>9. Changes to Terms</h2>
                <p>
                    We may update these Terms from time to time. We will notify you of significant changes via email or on the website. Continued use of the Service after changes constitutes acceptance of the new Terms.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>10. Governing Law and Dispute Resolution</h2>
                <p>
                    These Terms are governed by the laws of <strong>Ireland</strong>.
                </p>
                <p>
                    Any disputes arising from these Terms will be resolved through binding arbitration in <strong>Ireland</strong>, unless otherwise required by law.
                </p>
            </section>

            <section style={styles.section}>
                <h2 style={styles.heading}>11. Contact Us</h2>
                <p>If you have questions about these Terms, please contact us at:</p>
                <address style={styles.address}>
                    PathToHire <br />
                    Email: <a href="mailto:samore123ash@gmail.com" style={styles.link}>samore123ash@gmail.com</a> <br />
                    Address: Ashbourne, Meath
                </address>
            </section>
        </main>
        </>
    );
}

const styles: {[key: string]: React.CSSProperties} = {
    container: {
        maxWidth: 720,
        margin: '2rem auto',
        padding: '0 1rem',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        lineHeight: 1.6,
        color: '#333',
    },
    title: {
        fontSize: '2.25rem',
        fontWeight: '700',
        marginBottom: '0.5rem',
        textAlign: 'center',
    },
    lastUpdated: {
        fontSize: '0.9rem',
        color: '#666',
        textAlign: 'center',
        marginBottom: '2rem',
    },
    section: {
        marginBottom: '1.75rem',
    },
    heading: {
        fontSize: '1.25rem',
        fontWeight: '600',
        marginBottom: '0.75rem',
        borderBottom: '2px solid #ddd',
        paddingBottom: '0.25rem',
    },
    list: {
        paddingLeft: '1.25rem',
        marginTop: 0,
    },
    link: {
        color: '#0070f3',
        textDecoration: 'none',
    },
    address: {
        fontStyle: 'normal',
        lineHeight: 1.4,
    },
};

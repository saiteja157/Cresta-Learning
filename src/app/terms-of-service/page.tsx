import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - Cresta Learning",
  description: "Terms and conditions for using Cresta Learning's chess coaching services.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-8">
            Terms of Service
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                1. Introduction
              </h2>
              <p>
                Welcome to Cresta Learning. By accessing our website and enrolling in our programs, you agree to comply with and be bound by these Terms & Conditions. Please read them carefully before using our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                2. Use of Services
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Our services are intended for students, parents seeking structured chess and cognitive education programs.</li>
                <li>You agree to use our website and classes for lawful purposes only.</li>
                <li>Unauthorized use, reproduction, or distribution of our content, materials, or brand assets is strictly prohibited.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                3. Accounts and Enrollments
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To access certain services, you may be required to register with accurate details.</li>
                <li>You are responsible for maintaining the confidentiality of login information.</li>
                <li>Cresta Learning reserves the right to refuse or discontinue services at our discretion, in cases of misconduct or misuse.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                4. Intellectual Property
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All course materials, lesson content, logos, designs, and digital resources remain the property of Cresta Learning.</li>
                <li>Students and parents receive limited, non-transferable rights to use materials solely for personal learning purposes.</li>
                <li>Any commercial use, sharing, or reproduction without prior written permission is prohibited.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                5. Communication
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>By enrolling or subscribing, you consent to receive essential updates regarding your classes and programs.</li>
                <li>We do not send unsolicited promotional messages or spam.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                6. Limitation of Liability
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cresta Learning makes every effort to provide high-quality coaching and materials.</li>
                <li>We are not liable for indirect outcomes such as competition results, examination scores, or personal expectations.</li>
                <li>Use of our services is at your discretion and responsibility.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                7. Third-Party Tools & Links
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Our website may include references to third-party tools or platforms (e.g., payment gateways, conferencing apps).</li>
                <li>Cresta Learning is not responsible for the practices or content of third-party websites.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                8. Policy Updates
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>These Terms & Conditions may be updated periodically to reflect changes in our services.</li>
                <li>The most current version will always be available on our website. Continued use of our services indicates acceptance of these updates.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                9. Governing Law
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>These Terms & Conditions shall be governed by and interpreted in accordance with the applicable laws of India.</li>
                <li>Any disputes will be subject to the jurisdiction of the courts in Pune, Maharashtra.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

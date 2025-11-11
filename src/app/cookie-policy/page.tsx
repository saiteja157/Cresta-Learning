import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy - Cresta Learning",
  description: "Learn about how Cresta Learning uses cookies and similar technologies to improve your browsing experience.",
};

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-8">
            Cookie Policy
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Introduction
              </h2>
              <p>
                Cresta Learning uses cookies and similar technologies to improve your browsing experience, personalize content, and analyze how our website is used. This Cookie Policy explains what cookies are, how we use them, and how you can manage your preferences.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                What Are Cookies?
              </h2>
              <p>
                Cookies are small text files that are stored on your device when you visit a website. They help us recognize your browser, remember your preferences, and provide you with a smoother and more relevant experience online.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                How We Use Cookies
              </h2>
              <p className="mb-4">We use cookies for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>Essential Cookies:</strong> Required for the basic functioning of the website (e.g., navigation, secure login, and access to essential features).
                </li>
                <li>
                  <strong>Performance & Analytics Cookies:</strong> Help us understand how visitors interact with our site, so we can improve usability, speed, and content relevance.
                </li>
                <li>
                  <strong>Preference Cookies:</strong> Store your settings and choices (such as language or region) to deliver a more personalized experience.
                </li>
                <li>
                  <strong>Marketing Cookies (if applicable):</strong> May be used to deliver relevant updates or promotional content, though we strictly avoid intrusive or spam-like advertising.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Third-Party Cookies
              </h2>
              <p>
                Our website may include cookies from trusted third-party services such as analytics providers or payment gateways. These partners help us understand site usage or enable secure transactions. Cresta Learning does not control these cookies directly.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Managing Cookies
              </h2>
              <p>
                Most web browsers allow you to manage or disable cookies through their settings. Please note that restricting certain cookies may affect your ability to use some parts of our website effectively.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Policy Updates
              </h2>
              <p>
                This Cookie Policy may be updated periodically to reflect changes in technology, regulation, or our practices. We encourage you to revisit this page to stay informed.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

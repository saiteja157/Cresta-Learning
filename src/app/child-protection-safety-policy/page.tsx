import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Child Protection & Safety Policy - Cresta Learning",
  description: "Cresta Learning's commitment to providing a safe and secure learning environment for all children.",
};

export default function ChildProtectionSafetyPolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-8">
            Child Protection & Safety Policy
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Our Commitment
              </h2>
              <p>
                At Cresta Learning, the safety and well-being of every child is our highest priority. We are committed to providing a secure, respectful, and supportive learning environment where children can explore, grow, and excel with confidence.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Safe Learning Environment
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All classes are conducted in monitored, structured online settings.</li>
                <li>One-to-one sessions are designed to prioritize focused learning while ensuring respectful boundaries.</li>
                <li>We do not permit or encourage any exchange of personal information outside the learning context.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Code of Conduct for Educators
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All educators must adhere to strict professional standards in every interaction.</li>
                <li>Language and behavior are expected to remain respectful, encouraging, and age-appropriate.</li>
                <li>Any form of misconduct, discrimination, or inappropriate behavior is strictly prohibited.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Data Privacy & Protection
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Personal information shared during enrollment (such as names, emails, or contact numbers) is safeguarded under our Privacy Policy.</li>
                <li>Class recordings, if made for quality and training purposes, are stored securely and never shared without explicit parental consent.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Parental Involvement
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Parents or guardians are welcome to monitor sessions at any time.</li>
                <li>Transparent communication is encouraged between our team and families to ensure a safe and comfortable learning experience.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Ongoing Commitment
              </h2>
              <p>
                This policy is regularly reviewed to strengthen our safeguarding measures. We are dedicated to continuous improvement, ensuring that every child learns in an environment built on trust, respect, and care.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

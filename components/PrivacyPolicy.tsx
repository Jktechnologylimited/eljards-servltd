import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-roboto font-bold text-blue-900 text-center mb-8">
        Privacy Policy
      </h2>
      <div className="space-y-8 bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">1. Introduction</h3>
          <p className="text-base font-inter text-gray-600">
            At Eljards, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you use our website, services, or products related to solar energy solutions and consulting in Nigeria. By using our services, you consent to the practices described in this policy.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">2. Information We Collect</h3>
          <p className="text-base font-inter text-gray-600">
            We may collect personal information such as your name, email address, phone number, and address when you register, request a quote, or contact us via our website or support channels. We also collect non-personal data, such as browsing behavior and device information, to improve our services.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">3. How We Use Your Information</h3>
          <p className="text-base font-inter text-gray-600">
            Your information is used to:
          </p>
            <ul className="list-disc list-inside mt-2">
              <li>Provide and manage solar energy and consulting services.</li>
              <li>Process payments and respond to inquiries.</li>
              <li>Send updates, promotions, or service-related communications (with your consent).</li>
              <li>Analyze website usage to enhance user experience.</li>
            </ul>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">4. Data Sharing and Disclosure</h3>
          <p className="text-base font-inter text-gray-600">
            We do not sell or rent your personal information. We may share your data with trusted third-party service providers (e.g., payment processors or logistics partners) to deliver our services, but only under strict confidentiality agreements. We may also disclose information to comply with legal obligations under Nigerian law.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">5. Data Security</h3>
          <p className="text-base font-inter text-gray-600">
            We implement industry-standard security measures to protect your data from unauthorized access, loss, or misuse. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">6. Your Rights</h3>
          <p className="text-base font-inter text-gray-600">
            You have the right to access, correct, or request deletion of your personal information. You may also opt out of marketing communications. To exercise these rights, contact us at support@eljards.com.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">7. Cookies</h3>
          <p className="text-base font-inter text-gray-600">
            Our website uses cookies to enhance user experience and track site usage. You can manage cookie preferences through your browser settings.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">8. Changes to This Policy</h3>
          <p className="text-base font-inter text-gray-600">
            We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. Updates will be posted on our website, and continued use of our services constitutes acceptance of the revised policy.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">9. Contact Information</h3>
          <p className="text-base font-inter text-gray-600">
            For questions or concerns about this Privacy Policy, please contact us at support@eljards.com or through the contact form on our website.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
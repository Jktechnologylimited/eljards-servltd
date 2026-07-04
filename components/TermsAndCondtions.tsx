import React from 'react';

const TermsAndConditions: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-roboto font-bold text-blue-900 text-center mb-8">
        Terms and Conditions
      </h2>
      <div className="space-y-8 bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">1. Introduction</h3>
          <p className="text-base font-inter text-gray-600">
            Welcome to Eljards. These Terms and Conditions govern your use of our website, services, and products related to solar energy solutions and consulting services provided by Eljards in Nigeria. By accessing or using our services, you agree to be bound by these terms. If you do not agree, please do not use our services.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">2. Services</h3>
          <p className="text-base font-inter text-gray-600">
            Eljards provides solar panel installation, maintenance, and consulting services for homes and businesses across Nigeria. All services are subject to availability and may require a consultation or site assessment prior to delivery.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">3. Payment and Pricing</h3>
          <p className="text-base font-inter text-gray-600">
            All prices for services and products are quoted in Nigerian Naira (NGN) and are subject to change without notice. Payments must be made in full or as per agreed payment plans before service delivery. Late payments may incur additional fees.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">4. Warranties and Liabilities</h3>
          <p className="text-base font-inter text-gray-600">
            Eljards warrants that all installations will be performed by certified technicians using industry-standard equipment. However, we are not liable for damages caused by misuse, natural disasters, or unauthorized modifications to installed systems.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">5. Cancellation and Refunds</h3>
          <p className="text-base font-inter text-gray-600">
            Cancellations must be made in writing to support@eljardsltservices.com.ng at least 7 days before the scheduled service date. Refunds, if applicable, will be processed within 14 business days, subject to our refund policy.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">6. Governing Law</h3>
          <p className="text-base font-inter text-gray-600">
            These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes arising from these terms will be resolved in the courts of Nigeria.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-roboto font-semibold text-blue-900 mb-3">7. Contact Information</h3>
          <p className="text-base font-inter text-gray-600">
            For questions or concerns regarding these Terms and Conditions, please contact us at support@eljardsltdservices.com.ng or through the contact form on our website.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;
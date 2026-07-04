"use client"


import React, { useState } from 'react';

const FAQComponent: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: { question: string; answer: string }[] = [
    {
      question: "What services does Eljards provide?",
      answer: "Eljards offers reliable solar energy solutions, including solar panel installation, maintenance, and expert consulting services to help Nigerian homes and businesses transition to sustainable energy."
    },
    {
      question: "How does Eljards ensure the quality of its solar installations?",
      answer: "We use high-quality, industry-standard solar equipment and employ certified technicians to ensure durable and efficient installations, backed by over 4 years of excellence."
    },
    {
      question: "Can Eljards provide services outside major Nigerian cities?",
      answer: "Yes, Eljards offers nationwide service delivery, ensuring homes and businesses across Nigeria can access our solar energy solutions and consulting services."
    },
    {
      question: "What kind of support does Eljards offer after installation?",
      answer: "Eljards provides ongoing maintenance, troubleshooting, and customer support to ensure your solar energy system operates efficiently. Contact us via support@eljards.com for assistance."
    },
    {
      question: "How can I get a quote for a solar energy solution?",
      answer: "Visit our website and fill out the contact form, or reach out to our team at support@eljards.com for a personalized quote tailored to your energy needs."
    }
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-roboto font-bold text-blue-900 text-center mb-8">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"
          >
            <button
              className="w-full flex justify-between items-center p-4 text-left bg-gray-50 hover:bg-gray-100 focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-lg font-roboto font-semibold text-blue-900">{faq.question}</span>
              <svg
                className={`w-5 h-5 text-gray-600 transform transition-transform ${
                  activeIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {activeIndex === index && (
              <div className="p-4 bg-white">
                <p className="text-base font-inter text-gray-600">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQComponent;
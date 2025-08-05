
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from "lucide-react";

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const faqCategories = [
    {
      title: "Getting Started",
      faqs: [
        {
          id: "getting-started-1",
          question: "How do I know if overseas property investment is right for me?",
          answer: "Overseas property investment can be right for you if you're looking to diversify your portfolio, seeking higher returns than domestic markets, or want to invest in a country you have cultural ties to. We recommend having a stable financial foundation, understanding that international investments carry unique risks, and being prepared for a longer-term investment horizon. Our free consultation helps assess your specific situation and goals."
        },
        {
          id: "getting-started-2",
          question: "What's the minimum investment amount needed?",
          answer: "Minimum investment amounts vary by country: Philippines starts at $50,000, Mexico at $75,000, Costa Rica at $125,000, and Portugal at $200,000. However, we recommend having additional funds for transaction costs, legal fees, and potential renovations. Our team will help you understand the total investment required for your chosen market."
        },
        {
          id: "getting-started-3",
          question: "How long does the entire process take?",
          answer: "The timeline varies by country and property type, but typically ranges from 6-12 weeks from initial offer to closing. Portugal's Golden Visa process may take longer due to government processing times. Our structured 4-step process helps streamline everything, and we'll provide you with a detailed timeline during your consultation."
        }
      ]
    },
    {
      title: "Legal & Financial",
      faqs: [
        {
          id: "legal-1",
          question: "Can U.S. citizens legally own property in these countries?",
          answer: "Yes, but with some variations: Philippines allows foreigners to own condos but not land; Mexico permits ownership through bank trusts (fideicomiso) in restricted zones; Portugal and Costa Rica allow full foreign ownership. Our legal team ensures compliance with all local laws and helps structure ownership properly for your situation."
        },
        {
          id: "legal-2",
          question: "What are the tax implications of owning overseas property?",
          answer: "As a U.S. citizen, you're required to report all worldwide income to the IRS, including rental income and capital gains from foreign properties. You may also need to file FBAR and FATCA forms. However, foreign tax credits and treaties can help minimize double taxation. We work with tax professionals who specialize in international property investments."
        },
        {
          id: "legal-3",
          question: "How do I finance an overseas property purchase?",
          answer: "Financing options include: using cash from U.S. assets, securing a loan against U.S. property, or obtaining local financing in some markets. Each country has different lending requirements for foreigners. We help connect you with international lenders and financial institutions that specialize in overseas property financing."
        },
        {
          id: "legal-4",
          question: "What happens if I want to sell the property later?",
          answer: "You can sell your property at any time, subject to local regulations. Capital gains taxes may apply both locally and in the U.S. Some countries like Portugal have preferential tax rates for non-residents. We help you understand exit strategies and tax implications from the beginning, ensuring you're prepared for all scenarios."
        }
      ]
    },
    {
      title: "Property Management",
      faqs: [
        {
          id: "property-1",
          question: "How do I manage the property from the United States?",
          answer: "We provide comprehensive property management services including: local property managers, regular maintenance, tenant screening and rental management, financial reporting, and emergency response. Our network of trusted partners ensures your property is well-maintained and generating income while you're in the U.S."
        },
        {
          id: "property-2",
          question: "What are the typical rental yields in these markets?",
          answer: "Rental yields vary by location and property type: Philippines: 6-10%, Mexico: 5-8%, Costa Rica: 4-7%, Portugal: 3-6%. These are gross yields before expenses. Net yields depend on property management costs, taxes, and maintenance. We provide detailed financial projections based on specific properties and locations."
        },
        {
          id: "property-3",
          question: "How do I handle maintenance and repairs?",
          answer: "Our local property management teams handle all maintenance and repairs. We provide 24/7 emergency response, regular property inspections, preventive maintenance schedules, and detailed reporting. All work is coordinated through our network of trusted contractors and service providers."
        }
      ]
    },
    {
      title: "Investment & Returns",
      faqs: [
        {
          id: "investment-1",
          question: "What kind of returns can I expect?",
          answer: "Returns vary by market and property type. Historical data shows: Philippines 8-12% annually, Mexico 6-10%, Costa Rica 5-9%, Portugal 4-8%. These include rental income and capital appreciation. However, past performance doesn't guarantee future results. We provide detailed market analysis and projections for your specific investment."
        },
        {
          id: "investment-2",
          question: "How do currency fluctuations affect my investment?",
          answer: "Currency fluctuations can impact both rental income and property values when converted to USD. We help you understand these risks and discuss hedging strategies. Many investors view currency diversification as a benefit, especially in countries with strengthening economies relative to the U.S."
        },
        {
          id: "investment-3",
          question: "What are the additional costs I should expect?",
          answer: "Additional costs typically include: legal fees (1-3% of purchase price), property transfer taxes (varies by country), notary fees, property management fees (8-12% of rental income), annual property taxes, and insurance. We provide a detailed cost breakdown during your consultation."
        }
      ]
    },
    {
      title: "Support & Services",
      faqs: [
        {
          id: "support-1",
          question: "What support do you provide after the purchase?",
          answer: "Our support continues long after closing: ongoing property management, annual financial reporting, assistance with tax documentation, help with any legal issues, market updates and investment advice, and assistance with future property sales. We're your long-term partner in overseas property investment."
        },
        {
          id: "support-2",
          question: "Do you help with Golden Visa applications?",
          answer: "Yes, we specialize in Portugal's Golden Visa program. Our legal team handles the entire application process, from initial investment structuring to final approval. We also provide ongoing support for renewals and permanent residency applications. The program offers a path to EU citizenship after 5 years."
        },
        {
          id: "support-3",
          question: "What if I need to visit the property?",
          answer: "We can arrange property visits, coordinate with local agents, provide local transportation, and offer concierge services. Many of our clients visit annually to check on their investment and enjoy vacation time. We help make your visits smooth and productive."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0C1A2A] to-[#1a2c42] text-white">
        <div className="container">
          <div className="py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Frequently Asked <span className="text-[#FFC94D]">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
              Get answers to common questions about overseas property investment
            </p>
            <div className="flex justify-center">
              <Link href="/get-started" className="btn-secondary inline-flex items-center space-x-2">
                <span>Still Have Questions?</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-[#0C1A2A] mb-8 flex items-center">
                  <HelpCircle className="w-8 h-8 text-[#FFC94D] mr-3" />
                  {category.title}
                </h2>
                <div className="space-y-4">
                  {category.faqs.map((faq) => (
                    <div key={faq.id} className="card">
                      <button
                        onClick={() => toggleItem(faq.id)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-[#F8F9FA] transition-colors"
                      >
                        <h3 className="text-lg font-semibold text-[#0C1A2A] pr-4">
                          {faq.question}
                        </h3>
                        {openItems[faq.id] ? (
                          <ChevronUp className="w-5 h-5 text-[#FFC94D] flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#FFC94D] flex-shrink-0" />
                        )}
                      </button>
                      {openItems[faq.id] && (
                        <div className="px-6 pb-6 border-t border-gray-200">
                          <p className="text-gray-700 leading-relaxed pt-4">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our team is here to help. Schedule a free consultation to get personalized answers to your questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-started" className="btn-primary inline-flex items-center justify-center space-x-2">
                <span>Schedule Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/why-property-kuya" className="btn-outline inline-flex items-center justify-center space-x-2">
                <span>Learn More About Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

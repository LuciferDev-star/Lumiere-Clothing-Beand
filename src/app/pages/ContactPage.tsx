import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronDown } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { contentNarrow, heroDisplay, pageContainer, splitLayout } from "../styles/layout";

export default function ContactPage() {
  const navigate = useNavigate();
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is your shipping policy?",
      answer:
        "We offer complimentary standard shipping on all orders over $500. Express shipping is available for an additional fee. All orders are carefully packaged and dispatched within 2-3 business days.",
    },
    {
      question: "How do I process a return?",
      answer:
        "Returns are accepted within 30 days of delivery. Items must be unworn and in original condition with tags attached. Please contact our customer service team to initiate a return.",
    },
    {
      question: "Do you offer bespoke tailoring?",
      answer:
        "Yes, we offer bespoke tailoring services through our flagship boutiques. Please schedule a consultation with our master tailors to discuss your requirements.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order ships, you will receive a tracking number via email. You can also track your order through your account dashboard.",
    },
  ];

  return (
    <>
      <SiteHeader activeNav="contact" />

      <div className={`${pageContainer} py-8 sm:py-10 md:py-12`}>
        <h1 className={`${heroDisplay} mb-3 sm:mb-4`}>Contact Us</h1>
        <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 max-w-[700px] mb-10 sm:mb-16">
          We are here to assist with your inquiries, from styling advice to bespoke orders. Reach
          out to our concierge or visit one of our flagship boutiques.
        </p>

        <div className={splitLayout}>
          <div>
            <h2 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-8">
              SEND AN INQUIRY
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    placeholder="Alexander"
                    className="w-full border-b border-gray-300 py-3 font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    placeholder="Voss"
                    className="w-full border-b border-gray-300 py-3 font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-black"
                  />
                </div>
              </div>
              <div>
                <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="alexander@example.com"
                  className="w-full border-b border-gray-300 py-3 font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                  SUBJECT
                </label>
                <div className="relative">
                  <select className="w-full border-b border-gray-300 py-3 font-['Inter',sans-serif] text-[14px] appearance-none focus:outline-none focus:border-black cursor-pointer">
                    <option>Product Inquiry</option>
                    <option>Order Status</option>
                    <option>Returns & Exchanges</option>
                    <option>Bespoke Services</option>
                    <option>General Question</option>
                  </select>
                  <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-2">
                  MESSAGE
                </label>
                <textarea
                  placeholder="How can we assist you today?"
                  rows={6}
                  className="w-full border border-gray-300 px-4 py-3 font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-black resize-none"
                />
              </div>
              <button
                type="submit"
                className="bg-black text-white font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase px-12 py-4 hover:bg-gray-800 transition-colors"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="mb-12">
              <h2 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-6">
                GLOBAL CONCIERGE
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="font-['Playfair_Display',serif] text-[24px] mb-2">
                    +01 0)1414754523
                  </p>
                  <p className="font-['Inter',sans-serif] text-[12px] text-gray-600">
                    Available Monday—Friday
                    <br />
                    9:00 AM to 6:00 PM EST
                  </p>
                </div>
                <div>
                  <a
                    href="mailto:concierge@sayrea.com"
                    className="font-['Inter',sans-serif] text-[14px] underline hover:text-gray-600"
                  >
                    concierge@sayrea.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-['Inter',sans-serif] text-[11px] tracking-[1.6px] uppercase mb-6">
                PRESS INQUIRIES
              </h2>
              <p className="font-['Inter',sans-serif] text-[12px] text-gray-600 mb-4">
                For media and PR requests, please contact our global press office.
              </p>
              <a
                href="mailto:press@sayrea.com"
                className="font-['Inter',sans-serif] text-[14px] underline hover:text-gray-600"
              >
                press@sayrea.com
              </a>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-16 sm:mt-24 md:mt-32">
          <h2 className="font-['Playfair_Display',serif] text-[24px] sm:text-[28px] md:text-[32px] text-center mb-8 sm:mb-12">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <div className={`${contentNarrow} space-y-4`}>
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full flex items-center justify-between py-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-['Playfair_Display',serif] text-[16px] sm:text-[18px] pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFAQ === index && (
                  <div className="pb-6 pl-6">
                    <p className="font-['Inter',sans-serif] text-[14px] text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <SiteFooter className="mt-12 sm:mt-16 md:mt-20" />
    </>
  );
}

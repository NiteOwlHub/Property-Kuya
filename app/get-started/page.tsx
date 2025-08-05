
import Image from "next/image";
import Link from "next/link";
import { Calendar, CheckCircle, Phone, Mail, MapPin, Clock, Users, ArrowRight } from "lucide-react";
import ConsultationForm from "@/components/consultation-form";
import LeadForm from "@/components/lead-form";

export default function GetStartedPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0C1A2A] to-[#1a2c42] text-white">
        <div className="container">
          <div className="py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get <span className="text-[#FFC94D]">Started</span> Today
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
              Take the first step toward your overseas property investment journey
            </p>
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-6 h-6 text-[#FFC94D]" />
              <span className="text-gray-300">Free consultation • No obligation • Expert guidance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-6">
                Schedule Your Free Consultation
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Ready to explore overseas property investment? Our expert team will provide personalized guidance to help you make informed decisions about your international real estate journey.
              </p>

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0C1A2A]">Personalized Investment Strategy</h4>
                    <p className="text-gray-600">Get a customized approach based on your goals, budget, and timeline</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0C1A2A]">Market Analysis & Insights</h4>
                    <p className="text-gray-600">Understand current market conditions and opportunities in your preferred locations</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0C1A2A]">Legal & Financial Guidance</h4>
                    <p className="text-gray-600">Learn about regulations, tax implications, and financing options</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#0C1A2A]">Next Steps Roadmap</h4>
                    <p className="text-gray-600">Clear action plan with timeline and milestones for your investment journey</p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-[#F8F9FA] rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Prefer to Call?</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-[#FFC94D]" />
                    <div>
                      <span className="font-medium text-[#0C1A2A]">+63 931 014 1550</span>
                      <p className="text-sm text-gray-600">Monday - Friday, 9 AM - 6 PM PST</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-[#FFC94D]" />
                    <div>
                      <span className="font-medium text-[#0C1A2A]">propertykuya@gmail.com</span>
                      <p className="text-sm text-gray-600">We respond within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-[#FFC94D]" />
                    <div>
                      <span className="font-medium text-[#0C1A2A]">Los Angeles, CA</span>
                      <p className="text-sm text-gray-600">Serving clients nationwide</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <div className="relative w-12 h-12 bg-gray-200 rounded-full mr-4">
                    <Image
                      src="https://i.pinimg.com/originals/f4/d7/6a/f4d76a4f86bd405b77e5924ea2a3e338.jpg"
                      alt="Sarah Martinez"
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0C1A2A]">Sarah Martinez</h4>
                    <p className="text-sm text-gray-600">Seattle, WA</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "The consultation was incredibly helpful. The team explained everything clearly and helped me understand the entire process. I felt confident moving forward with my investment in the Philippines."
                </p>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              What Happens After You Schedule?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Here's what you can expect from your consultation and the next steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFC94D] rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-[#0C1A2A]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">1. Confirmation</h3>
              <p className="text-gray-600 text-sm">
                Receive immediate confirmation and calendar invite for your consultation
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FF6859] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">2. Consultation</h3>
              <p className="text-gray-600 text-sm">
                30-minute personalized discussion about your investment goals and options
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0C1A2A] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-[#FFC94D]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">3. Proposal</h3>
              <p className="text-gray-600 text-sm">
                Receive customized investment proposal with property recommendations
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFC94D] rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-[#0C1A2A]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">4. Next Steps</h3>
              <p className="text-gray-600 text-sm">
                If you're interested, we'll guide you through our proven 4-step process
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Contact */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-6">
                Not Ready to Schedule?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                No problem! Get our comprehensive guide to overseas property investment and learn at your own pace.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">Legal requirements by country</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">Financing options and strategies</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">Market analysis and investment tips</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">Tax implications and benefits</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/why-property-kuya" className="btn-outline inline-flex items-center justify-center space-x-2">
                  <span>Learn More About Us</span>
                </Link>
                <Link href="/faq" className="btn-outline inline-flex items-center justify-center space-x-2">
                  <span>View FAQ</span>
                </Link>
              </div>
            </div>
            <div>
              <LeadForm
                formType="get-started"
                title="Download Free Guide"
                subtitle="Get our comprehensive guide to overseas property investment"
                buttonText="Download Guide"
                showPhone={false}
                showMessage={false}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

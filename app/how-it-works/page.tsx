
import Image from "next/image";
import Link from "next/link";
import { Search, Users, Shield, Key, ArrowRight, CheckCircle } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      id: 1,
      icon: Search,
      title: "Discover",
      description: "We analyze your investment goals and identify the best properties and markets that match your criteria and budget.",
      details: [
        "Market analysis and research",
        "Property screening and selection",
        "Investment goal assessment",
        "Risk analysis and mitigation"
      ]
    },
    {
      id: 2,
      icon: Users,
      title: "Connect",
      description: "Get connected with our trusted network of local partners, legal experts, and property professionals in your chosen market.",
      details: [
        "Local partner introduction",
        "Legal and financial advisor connection",
        "Property tour coordination",
        "Cultural and market briefing"
      ]
    },
    {
      id: 3,
      icon: Shield,
      title: "Secure",
      description: "We guide you through the legal and financial processes, ensuring all documentation is properly handled and your investment is protected.",
      details: [
        "Legal documentation review",
        "Financial structuring assistance",
        "Title and ownership verification",
        "Insurance and protection setup"
      ]
    },
    {
      id: 4,
      icon: Key,
      title: "Close",
      description: "Complete your property purchase with confidence, knowing every detail has been handled professionally and transparently.",
      details: [
        "Final property inspection",
        "Closing process management",
        "Key handover ceremony",
        "Post-purchase support setup"
      ]
    }
  ];

  const getStepImage = (stepId: number) => {
    switch (stepId) {
      case 1:
        return "https://dealcheck.io/wp-content/uploads/dealcheck-home-screenshot.png";
      case 2:
        return "https://static1.bigstockphoto.com/3/1/2/large1500/213868693.jpg";
      case 3:
        return "https://img.freepik.com/premium-photo/rental-contract-being-reviewed-signed-by-landlord-customer-closeup-contract-details_36897-27388.jpg";
      case 4:
        return "https://c8.alamy.com/comp/HY5X35/happy-couple-receiving-keys-from-estate-agent-HY5X35.jpg";
      default:
        return "https://c8.alamy.com/comp/2YJ3089/professional-real-estate-agent-meeting-with-clients-in-modern-office-setting-for-property-consultation-and-agreement-2YJ3089.jpg";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0C1A2A] to-[#1a2c42] text-white">
        <div className="container">
          <div className="py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              How Property Kuya <span className="text-[#FFC94D]">Works</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
              Our proven 4-step process makes buying property abroad simple, secure, and stress-free
            </p>
            <div className="flex justify-center">
              <Link href="/get-started" className="btn-secondary inline-flex items-center space-x-2">
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section">
        <div className="container">
          <div className="space-y-20">
            {steps.map((step, index) => (
              <div key={step.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-[#FFC94D] rounded-full flex items-center justify-center mr-4">
                      <step.icon className="w-8 h-8 text-[#0C1A2A]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#FF6859] mb-1">STEP {step.id}</div>
                      <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A]">{step.title}</h2>
                    </div>
                  </div>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-[#FFC94D] flex-shrink-0" />
                        <span className="text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="relative">
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                      <Image
                        src={getStepImage(step.id)}
                        alt={`Step ${step.id}: ${step.title}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#FF6859] rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-2xl">{step.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Process */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Why Our Process Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Years of experience have refined our approach to eliminate common pitfalls and ensure successful outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="text-4xl font-bold text-[#FFC94D] mb-4">98%</div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Success Rate</h3>
              <p className="text-gray-600">
                Our structured process ensures successful property acquisitions with minimal complications
              </p>
            </div>
            <div className="card p-8 text-center">
              <div className="text-4xl font-bold text-[#FFC94D] mb-4">45</div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Days Average</h3>
              <p className="text-gray-600">
                From initial consultation to property closing, we streamline the entire process
              </p>
            </div>
            <div className="card p-8 text-center">
              <div className="text-4xl font-bold text-[#FFC94D] mb-4">24/7</div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Support</h3>
              <p className="text-gray-600">
                Ongoing support throughout your journey and beyond, whenever you need assistance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="bg-gradient-to-r from-[#0C1A2A] to-[#1a2c42] rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
              Join hundreds of satisfied investors who trusted Property Kuya to guide their overseas property investments
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-started" className="btn-secondary inline-flex items-center justify-center space-x-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/destinations" className="btn-outline border-white text-white hover:bg-white hover:text-[#0C1A2A] inline-flex items-center justify-center space-x-2">
                <span>Explore Destinations</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

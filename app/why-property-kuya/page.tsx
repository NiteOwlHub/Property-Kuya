
import Image from "next/image";
import Link from "next/link";
import { Download, Star, Users, Award, Globe, Shield, Heart, ArrowRight } from "lucide-react";

export default function WhyPropertyKuyaPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0C1A2A] to-[#1a2c42] text-white">
        <div className="container">
          <div className="py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Why Choose <span className="text-[#FFC94D]">Property Kuya</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
              Your trusted partner for overseas property investment, combining cultural understanding with professional expertise
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-6">
                Our Story
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Property Kuya was founded by Filipino-American entrepreneurs who understand the unique challenges of investing in overseas property. We bridge the gap between American investors and international markets.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Having navigated the complexities of international property investment ourselves, we created Property Kuya to provide the guidance and support we wished we had. Our culturally-aware approach ensures you invest with confidence.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#FFC94D] mb-2">1000+</div>
                  <div className="text-sm text-gray-600">Properties Sold</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#FFC94D] mb-2">98%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://media.nbcdfw.com/2023/11/IMG_4988.jpg?quality=85&strip=all&fit=1024%2C768&w=1575&h=886&crop=1"
                  alt="Property Kuya team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              What Makes Us Different
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine cultural understanding with professional expertise to provide unmatched service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-[#FFC94D] rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-[#0C1A2A]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Cultural Understanding</h3>
              <p className="text-gray-600">
                Filipino-American owned and operated, we understand both American investment perspectives and international market nuances.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-[#FF6859] rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Legal Expertise</h3>
              <p className="text-gray-600">
                Our legal team specializes in international property law, ensuring all transactions are properly structured and protected.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="w-16 h-16 bg-[#0C1A2A] rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-[#FFC94D]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Global Network</h3>
              <p className="text-gray-600">
                Trusted partnerships with local professionals in every market we serve, ensuring smooth transactions and ongoing support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <Image
                  src="https://yt3.googleusercontent.com/ytc/AIdro_kGdGlaUC-KRK9Qr33wRnZ3EevkHTrcBDCT3tDKtSvnQw=s900-c-k-c0x00ffffff-no-rj"
                  alt="Carlos Reyes"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Carlos Reyes</h3>
              <p className="text-[#FFC94D] font-medium mb-4">Founder & CEO</p>
              <p className="text-gray-600 text-sm">Filipino-American real estate veteran with 15 years of international property experience</p>
            </div>

            <div className="card p-8 text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <Image
                  src="https://i.pinimg.com/originals/74/12/e2/7412e233824806ae397ce2d2b4c20b4e.png"
                  alt="Ana Delgado"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Ana Delgado</h3>
              <p className="text-[#FFC94D] font-medium mb-4">Head of Legal</p>
              <p className="text-gray-600 text-sm">International property law expert with offices in 4 countries</p>
            </div>

            <div className="card p-8 text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <Image
                  src="https://yt3.googleusercontent.com/G37EiOqYPjzssYEMSt-o5GNdsEcMBY71GIBNdBuJCyQXDq8I4JRsg9bpVkN2_AvBlEkUYFVkdQ=s900-c-k-c0x00ffffff-no-rj"
                  alt="Michael Torres"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-2">Michael Torres</h3>
              <p className="text-[#FFC94D] font-medium mb-4">Investment Strategist</p>
              <p className="text-gray-600 text-sm">Former investment banker specializing in emerging market real estate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              What Our Clients Say
            </h2>
            <div className="flex items-center justify-center space-x-2 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-[#FFC94D] fill-current" />
              ))}
              <span className="text-gray-600 ml-2">4.9/5 average rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://www.aidc.com.au/wp-content/uploads/2024/11/Maria_Santos_headshot.jpg"
                    alt="Maria Santos"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A] text-lg">Maria Santos</h4>
                  <p className="text-gray-600">Los Angeles, CA</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FFC94D] fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "Property Kuya made my dream of owning property in the Philippines a reality. As a Filipino-American, I appreciated their cultural understanding and expertise. The process was smooth and transparent from start to finish."
              </p>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Property:</span> 2BR Condo in Makati, Manila
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Investment:</span> $75,000
                </p>
              </div>
            </div>

            <div className="card p-8">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://img.freepik.com/premium-photo/headshot-close-up-portrait-indian-latin-confident-mature-good-looking-middle-age-leader-ceo-male-businessman-blur-office-background-handsome-hispanic-senior-business-man-smiling-camera_728202-3525.jpg"
                    alt="James Wilson"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A] text-lg">James Wilson</h4>
                  <p className="text-gray-600">Chicago, IL</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FFC94D] fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "The team's knowledge of international property law and Golden Visa requirements was exceptional. They saved me time and money while ensuring all documentation was perfect. Highly recommend for anyone considering Portugal."
              </p>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Property:</span> Villa in Algarve, Portugal
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Investment:</span> $280,000
                </p>
              </div>
            </div>

            <div className="card p-8">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://yt3.googleusercontent.com/cSocXNNavFubJE_fFp4jALbVPNsB5iCLv8XoEPNproSCDfw0AStOtzGikwjjt6FNqJTu5vfjnA=s900-c-k-c0x00ffffff-no-rj"
                    alt="David & Lisa Chen"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A] text-lg">David & Lisa Chen</h4>
                  <p className="text-gray-600">San Francisco, CA</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FFC94D] fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "We were nervous about buying property abroad, but Property Kuya's step-by-step guidance made everything easy. Our vacation home in Costa Rica has already appreciated 15% in value, and the rental income covers all expenses."
              </p>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Property:</span> Beach House in Manuel Antonio, Costa Rica
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Investment:</span> $195,000
                </p>
              </div>
            </div>

            <div className="card p-8">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://pbs.twimg.com/media/Fi6O4u2acAAvn4R.jpg"
                    alt="Roberto Martinez"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A] text-lg">Roberto Martinez</h4>
                  <p className="text-gray-600">Miami, FL</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FFC94D] fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "As someone who speaks Spanish, I thought I could navigate the Mexican property market alone. Property Kuya's local connections and legal expertise proved invaluable. The property has been generating great rental income."
              </p>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Property:</span> Condo in Playa del Carmen, Mexico
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Investment:</span> $125,000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Guide Download */}
      <section className="section">
        <div className="container">
          <div className="bg-gradient-to-r from-[#0C1A2A] to-[#1a2c42] rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Free Guide: Buying Property Abroad 101
                </h2>
                <p className="text-xl mb-6 text-gray-300">
                  Download our comprehensive guide covering everything you need to know about international property investment.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FFC94D] rounded-full"></div>
                    <span>Legal requirements by country</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FFC94D] rounded-full"></div>
                    <span>Financing options and strategies</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FFC94D] rounded-full"></div>
                    <span>Tax implications and benefits</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FFC94D] rounded-full"></div>
                    <span>Market analysis and trends</span>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-lg p-8 shadow-xl">
                  <Download className="w-16 h-16 text-[#FFC94D] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#0C1A2A] mb-4">Download Free Guide</h3>
                  <p className="text-gray-600 mb-6">Enter your email to receive the complete guide instantly</p>
                  <form className="space-y-4">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#FFC94D] focus:border-transparent outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#FFC94D] text-[#0C1A2A] px-6 py-3 rounded-md font-semibold hover:bg-[#e6b043] transition-colors"
                    >
                      Download Guide
                    </button>
                  </form>
                  <p className="text-xs text-gray-500 mt-3">
                    By downloading, you agree to receive helpful property investment tips via email.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Ready to Start Your Investment Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied investors who chose Property Kuya for their overseas property investments
            </p>
            <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
              <span>Schedule Free Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

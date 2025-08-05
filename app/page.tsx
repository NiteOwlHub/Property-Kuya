
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Users, Globe, Star, CheckCircle } from "lucide-react";
import LeadForm from "@/components/lead-form";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0C1A2A] to-[#1a2c42] text-white">
        <div className="container">
          <div className="py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="hero-text">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Your Guide to Buying Property <span className="text-[#FFC94D]">Abroad</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed">
                Invest in overseas property with confidence, culture, and care. Expert guidance for U.S.-based buyers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/get-started" className="btn-secondary inline-flex items-center justify-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/how-it-works" className="btn-outline border-white text-white hover:bg-white hover:text-[#0C1A2A] inline-flex items-center justify-center space-x-2">
                  <span>How It Works</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
                <video
                  src="/videos/lepontresidences17jpg.mp4"
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="https://thumbs.dreamstime.com/b/modern-luxury-villa-infinity-pool-overlooking-ocean-stunning-sunset-offering-breathtaking-serene-341079440.jpg"
                >
                  <source src="/videos/lepontresidences17jpg.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#FFC94D] text-[#0C1A2A] p-6 rounded-lg shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold">1000+</div>
                  <div className="text-sm">Properties Sold</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Why Choose Property Kuya?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges of investing in overseas property. Our culturally-aware approach ensures you make informed decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Trust */}
            <div className="card p-8 text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#FFC94D] rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-[#0C1A2A]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Trusted Expertise</h3>
              <p className="text-gray-600 leading-relaxed">
                Years of experience helping U.S. buyers navigate international property markets with confidence and cultural sensitivity.
              </p>
            </div>

            {/* Expertise */}
            <div className="card p-8 text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#FF6859] rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Cultural Connection</h3>
              <p className="text-gray-600 leading-relaxed">
                Filipino-American owned and operated, bridging cultures to help you invest with understanding and care.
              </p>
            </div>

            {/* Support */}
            <div className="card p-8 text-center group hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#0C1A2A] rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-[#FFC94D]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Philippine Expertise</h3>
              <p className="text-gray-600 leading-relaxed">
                Extensive network of trusted partners and exclusive access to premium condominium developments across Metro Manila.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Exclusive Philippine Properties
            </h2>
            <p className="text-xl text-gray-600">
              Discover premium condominium developments in Metro Manila's prime locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {/* Le Pont Residences */}
            <div className="card overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="https://robinsonslandcorp.com/properties/le-pont-residences/le-pont-residences-slide1.jpg"
                  alt="Le Pont Residences Bridgetowne Pasig"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0C1A2A] mb-2">Le Pont Residences</h3>
                <p className="text-gray-600 text-sm mb-4">Bridgetowne, Pasig • Pre-selling</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFC94D] font-semibold">From $277K</span>
                  <Link href="/destinations" className="text-[#FF6859] hover:text-[#0C1A2A] font-medium">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>

            {/* SYNC Condominiums */}
            <div className="card overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="https://www.lionunion.com/wp-content/uploads/2021/07/Sync-banner.jpeg"
                  alt="SYNC Condominiums C-5 Bagong Ilog Pasig"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0C1A2A] mb-2">SYNC Condominiums</h3>
                <p className="text-gray-600 text-sm mb-4">C-5 Bagong Ilog, Pasig • RFO</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFC94D] font-semibold">₱5.1-27M</span>
                  <Link href="/destinations" className="text-[#FF6859] hover:text-[#0C1A2A] font-medium">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>

            {/* Cirrus */}
            <div className="card overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="/circus.avif"
                  alt="Cirrus Bridgetowne East Pasig"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0C1A2A] mb-2">Cirrus</h3>
                <p className="text-gray-600 text-sm mb-4">Bridgetowne East, Pasig • Q4 2025</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFC94D] font-semibold">₱6.1M+</span>
                  <Link href="/destinations" className="text-[#FF6859] hover:text-[#0C1A2A] font-medium">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>

            {/* The Radiance Manila Bay */}
            <div className="card overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="/res.webp"
                  alt="The Radiance Manila Bay Pasay"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0C1A2A] mb-2">The Radiance Manila Bay</h3>
                <p className="text-gray-600 text-sm mb-4">Manila Bay, Pasay • RFO</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFC94D] font-semibold">₱8.5M+</span>
                  <Link href="/destinations" className="text-[#FF6859] hover:text-[#0C1A2A] font-medium">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>

            {/* The Magnolia Residences */}
            <div className="card overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="https://www.lionunion.com/wp-content/uploads/2021/07/The-Magnolia-Residences-banner.jpeg"
                  alt="The Magnolia Residences New Manila Quezon City"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0C1A2A] mb-2">The Magnolia Residences</h3>
                <p className="text-gray-600 text-sm mb-4">New Manila, Quezon City • Last Units</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#FFC94D] font-semibold">₱8.9-10M</span>
                  <Link href="/destinations" className="text-[#FF6859] hover:text-[#0C1A2A] font-medium">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Trusted by Hundreds of Investors
            </h2>
            <div className="flex items-center justify-center space-x-2 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-[#FFC94D] fill-current" />
              ))}
              <span className="text-gray-600 ml-2">4.9/5 average rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="relative w-12 h-12 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://i.pinimg.com/originals/53/57/13/535713a363b47b850760eddcb7cfb649.jpg"
                    alt="Maria Santos"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A]">Maria Santos</h4>
                  <p className="text-sm text-gray-600">Los Angeles, CA</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Property Kuya made buying my condo in Manila so easy. They understood my Filipino heritage and helped me navigate the process with confidence."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="relative w-12 h-12 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://i.pinimg.com/originals/67/28/eb/6728ebffa5cbcb6e05ec5403b8e4e835.png"
                    alt="James Wilson"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A]">James Wilson</h4>
                  <p className="text-sm text-gray-600">Chicago, IL</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The team's expertise in international property law saved me thousands. My investment in Portugal is already showing great returns."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="relative w-12 h-12 bg-gray-200 rounded-full mr-4">
                  <Image
                    src="https://i.pinimg.com/736x/67/28/eb/6728ebffa5cbcb6e05ec5403b8e4e835.jpg"
                    alt="David and Lisa Chen"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0C1A2A]">David & Lisa Chen</h4>
                  <p className="text-sm text-gray-600">San Francisco, CA</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "We found our dream vacation home in Costa Rica through Property Kuya. The whole process was transparent and stress-free."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-6">
                Ready to Start Your Property Journey?
              </h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">Free initial consultation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">Personalized investment strategy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-[#FFC94D]" />
                  <span className="text-gray-700">End-to-end support</span>
                </div>
              </div>
              <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div>
              <LeadForm
                formType="homepage"
                title="Get Your Free Guide"
                subtitle="Download our comprehensive guide to buying property abroad"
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

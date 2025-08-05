
import Image from "next/image";
import Link from "next/link";
import { MapPin, DollarSign, TrendingUp, Users, Star, ArrowRight } from "lucide-react";

export default function DestinationsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0C1A2A] to-[#1a2c42] text-white">
        <div className="container">
          <div className="py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Premium Philippine <span className="text-[#FFC94D]">Properties</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
              Discover exclusive condominium developments in Metro Manila's prime locations
            </p>
            <div className="flex justify-center">
              <Link href="/get-started" className="btn-secondary inline-flex items-center space-x-2">
                <span>Start Your Investment Journey</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section">
        <div className="container">
          <div className="space-y-16">
            {/* Le Pont Residences */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="https://robinsonslandcorp.com/properties/le-pont-residences/le-pont-residences-slide1.jpg"
                      alt="Le Pont Residences Bridgetowne Pasig"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-[#FFC94D] text-[#0C1A2A] px-4 py-2 rounded-full font-semibold">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Pasig City
                  </div>
                  <div className="absolute top-4 right-4 bg-[#FF6859] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Pre-selling
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
                  Le Pont Residences
                </h2>
                <p className="text-lg text-gray-600 mb-2 font-semibold">Bridgetowne, Pasig City</p>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Luxury pre-selling condominium development in the heart of Bridgetowne. Modern living with premium amenities and strategic location.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Starting Price</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">$277K</div>
                  </div>
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Unit Size</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">46-300 sqm</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Turnover 2028-29</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Tower 2 - 85% available</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Premium location</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Luxury amenities</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Investment Highlights</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Pre-selling Opportunity</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Bridgetowne CBD</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">High-end Development</span>
                  </div>
                </div>

                <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
                  <span>Inquire About Le Pont</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* SYNC Condominiums */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="https://www.lionunion.com/wp-content/uploads/2021/07/Sync-banner.jpeg"
                      alt="SYNC Condominiums C-5 Bagong Ilog Pasig"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-[#FFC94D] text-[#0C1A2A] px-4 py-2 rounded-full font-semibold">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Pasig City
                  </div>
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    RFO Available
                  </div>
                </div>
              </div>
              <div className="lg:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
                  SYNC Condominiums
                </h2>
                <p className="text-lg text-gray-600 mb-2 font-semibold">C-5 Bagong Ilog, Pasig City</p>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Contemporary residential towers with S-Tower ready for occupancy and Y-Tower for pre-selling. Perfect for early move-in opportunities.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Price Range</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">₱5.1-27M</div>
                  </div>
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Unit Size</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">24-37 sqm</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">S-Tower RFO 2024</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Y-Tower pre-sell 2027</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Studio & 1-BR units</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Early move-in ready</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Special Offers</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#FF6859] text-white px-3 py-1 rounded-full text-sm font-medium">5% Down Payment</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Early Move-in</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">C-5 Access</span>
                  </div>
                </div>

                <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
                  <span>Inquire About SYNC</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Cirrus */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="/circus.avif"
                      alt="Cirrus Bridgetowne East Pasig"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-[#FFC94D] text-[#0C1A2A] px-4 py-2 rounded-full font-semibold">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Pasig City
                  </div>
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    RFO Q4 2025
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
                  Cirrus
                </h2>
                <p className="text-lg text-gray-600 mb-2 font-semibold">Bridgetowne East, Pasig City</p>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Sleek studio-only development perfect for young professionals and investors. Innovative design with flexible payment terms.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Starting Price</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">₱6.1M+</div>
                  </div>
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Unit Size</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">24-26 sqm</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">RFO target Q4 2025</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Studio units only</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Modern design</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Bridgetowne East location</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Payment Benefits</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#FF6859] text-white px-3 py-1 rounded-full text-sm font-medium">No Spot Down Payment</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Zero Interest</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Stretch Terms</span>
                  </div>
                </div>

                <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
                  <span>Inquire About Cirrus</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* The Radiance Manila Bay */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="/res.webp"
                      alt="The Radiance Manila Bay Pasay"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-[#FFC94D] text-[#0C1A2A] px-4 py-2 rounded-full font-semibold">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Pasay City
                  </div>
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    RFO Available
                  </div>
                </div>
              </div>
              <div className="lg:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
                  The Radiance Manila Bay
                </h2>
                <p className="text-lg text-gray-600 mb-2 font-semibold">Manila Bay, Pasay City</p>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Twin-tower luxury development overlooking Manila Bay. Ready for occupancy with stunning bay views and premium amenities.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Starting Price</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">₱8.5M+</div>
                  </div>
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Unit Size</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">40-60 sqm</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Twin-tower RFO</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">1-BR & 2-BR units</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Manila Bay views</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Foreign quota open</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Special Discounts</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#FF6859] text-white px-3 py-1 rounded-full text-sm font-medium">10-30% RFO Discount</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Bay Views</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Foreign Friendly</span>
                  </div>
                </div>

                <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
                  <span>Inquire About The Radiance</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* The Magnolia Residences */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="https://www.lionunion.com/wp-content/uploads/2021/07/The-Magnolia-Residences-banner.jpeg"
                      alt="The Magnolia Residences New Manila Quezon City"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4 bg-[#FFC94D] text-[#0C1A2A] px-4 py-2 rounded-full font-semibold">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Quezon City
                  </div>
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Last Units
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
                  The Magnolia Residences
                </h2>
                <p className="text-lg text-gray-600 mb-2 font-semibold">New Manila, Quezon City</p>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  Premium residential development in prestigious New Manila. Tower D ready for occupancy with limited units remaining.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Price Range</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">₱8.9-10M</div>
                  </div>
                  <div className="bg-[#F8F9FA] p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-[#FFC94D]" />
                      <span className="text-sm font-semibold text-[#0C1A2A]">Unit Size</span>
                    </div>
                    <div className="text-2xl font-bold text-[#0C1A2A]">37 sqm</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Tower D RFO</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">1-BR units</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">New Manila location</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#FFC94D]" />
                      <span className="text-gray-700">Limited availability</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-[#0C1A2A] mb-4">Special Terms</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#FF6859] text-white px-3 py-1 rounded-full text-sm font-medium">5% Down Payment</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">Rent-to-Own</span>
                    <span className="bg-[#FFC94D] text-[#0C1A2A] px-3 py-1 rounded-full text-sm font-medium">One Last Unit Push</span>
                  </div>
                </div>

                <Link href="/get-started" className="btn-primary inline-flex items-center space-x-2">
                  <span>Inquire About The Magnolia</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section section-gray">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A2A] mb-4">
              Properties Quick Comparison
            </h2>
            <p className="text-xl text-gray-600">
              Compare key details across our premium Philippine properties
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-[#0C1A2A] text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Property</th>
                  <th className="px-6 py-4 text-left">Location</th>
                  <th className="px-6 py-4 text-left">Price Range</th>
                  <th className="px-6 py-4 text-left">Unit Size</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Special Offer</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-[#F8F9FA]">
                  <td className="px-6 py-4 font-semibold text-[#0C1A2A]">Le Pont Residences</td>
                  <td className="px-6 py-4 text-gray-600">Bridgetowne, Pasig</td>
                  <td className="px-6 py-4 text-[#FFC94D] font-semibold">$277K+</td>
                  <td className="px-6 py-4 text-gray-600">46-300 sqm</td>
                  <td className="px-6 py-4 text-[#FF6859] font-semibold">Pre-selling</td>
                  <td className="px-6 py-4 text-gray-600">2028-29 Turnover</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-6 py-4 font-semibold text-[#0C1A2A]">SYNC Condominiums</td>
                  <td className="px-6 py-4 text-gray-600">C-5 Bagong Ilog, Pasig</td>
                  <td className="px-6 py-4 text-[#FFC94D] font-semibold">₱5.1-27M</td>
                  <td className="px-6 py-4 text-gray-600">24-37 sqm</td>
                  <td className="px-6 py-4 text-green-600 font-semibold">RFO Available</td>
                  <td className="px-6 py-4 text-gray-600">5% Down Payment</td>
                </tr>
                <tr className="bg-[#F8F9FA]">
                  <td className="px-6 py-4 font-semibold text-[#0C1A2A]">Cirrus</td>
                  <td className="px-6 py-4 text-gray-600">Bridgetowne East, Pasig</td>
                  <td className="px-6 py-4 text-[#FFC94D] font-semibold">₱6.1M+</td>
                  <td className="px-6 py-4 text-gray-600">24-26 sqm</td>
                  <td className="px-6 py-4 text-blue-600 font-semibold">RFO Q4 2025</td>
                  <td className="px-6 py-4 text-gray-600">No Spot DP</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-6 py-4 font-semibold text-[#0C1A2A]">The Radiance Manila Bay</td>
                  <td className="px-6 py-4 text-gray-600">Manila Bay, Pasay</td>
                  <td className="px-6 py-4 text-[#FFC94D] font-semibold">₱8.5M+</td>
                  <td className="px-6 py-4 text-gray-600">40-60 sqm</td>
                  <td className="px-6 py-4 text-green-600 font-semibold">RFO Available</td>
                  <td className="px-6 py-4 text-gray-600">10-30% RFO Discount</td>
                </tr>
                <tr className="bg-[#F8F9FA]">
                  <td className="px-6 py-4 font-semibold text-[#0C1A2A]">The Magnolia Residences</td>
                  <td className="px-6 py-4 text-gray-600">New Manila, Quezon City</td>
                  <td className="px-6 py-4 text-[#FFC94D] font-semibold">₱8.9-10M</td>
                  <td className="px-6 py-4 text-gray-600">37 sqm</td>
                  <td className="px-6 py-4 text-red-600 font-semibold">Last Units</td>
                  <td className="px-6 py-4 text-gray-600">Rent-to-Own</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="bg-gradient-to-r from-[#0C1A2A] to-[#1a2c42] rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Invest in Philippine Real Estate?
            </h2>
            <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
              Schedule a consultation to discuss these exclusive condo opportunities and find the perfect property investment in Metro Manila
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-started" className="btn-secondary inline-flex items-center justify-center space-x-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/how-it-works" className="btn-outline border-white text-white hover:bg-white hover:text-[#0C1A2A] inline-flex items-center justify-center space-x-2">
                <span>Learn Our Process</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

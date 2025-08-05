
"use client";

import { useState } from "react";
import { Calendar, Clock, Globe, DollarSign, User, Mail, Phone, MessageCircle } from "lucide-react";

const ConsultationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    timeZone: "",
    investment: "",
    location: "",
    experience: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          preferredDate: "",
          preferredTime: "",
          timeZone: "",
          investment: "",
          location: "",
          experience: "",
          message: ""
        });
      } else {
        throw new Error("Failed to submit consultation request");
      }
    } catch (error) {
      console.error("Error submitting consultation:", error);
      alert("There was an error submitting your consultation request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-semibold text-green-800 mb-4">Consultation Scheduled!</h3>
        <p className="text-green-700 mb-6">
          Thank you for scheduling your consultation. We'll contact you within 24 hours to confirm your appointment and send you a calendar invite.
        </p>
        <div className="bg-white rounded-lg p-4 text-left">
          <h4 className="font-semibold text-green-800 mb-2">What's Next?</h4>
          <ul className="text-green-700 text-sm space-y-1">
            <li>• You'll receive a confirmation email shortly</li>
            <li>• We'll send you a calendar invite for your preferred time</li>
            <li>• You'll receive our property investment guide before the call</li>
            <li>• Our team will prepare personalized recommendations for you</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-[#0C1A2A] mb-2">Schedule Your Free Consultation</h3>
        <p className="text-gray-600">
          Book a 30-minute consultation to discuss your property investment goals
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">
              <User className="inline w-4 h-4 mr-2" />
              Full Name
            </label>
            <input
              type="text"
              required
              className="form-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your full name"
            />
          </div>
          <div>
            <label className="form-label">
              <Mail className="inline w-4 h-4 mr-2" />
              Email Address
            </label>
            <input
              type="email"
              required
              className="form-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter your email"
            />
          </div>
        </div>

        <div>
          <label className="form-label">
            <Phone className="inline w-4 h-4 mr-2" />
            Phone Number
          </label>
          <input
            type="tel"
            className="form-input"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Enter your phone number"
          />
        </div>

        {/* Scheduling */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="form-label">
              <Calendar className="inline w-4 h-4 mr-2" />
              Preferred Date
            </label>
            <input
              type="date"
              className="form-input"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="form-label">
              <Clock className="inline w-4 h-4 mr-2" />
              Preferred Time
            </label>
            <select
              className="form-input"
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
            >
              <option value="">Select time</option>
              <option value="9:00 AM">9:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="1:00 PM">1:00 PM</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="3:00 PM">3:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
              <option value="5:00 PM">5:00 PM</option>
            </select>
          </div>
          <div>
            <label className="form-label">
              <Globe className="inline w-4 h-4 mr-2" />
              Time Zone
            </label>
            <select
              className="form-input"
              value={formData.timeZone}
              onChange={(e) => setFormData({ ...formData, timeZone: e.target.value })}
            >
              <option value="">Select timezone</option>
              <option value="PST">Pacific Time (PST)</option>
              <option value="MST">Mountain Time (MST)</option>
              <option value="CST">Central Time (CST)</option>
              <option value="EST">Eastern Time (EST)</option>
            </select>
          </div>
        </div>

        {/* Investment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">
              <DollarSign className="inline w-4 h-4 mr-2" />
              Investment Budget
            </label>
            <select
              className="form-input"
              value={formData.investment}
              onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
            >
              <option value="">Select budget range</option>
              <option value="$50,000 - $100,000">$50,000 - $100,000</option>
              <option value="$100,000 - $200,000">$100,000 - $200,000</option>
              <option value="$200,000 - $300,000">$200,000 - $300,000</option>
              <option value="$300,000 - $500,000">$300,000 - $500,000</option>
              <option value="$500,000+">$500,000+</option>
            </select>
          </div>
          <div>
            <label className="form-label">
              Preferred Location
            </label>
            <select
              className="form-input"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            >
              <option value="">Select location</option>
              <option value="Philippines">Philippines</option>
              <option value="Mexico">Mexico</option>
              <option value="Portugal">Portugal</option>
              <option value="Costa Rica">Costa Rica</option>
              <option value="Not Sure">Not Sure / Need Guidance</option>
            </select>
          </div>
        </div>

        <div>
          <label className="form-label">
            Investment Experience
          </label>
          <select
            className="form-input"
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
          >
            <option value="">Select experience level</option>
            <option value="First-time investor">First-time investor</option>
            <option value="Some real estate experience">Some real estate experience</option>
            <option value="Experienced investor">Experienced investor</option>
            <option value="Professional investor">Professional investor</option>
          </select>
        </div>

        <div>
          <label className="form-label">
            <MessageCircle className="inline w-4 h-4 mr-2" />
            Additional Information
          </label>
          <textarea
            rows={4}
            className="form-input resize-none"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us about your investment goals, timeline, or any specific questions you have..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Scheduling...</span>
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4" />
              <span>Schedule Consultation</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-6 p-4 bg-[#F8F9FA] rounded-lg">
        <h4 className="font-semibold text-[#0C1A2A] mb-2">What to Expect:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• 30-minute one-on-one consultation</li>
          <li>• Personalized investment strategy discussion</li>
          <li>• Market analysis for your preferred locations</li>
          <li>• Next steps and timeline overview</li>
          <li>• No pressure, just helpful guidance</li>
        </ul>
      </div>
    </div>
  );
};

export default ConsultationForm;

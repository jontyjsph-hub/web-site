"use client"

import Link from 'next/link';
import { ArrowRight, Search, Target, Code, Palette, MousePointer, CircleCheck as CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: <Search className="w-12 h-12" />,
      title: "SEO Optimization",
      description: "Comprehensive search engine optimization to improve your website's visibility and organic traffic.",
      features: [
        "Keyword Research & Analysis",
        "On-Page SEO Optimization",
        "Technical SEO Audits",
        "Content Strategy Development",
        "Local SEO for Local Businesses",
        "Monthly Performance Reports"
      ],
      href: "/services/seo"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Google & Meta Ads",
      description: "Strategic pay-per-click campaigns that maximize ROI across Google and Meta platforms.",
      features: [
        "Google Ads Campaign Management",
        "Facebook & Instagram Advertising",
        "Audience Research & Targeting",
        "Ad Creative Development",
        "Conversion Tracking Setup",
        "Performance Optimization"
      ],
      href: "/services/ads"
    },
    {
      icon: <Code className="w-12 h-12" />,
      title: "Website Development",
      description: "Modern, responsive websites built to convert visitors into customers.",
      features: [
        "Custom Website Design",
        "Mobile-First Development",
        "E-commerce Solutions",
        "Content Management Systems",
        "Website Speed Optimization",
        "SEO-Friendly Architecture"
      ],
      href: "/services/development"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Logo Design",
      description: "Professional brand identity design that makes your business memorable and trustworthy.",
      features: [
        "Custom Logo Creation",
        "Brand Guidelines Development",
        "Multiple Design Concepts",
        "Vector File Delivery",
        "Brand Color Palette",
        "Usage Guidelines"
      ],
      href: "/services/logo"
    },
    {
      icon: <MousePointer className="w-12 h-12" />,
      title: "Landing Pages",
      description: "High-converting landing pages designed specifically for your marketing campaigns.",
      features: [
        "Conversion-Focused Design",
        "A/B Testing Setup",
        "Mobile Optimization",
        "Fast Loading Speed",
        "Lead Capture Forms",
        "Analytics Integration"
      ],
      href: "/services/landing"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-gradient">
              Abhishek Joseph
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
              <Link href="/services" className="text-red-500">Services</Link>
              <Link href="/about" className="hover:text-red-500 transition-colors">About</Link>
              <Link href="/contact" className="hover:text-red-500 transition-colors">Contact</Link>
            </div>
            <Link href="/contact" className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          My <span className="text-gradient">Services</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Comprehensive digital marketing solutions designed to grow your business 
          and maximize your online presence. Each service is tailored to deliver measurable results.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid gap-12">
          {services.map((service, index) => (
            <div key={index} className="glass p-8 hover-lift">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <div className="text-red-500 mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-300 mb-6">{service.description}</p>
                  <Link 
                    href={service.href}
                    className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">What's Included:</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-red p-12 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a custom strategy that drives real results for your business.
          </p>
          <Link href="/contact" className="bg-white text-red-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Your Project Today
          </Link>
        </div>
      </section>
    </div>
  );
}
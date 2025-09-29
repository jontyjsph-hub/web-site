"use client"

import Link from 'next/link';
import { ArrowRight, Award, Users, TrendingUp, Clock } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: <Users className="w-8 h-8" />, number: "100+", label: "Happy Clients" },
    { icon: <TrendingUp className="w-8 h-8" />, number: "300%", label: "Average Traffic Increase" },
    { icon: <Award className="w-8 h-8" />, number: "5+", label: "Years Experience" },
    { icon: <Clock className="w-8 h-8" />, number: "24/7", label: "Support Available" }
  ];

  const timeline = [
    {
      year: "2019",
      title: "Started Digital Marketing Journey",
      description: "Began learning SEO and digital marketing fundamentals while working with local businesses."
    },
    {
      year: "2020",
      title: "First Major Success",
      description: "Helped a local e-commerce store increase their revenue by 200% through strategic SEO and PPC campaigns."
    },
    {
      year: "2021",
      title: "Expanded Service Offerings",
      description: "Added web development and logo design services to provide comprehensive digital solutions."
    },
    {
      year: "2022",
      title: "Google & Meta Certifications",
      description: "Achieved official certifications from Google Ads and Meta Business, validating expertise in PPC advertising."
    },
    {
      year: "2023",
      title: "Agency Growth",
      description: "Scaled to serve 50+ clients across various industries, consistently delivering ROI-focused results."
    },
    {
      year: "2024",
      title: "Continued Innovation",
      description: "Embracing AI tools and advanced analytics to stay ahead of digital marketing trends."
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
              <Link href="/services" className="hover:text-red-500 transition-colors">Services</Link>
              <Link href="/about" className="text-red-500">About</Link>
              <Link href="/contact" className="hover:text-red-500 transition-colors">Contact</Link>
            </div>
            <Link href="/contact" className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="text-gradient">Story</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              From curiosity-driven learning to delivering results for 100+ businesses, 
              my journey in digital marketing has been fueled by one simple principle: 
              helping businesses grow through data-driven strategies.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold transition-colors">
              Work With Me
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="glass p-8">
            <h2 className="text-2xl font-bold mb-6">Abhishek Joseph</h2>
            <p className="text-gray-300 mb-4">
              Digital Marketing Strategist with a passion for turning data into profitable outcomes. 
              Specializing in SEO, PPC advertising, and conversion optimization.
            </p>
            <p className="text-gray-300">
              When I'm not optimizing campaigns or building websites, you'll find me staying updated 
              with the latest digital marketing trends and exploring new technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="glass p-6 text-center hover-lift">
              <div className="text-red-500 flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="text-red-500">Journey</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A timeline of growth, learning, and helping businesses achieve their digital marketing goals.
          </p>
        </div>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="glass p-8 hover-lift">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/4">
                  <div className="text-3xl font-bold text-red-500 mb-2">{item.year}</div>
                </div>
                <div className="md:w-3/4">
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-gray-300 text-lg">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              My <span className="text-red-500">Philosophy</span>
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-red-500">Results Over Vanity Metrics</h3>
                <p className="text-gray-300">
                  I focus on metrics that matter to your bottom line - conversions, revenue, and ROI - 
                  not just likes, follows, or traffic that doesn't convert.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-red-500">Data-Driven Decisions</h3>
                <p className="text-gray-300">
                  Every strategy recommendation is backed by thorough research and analysis. 
                  I believe in testing, measuring, and optimizing based on real performance data.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-red-500">Transparent Communication</h3>
                <p className="text-gray-300">
                  You'll always know what I'm working on, why I'm doing it, and how it's performing. 
                  Regular reports and clear communication are standard.
                </p>
              </div>
            </div>
          </div>
          <div className="glass-red p-8">
            <h3 className="text-2xl font-bold mb-6">"Success is not just about driving traffic; it's about driving the right traffic that converts into loyal customers."</h3>
            <p className="text-lg opacity-90">
              This principle guides every campaign I create and every strategy I implement.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass p-12 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
            Let's discuss how my experience and strategic approach can help grow your business 
            through effective digital marketing.
          </p>
          <Link href="/contact" className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
            Start Your Project Today
          </Link>
        </div>
      </section>
    </div>
  );
}
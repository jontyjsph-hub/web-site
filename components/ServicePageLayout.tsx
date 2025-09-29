"use client"

import Link from 'next/link';
import { ArrowRight, CircleCheck as CheckCircle, Star, TrendingUp } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface Testimonial {
  text: string;
  author: string;
  company: string;
}

interface CaseStudy {
  title: string;
  challenge: string;
  solution: string;
  results: string[];
}

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  description: string;
  features: Feature[];
  benefits: string[];
  process: ProcessStep[];
  testimonial: Testimonial;
  caseStudy: CaseStudy;
}

export default function ServicePageLayout({
  title,
  subtitle,
  description,
  features,
  benefits,
  process,
  testimonial,
  caseStudy
}: ServicePageLayoutProps) {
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
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {title.split(' ').map((word, index) => (
              <span key={index} className={index === 0 ? 'text-gradient' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="text-2xl text-gray-300 mb-8">{subtitle}</p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">{description}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/contact" className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all hover-lift flex items-center justify-center gap-2">
            Get Started Today
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="https://wa.me/917742074108" target="_blank" rel="noopener noreferrer" className="glass px-8 py-4 rounded-lg text-lg font-semibold hover-lift transition-all">
            WhatsApp Consultation
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          What's <span className="text-red-500">Included</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="glass p-6 hover-lift">
              <h3 className="text-xl font-bold mb-4 text-red-500">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">
              Key <span className="text-red-500">Benefits</span>
            </h2>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-gray-300">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-red p-8">
            <TrendingUp className="w-16 h-16 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4">Ready to see results?</h3>
            <p className="text-lg mb-6">
              Most clients see improvement in their online performance within the first 30-60 days.
            </p>
            <Link href="/contact" className="bg-white text-red-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-red-500">Process</span>
        </h2>
        <div className="space-y-8">
          {process.map((step, index) => (
            <div key={index} className="glass p-8 hover-lift">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold">{step.step}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-lg text-gray-300">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass p-8 text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
            ))}
          </div>
          <blockquote className="text-2xl italic text-gray-300 mb-6">
            "{testimonial.text}"
          </blockquote>
          <div>
            <h4 className="text-xl font-bold">{testimonial.author}</h4>
            <p className="text-gray-400">{testimonial.company}</p>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass p-8">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Success <span className="text-red-500">Story</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">{caseStudy.title}</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-red-500 mb-2">Challenge:</h4>
                  <p className="text-gray-300">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-red-500 mb-2">Solution:</h4>
                  <p className="text-gray-300">{caseStudy.solution}</p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-red-500 mb-4">Results:</h4>
              <ul className="space-y-3">
                {caseStudy.results.map((result, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-red p-12 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a custom strategy that delivers real results for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="bg-white text-red-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Your Project Today
            </Link>
            <a href="https://wa.me/917742074108" target="_blank" rel="noopener noreferrer" className="glass px-8 py-4 rounded-lg text-lg font-semibold hover-lift transition-all">
              Quick WhatsApp Chat
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
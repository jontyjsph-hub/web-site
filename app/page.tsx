"use client"

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, Target, Code, Palette, MousePointer, Star, MessageCircle, Phone, Mail } from 'lucide-react';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const elements = document.querySelectorAll('.scroll-fade');
      elements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO Optimization",
      description: "Boost your website's visibility and organic traffic with advanced SEO strategies.",
      href: "/services/seo"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Google & Meta Ads",
      description: "Maximize ROI with targeted PPC campaigns across Google and Meta platforms.",
      href: "/services/ads"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Website Development",
      description: "Custom websites that convert visitors into customers with modern design.",
      href: "/services/development"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Logo Design",
      description: "Professional brand identity design that makes your business memorable.",
      href: "/services/logo"
    },
    {
      icon: <MousePointer className="w-8 h-8" />,
      title: "Landing Pages",
      description: "High-converting landing pages optimized for maximum conversions.",
      href: "/services/landing"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Startup",
      rating: 5,
      text: "Abhishek transformed our online presence. Our organic traffic increased by 300% in just 6 months!"
    },
    {
      name: "Michael Chen",
      company: "E-commerce Store",
      rating: 5,
      text: "The Google Ads campaigns delivered incredible results. Our ROAS improved by 250% within the first month."
    },
    {
      name: "Emily Rodriguez",
      company: "Local Business",
      rating: 5,
      text: "Professional, responsive, and results-driven. The new website generated 40% more leads immediately."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gradient">
              Abhishek Joseph
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
              <Link href="/services" className="hover:text-red-500 transition-colors">Services</Link>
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
      <section className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 kinetic-text">
              <span className="text-gradient">Abhishek Joseph</span>
            </h1>
            <h2 className="text-2xl md:text-3xl mb-8 text-gray-300">
              Digital Marketer specializing in 
              <span className="text-red-500 font-semibold"> PPC, SEO & Web Development</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
              Transform your business with data-driven digital marketing strategies that deliver real results. 
              From SEO optimization to high-converting ad campaigns, I help businesses grow their online presence.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/contact" className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all hover-lift flex items-center gap-2">
                Start Your Growth Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/about" className="glass px-8 py-4 rounded-lg text-lg font-semibold hover-lift transition-all">
                Learn More About Me
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 floating">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-red-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="scroll-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-red-500">Me</span>
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              With over 5 years of experience in digital marketing, I've helped businesses of all sizes 
              achieve their online goals through strategic SEO, targeted advertising, and conversion-optimized websites.
            </p>
            <p className="text-lg text-gray-300 mb-8">
              My approach combines technical expertise with creative problem-solving to deliver measurable results 
              that drive real business growth.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 font-semibold">
              Read My Full Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="scroll-fade glass p-8 hover-lift">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                  <Search className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">SEO Expert</h3>
                  <p className="text-gray-400">5+ Years Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">PPC Specialist</h3>
                  <p className="text-gray-400">Google & Meta Certified</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Web Developer</h3>
                  <p className="text-gray-400">Modern Technologies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="text-red-500">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to grow your business 
            and maximize your online presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link key={index} href={service.href} className="scroll-fade">
              <div className="glass p-8 hover-lift group cursor-pointer h-full">
                <div className="text-red-500 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-red-500 group-hover:gap-4 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="scroll-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Why Choose <span className="text-red-500">Me?</span>
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Results-Driven Approach</h3>
                  <p className="text-gray-400">Every strategy is backed by data and designed to deliver measurable ROI.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Personalized Solutions</h3>
                  <p className="text-gray-400">Tailored strategies that fit your unique business needs and goals.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Transparent Communication</h3>
                  <p className="text-gray-400">Regular updates and clear reporting so you always know your progress.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-fade glass-red p-8 text-center">
            <h3 className="text-3xl font-bold mb-6">Ready to Grow?</h3>
            <p className="text-lg mb-8">
              Let's discuss how I can help transform your digital presence and drive real business results.
            </p>
            <Link href="/contact" className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block">
              Start Your Project Today
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Clients <span className="text-red-500">Say</span>
          </h2>
          <p className="text-xl text-gray-400">
            Real results from real businesses
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="glass p-6 hover-lift scroll-fade">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <h4 className="font-semibold text-white">{testimonial.name}</h4>
                <p className="text-gray-400">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-red p-12 text-center scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work <span className="text-white">Together</span>
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Ready to take your digital marketing to the next level? 
            Contact me today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="bg-white text-red-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Free Consultation
            </Link>
            <a href="https://wa.me/917742074108" target="_blank" rel="noopener noreferrer" className="glass px-8 py-4 rounded-lg text-lg font-semibold hover-lift transition-all flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Chat
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gradient mb-4">Abhishek Joseph</h3>
              <p className="text-gray-400 mb-4">
                Digital Marketing Expert specializing in SEO, PPC, and Web Development
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-gray-400 hover:text-red-500 transition-colors">Home</Link>
                <Link href="/services" className="block text-gray-400 hover:text-red-500 transition-colors">Services</Link>
                <Link href="/about" className="block text-gray-400 hover:text-red-500 transition-colors">About</Link>
                <Link href="/contact" className="block text-gray-400 hover:text-red-500 transition-colors">Contact</Link>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2">
                <a href="mailto:josephabhishek082@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Mail className="w-4 h-4" />
                  josephabhishek082@gmail.com
                </a>
                <a href="https://wa.me/917742074108" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Phone className="w-4 h-4" />
                  +91-7742074108
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Abhishek Joseph. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
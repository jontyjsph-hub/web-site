import { Metadata } from 'next';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'SEO Optimization Services - Abhishek Joseph Digital Marketing',
  description: 'Professional SEO services to boost your website visibility and organic traffic. Keyword research, on-page optimization, technical SEO, and more.',
  keywords: 'SEO services, search engine optimization, keyword research, on-page SEO, technical SEO, local SEO'
};

export default function SEOPage() {
  return (
    <ServicePageLayout
      title="SEO Optimization"
      subtitle="Boost your website's visibility and drive organic traffic that converts"
      description="Search Engine Optimization (SEO) is the foundation of digital marketing success. My comprehensive SEO strategies help your website rank higher in search results, attract qualified traffic, and generate more leads and sales."
      features={[
        {
          title: "Keyword Research & Strategy",
          description: "In-depth analysis to identify high-value keywords that your target audience is searching for."
        },
        {
          title: "On-Page SEO Optimization",
          description: "Optimize your website's content, meta tags, headers, and internal linking structure."
        },
        {
          title: "Technical SEO Audit",
          description: "Comprehensive analysis of your website's technical health and performance issues."
        },
        {
          title: "Content Strategy Development",
          description: "Create SEO-friendly content that engages users and satisfies search engine algorithms."
        },
        {
          title: "Local SEO Optimization",
          description: "Dominate local search results with Google My Business optimization and local citations."
        },
        {
          title: "Performance Monitoring",
          description: "Monthly reports with rankings, traffic data, and actionable insights for continued growth."
        }
      ]}
      benefits={[
        "Increase organic website traffic by 200-400%",
        "Improve search engine rankings for target keywords",
        "Build long-term, sustainable online visibility",
        "Generate more qualified leads and conversions",
        "Establish authority and credibility in your industry"
      ]}
      process={[
        {
          step: "1",
          title: "SEO Audit & Analysis",
          description: "Comprehensive audit of your current website and competitor analysis to identify opportunities."
        },
        {
          step: "2", 
          title: "Strategy Development",
          description: "Create a custom SEO roadmap with prioritized tasks and realistic timelines."
        },
        {
          step: "3",
          title: "Implementation",
          description: "Execute on-page optimizations, technical fixes, and content improvements."
        },
        {
          step: "4",
          title: "Content Creation",
          description: "Develop high-quality, SEO-optimized content that attracts and engages your audience."
        },
        {
          step: "5",
          title: "Monitor & Optimize",
          description: "Track performance, analyze results, and continuously optimize for better rankings."
        }
      ]}
      testimonial={{
        text: "Abhishek's SEO expertise transformed our online visibility. We went from page 3 to ranking #1 for our main keywords in just 4 months. Our organic traffic increased by 350%!",
        author: "Sarah Mitchell",
        company: "TechStart Solutions"
      }}
      caseStudy={{
        title: "E-commerce Store: 300% Traffic Increase",
        challenge: "Local e-commerce store struggling with poor search visibility and declining organic traffic.",
        solution: "Implemented comprehensive SEO strategy including technical optimization, content creation, and local SEO.",
        results: [
          "300% increase in organic traffic within 6 months",
          "40+ keywords ranking on page 1 of Google", 
          "250% increase in online sales from organic search"
        ]
      }}
    />
  );
}
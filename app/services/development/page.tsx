import { Metadata } from 'next';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Website Development Services - Custom Web Design & Development',
  description: 'Professional website development services. Custom responsive websites that convert visitors into customers. Modern design, fast loading, SEO-optimized.',
  keywords: 'website development, web design, custom websites, responsive design, e-commerce development, website optimization'
};

export default function DevelopmentPage() {
  return (
    <ServicePageLayout
      title="Website Development"
      subtitle="Custom websites that convert visitors into customers with modern design"
      description="Professional website development that combines stunning design with powerful functionality. I create responsive, fast-loading websites optimized for conversions and search engines."
      features={[
        {
          title: "Custom Website Design",
          description: "Unique, professional designs tailored to your brand identity and business goals."
        },
        {
          title: "Mobile-First Development",
          description: "Responsive websites that look perfect and function flawlessly on all devices."
        },
        {
          title: "E-commerce Solutions",
          description: "Complete online stores with secure payment processing and inventory management."
        },
        {
          title: "Content Management",
          description: "Easy-to-use CMS allowing you to update content without technical knowledge."
        },
        {
          title: "Performance Optimization",
          description: "Fast-loading websites optimized for speed, user experience, and search engines."
        },
        {
          title: "SEO Foundation",
          description: "Built-in SEO best practices to help your website rank well in search results."
        }
      ]}
      benefits={[
        "Professional online presence that builds trust",
        "Mobile-responsive design for all devices", 
        "Fast loading speeds improve user experience",
        "SEO-optimized structure for better rankings",
        "Conversion-focused design increases sales"
      ]}
      process={[
        {
          step: "1",
          title: "Discovery & Planning",
          description: "Understand your business goals, target audience, and functional requirements."
        },
        {
          step: "2",
          title: "Design & Wireframing",
          description: "Create visual mockups and user experience wireframes for approval."
        },
        {
          step: "3",
          title: "Development",
          description: "Build your website using modern technologies and best practices."
        },
        {
          step: "4",
          title: "Testing & Optimization",
          description: "Comprehensive testing across devices and browsers, performance optimization."
        },
        {
          step: "5",
          title: "Launch & Support",
          description: "Deploy your website and provide ongoing maintenance and support."
        }
      ]}
      testimonial={{
        text: "Abhishek created an amazing website for our business. Not only does it look professional, but our online inquiries increased by 150% within the first month of launch!",
        author: "Jennifer Smith",
        company: "Coastal Realty Group"
      }}
      caseStudy={{
        title: "Local Service Business: 200% Lead Increase",
        challenge: "Home services company with outdated website that wasn't generating leads or reflecting their professional quality.",
        solution: "Complete website redesign with modern design, local SEO optimization, and conversion-focused layout.",
        results: [
          "200% increase in online lead generation",
          "85% improvement in website loading speed",
          "300% increase in mobile traffic engagement"
        ]
      }}
    />
  );
}
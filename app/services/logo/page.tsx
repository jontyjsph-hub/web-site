import { Metadata } from 'next';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Logo Design Services - Professional Brand Identity Design',
  description: 'Professional logo design services that make your business memorable. Custom brand identity design with multiple concepts, revisions, and complete brand guidelines.',
  keywords: 'logo design, brand identity, graphic design, business logo, brand guidelines, visual identity'
};

export default function LogoPage() {
  return (
    <ServicePageLayout
      title="Logo Design"
      subtitle="Professional brand identity design that makes your business memorable"
      description="Your logo is the face of your business. I create distinctive, memorable logos that capture your brand's essence and make a lasting impression on your customers."
      features={[
        {
          title: "Custom Logo Creation",
          description: "Original logo designs created specifically for your business and industry."
        },
        {
          title: "Multiple Design Concepts",
          description: "3-5 unique design directions to choose from, each crafted to reflect your brand."
        },
        {
          title: "Brand Guidelines",
          description: "Complete style guide including color codes, typography, and usage guidelines."
        },
        {
          title: "Vector File Delivery",
          description: "High-quality vector files (AI, EPS, SVG) that scale perfectly for any size."
        },
        {
          title: "Multiple File Formats",
          description: "PNG, JPG, PDF versions optimized for web, print, and social media use."
        },
        {
          title: "Unlimited Revisions",
          description: "Refine your chosen design until it perfectly represents your brand vision."
        }
      ]}
      benefits={[
        "Create instant brand recognition and recall",
        "Stand out from competitors with unique design",
        "Build customer trust and credibility",
        "Consistent brand identity across all platforms",
        "Professional appearance that attracts customers"
      ]}
      process={[
        {
          step: "1",
          title: "Brand Discovery",
          description: "Understand your business, values, target audience, and design preferences."
        },
        {
          step: "2",
          title: "Research & Concepts",
          description: "Market research and initial concept sketches based on your brief."
        },
        {
          step: "3",
          title: "Design Development",
          description: "Create 3-5 distinct logo concepts with different styles and approaches."
        },
        {
          step: "4",
          title: "Refinement",
          description: "Perfect your chosen design with unlimited revisions and adjustments."
        },
        {
          step: "5",
          title: "Final Delivery",
          description: "Deliver complete logo package with all file formats and brand guidelines."
        }
      ]}
      testimonial={{
        text: "The logo Abhishek designed perfectly captures our brand personality. We've received countless compliments, and it's helped us look more professional and trustworthy to our clients.",
        author: "David Chen",
        company: "Urban Fitness Studio"
      }}
      caseStudy={{
        title: "Startup Rebranding: 180% Brand Recognition",
        challenge: "Tech startup needed a professional logo to replace their generic design and establish credibility with investors and customers.",
        solution: "Created a modern, memorable logo with complete brand identity system including colors, typography, and usage guidelines.",
        results: [
          "180% increase in brand recognition surveys",
          "Successfully raised Series A funding",
          "25% improvement in website conversion rates"
        ]
      }}
    />
  );
}
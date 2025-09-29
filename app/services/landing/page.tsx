import { Metadata } from 'next';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Landing Page Design - High-Converting Landing Pages',
  description: 'Professional landing page design services. High-converting pages optimized for marketing campaigns, lead generation, and sales conversion.',
  keywords: 'landing page design, conversion optimization, lead generation pages, sales pages, marketing campaigns'
};

export default function LandingPage() {
  return (
    <ServicePageLayout
      title="Landing Pages"
      subtitle="High-converting landing pages designed specifically for your marketing campaigns"
      description="Specialized landing pages that turn visitors into customers. Each page is strategically designed with proven conversion principles to maximize your marketing campaign results."
      features={[
        {
          title: "Conversion-Focused Design",
          description: "Every element strategically placed to guide visitors toward your desired action."
        },
        {
          title: "A/B Testing Setup",
          description: "Multiple versions to test and optimize for highest conversion rates."
        },
        {
          title: "Mobile Optimization",
          description: "Perfect performance and appearance across all mobile devices."
        },
        {
          title: "Fast Loading Speed",
          description: "Optimized for speed to reduce bounce rates and improve user experience."
        },
        {
          title: "Lead Capture Forms",
          description: "Strategically designed forms that maximize lead generation without friction."
        },
        {
          title: "Analytics Integration",
          description: "Complete tracking setup to measure performance and ROI accurately."
        }
      ]}
      benefits={[
        "Increase conversion rates by 50-200%",
        "Reduce cost-per-lead from advertising",
        "Improve quality score for ad campaigns",
        "Generate more qualified leads",
        "Maximize return on marketing investment"
      ]}
      process={[
        {
          step: "1",
          title: "Campaign Analysis",
          description: "Review your marketing campaign goals, audience, and current performance."
        },
        {
          step: "2",
          title: "Strategy Development",
          description: "Create conversion strategy and user flow for maximum effectiveness."
        },
        {
          step: "3",
          title: "Page Design",
          description: "Design high-converting landing page focused on your specific goals."
        },
        {
          step: "4",
          title: "Testing & Launch",
          description: "Set up A/B tests and launch with proper tracking and analytics."
        },
        {
          step: "5",
          title: "Optimization",
          description: "Monitor performance and continuously optimize for better results."
        }
      ]}
      testimonial={{
        text: "Our landing page conversion rate jumped from 2.1% to 8.7% after Abhishek's redesign. The ROI improvement on our ad campaigns has been incredible - we're generating 3x more leads!",
        author: "Rachel Thompson",
        company: "Digital Course Academy"
      }}
      caseStudy={{
        title: "Online Course: 350% Conversion Improvement",
        challenge: "Online education company with low-converting landing page for their flagship course, resulting in high advertising costs.",
        solution: "Redesigned landing page with compelling headline, social proof, clear value proposition, and optimized form placement.",
        results: [
          "350% improvement in conversion rate",
          "60% reduction in cost-per-acquisition", 
          "280% increase in course enrollment revenue"
        ]
      }}
    />
  );
}
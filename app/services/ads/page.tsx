import { Metadata } from 'next';
import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Google & Meta Ads Management - PPC Advertising Services',
  description: 'Professional Google Ads and Meta advertising services. Maximize ROI with targeted PPC campaigns that convert. Expert campaign management and optimization.',
  keywords: 'Google Ads, Meta Ads, Facebook Ads, Instagram Ads, PPC management, paid advertising, campaign optimization'
};

export default function AdsPage() {
  return (
    <ServicePageLayout
      title="Google & Meta Ads"
      subtitle="Maximize ROI with targeted PPC campaigns that convert visitors into customers"
      description="Strategic pay-per-click advertising across Google and Meta platforms. I create and manage high-performance ad campaigns that deliver immediate results and consistent growth for your business."
      features={[
        {
          title: "Google Ads Management",
          description: "Search, Display, Shopping, and YouTube ad campaigns optimized for maximum conversions."
        },
        {
          title: "Meta Advertising",
          description: "Facebook and Instagram ads with precise targeting and compelling creative strategies."
        },
        {
          title: "Audience Research & Targeting",
          description: "Identify and target your ideal customers with advanced demographic and behavioral targeting."
        },
        {
          title: "Ad Creative Development",
          description: "Design compelling ad copy and visuals that capture attention and drive action."
        },
        {
          title: "Conversion Tracking",
          description: "Implement comprehensive tracking to measure and optimize campaign performance."
        },
        {
          title: "Performance Optimization",
          description: "Continuous monitoring and optimization to improve ROI and reduce cost-per-acquisition."
        }
      ]}
      benefits={[
        "Generate immediate traffic and leads",
        "Achieve 3-5x return on ad spend (ROAS)",
        "Precise audience targeting capabilities",
        "Real-time performance tracking and adjustments",
        "Scale successful campaigns for maximum growth"
      ]}
      process={[
        {
          step: "1",
          title: "Account Audit & Setup",
          description: "Review existing campaigns or set up new accounts with proper tracking and conversion goals."
        },
        {
          step: "2",
          title: "Strategy Development",
          description: "Create comprehensive advertising strategy based on your goals, budget, and target audience."
        },
        {
          step: "3",
          title: "Campaign Creation",
          description: "Build optimized campaigns with compelling ads, proper targeting, and strategic bidding."
        },
        {
          step: "4",
          title: "Launch & Monitor",
          description: "Launch campaigns and closely monitor performance, making real-time optimizations."
        },
        {
          step: "5",
          title: "Optimize & Scale",
          description: "Continuously improve performance and scale winning campaigns for maximum ROI."
        }
      ]}
      testimonial={{
        text: "Our Google Ads performance improved dramatically under Abhishek's management. Our cost-per-lead dropped by 60% while conversions increased by 240%. Best investment we've made!",
        author: "Michael Rodriguez",
        company: "GrowthTech Solutions"
      }}
      caseStudy={{
        title: "SaaS Company: 400% ROAS Achievement",
        challenge: "B2B SaaS company struggling with high cost-per-click and poor conversion rates from paid advertising.",
        solution: "Restructured Google Ads campaigns with improved targeting, ad copy optimization, and landing page alignment.",
        results: [
          "400% return on ad spend within 3 months",
          "65% reduction in cost-per-acquisition",
          "180% increase in qualified lead generation"
        ]
      }}
    />
  );
}
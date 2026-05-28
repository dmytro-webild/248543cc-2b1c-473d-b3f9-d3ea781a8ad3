"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Bot, Clock, Download, FileText, Gem, LayoutTemplate, MessageSquare, MousePointerClick, Share, ShieldCheck, Sparkles, Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="medium"
      sizing="large"
      background="aurora"
      cardStyle="gradient-radial"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Webild Resume AI"
          navItems={[
            { name: "Features", id: "#features" },
            { name: "Demo", id: "#demo" },
            { name: "Templates", id: "#templates" },
            { name: "How It Works", id: "#how-it-works" },
            { name: "Pricing", id: "#pricing" },
            { name: "Contact", id: "#contact" }
          ]}
          button={{
            text: "Sign Up",            href: "#contact"
          }}
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=bkswiw"
          logoAlt="futuristic AI logo neon"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Build a Job-Winning Resume with AI"
          description="Create stunning professional resumes in minutes using powerful AI technology. Our smart tools ensure your application stands out."
          background={{ variant: "sparkles-gradient" }}
          leftCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/anthropomorphic-robot-that-performs-regular-human-job_23-2151061701.jpg", imageAlt: "Animated cartoon AI assistant sitting near a hologram screen." },
            { imageSrc: "http://img.b2bpic.net/free-photo/face-recognition-personal-identification-collage_23-2150165583.jpg", imageAlt: "Floating resume preview card with neon accents." },
            { imageSrc: "http://img.b2bpic.net/free-photo/artificial-intelligence-brain-futuristic-data-center_23-2152029074.jpg", imageAlt: "Dynamic holographic UI panel with AI typing effects." }
          ]}
          rightCarouselItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/modern-smartphone-white-surface_187299-46938.jpg", imageAlt: "Floating resume preview card showing a professional layout." },
            { imageSrc: "http://img.b2bpic.net/free-photo/3d-render-low-poly-plexus-design-hi-tec-science-background_1048-13117.jpg", imageAlt: "Abstract 3D floating geometric shapes with glowing outlines." },
            { imageSrc: "http://img.b2bpic.net/free-photo/modern-particle-background-with-abstract-dots_1048-12011.jpg", imageAlt: "Abstract 3D floating circuit board elements with neon lines." },
            { imageSrc: "http://img.b2bpic.net/free-vector/global-network-futuristic-technology_53876-117947.jpg", imageAlt: "Dynamic floating data visualizations with glassmorphism effects." }
          ]}
          tag="Webild Resume AI"
          buttons={[
            { text: "Create Resume", href: "#how-it-works" },
            { text: "Watch Demo", href: "#demo" }
          ]}
          mediaAnimation="reveal-blur"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyFour
          features={[
            { id: "f1", title: "AI Resume Generator", author: "Smart Automation", description: "Generate a complete, professional resume in seconds using our advanced AI, tailored to your career goals.", tags: ["AI", "Speed"], imageSrc: "http://img.b2bpic.net/free-photo/top-view-messy-office-workspace-with-tablet_23-2150282033.jpg", imageAlt: "AI Resume Generator icon" },
            { id: "f2", title: "ATS Score Checker", author: "Application Ready", description: "Instantly check your resume's ATS compatibility and get actionable advice to pass applicant tracking systems.", tags: ["ATS", "Optimization"], imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151204997.jpg", imageAlt: "ATS Score Checker icon" },
            { id: "f3", title: "AI Resume Summary Writer", author: "Compelling Narratives", description: "Craft impactful and keyword-rich resume summaries that grab attention, generated by our intelligent AI.", tags: ["AI", "Content"], imageSrc: "http://img.b2bpic.net/free-photo/still-life-books-versus-technology_23-2150062924.jpg", imageAlt: "AI Resume Summary Writer icon" },
            { id: "f4", title: "Cover Letter Generator", author: "Perfect Companion", description: "Seamlessly generate personalized cover letters that complement your resume and target specific job applications.", tags: ["Cover Letter", "Personalization"], imageSrc: "http://img.b2bpic.net/free-vector/newspaper-article_24877-53029.jpg", imageAlt: "Cover Letter Generator icon" },
            { id: "f5", title: "Premium Resume Templates", author: "Stunning Designs", description: "Access a curated library of modern, professional, and visually impressive templates for every industry.", tags: ["Design", "Variety"], imageSrc: "http://img.b2bpic.net/free-vector/colorful-resume-template_23-2147818805.jpg", imageAlt: "Resume Templates icon" },
            { id: "f6", title: "One-Click PDF Export", author: "Instant Access", description: "Download your perfectly formatted resume as a high-quality PDF with a single click, ready for submission.", tags: ["Export", "Convenience"], imageSrc: "http://img.b2bpic.net/free-photo/paper-craft-art-yellow-arrow_53876-75082.jpg", imageAlt: "One-Click PDF Export icon" },
            { id: "f7", title: "LinkedIn Optimization", author: "Profile Boost", description: "Get AI-driven suggestions to optimize your LinkedIn profile, ensuring consistency and maximizing visibility.", tags: ["LinkedIn", "Networking"], imageSrc: "http://img.b2bpic.net/free-photo/intricate-3d-cross-with-bright-lights_23-2151004818.jpg", imageAlt: "LinkedIn Optimization icon" },
            { id: "f8", title: "Smart AI Suggestions", author: "Intelligent Guidance", description: "Receive real-time, context-aware AI suggestions to enhance content, formatting, and overall impact of your resume.", tags: ["AI", "Guidance"], imageSrc: "http://img.b2bpic.net/free-photo/artificial-intelligence-concept_23-2151977497.jpg", imageAlt: "Smart AI Suggestions icon" }
          ]}
          animationType="scale-rotate"
          title="Unlock Your Career Potential"
          description="Webild Resume AI offers a suite of powerful features designed to make your job search easier and more effective."
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="demo" data-section="demo">
        <SplitAbout
          title="Experience the Future of Resume Building"
          description="Our interactive platform combines cutting-edge AI with intuitive design, giving you full control and real-time insights."
          bulletPoints={[
            { title: "Interactive Live Preview", description: "See your changes instantly with a dynamic, real-time preview of your resume as you build it." },
            { title: "Drag-and-Drop Sections", description: "Effortlessly rearrange, add, or remove sections to customize your resume's layout to perfection." },
            { title: "Real-time AI Suggestions", description: "Get intelligent content and phrasing recommendations as you type, ensuring optimal impact." },
            { title: "Animated Dashboard Insights", description: "Visualize your resume's strengths, weaknesses, and ATS score with dynamic, easy-to-understand analytics." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/photovoltaics-factory-programmer-coding-app-pc_482257-123383.jpg"
          imageAlt="Interactive AI resume builder dashboard with animated charts and floating UI panels."
          mediaAnimation="reveal-blur"
          textboxLayout="default"
          useInvertedBackground={false}
          imagePosition="left"
        />
      </div>

      <div id="templates" data-section="templates">
        <ProductCardThree
          products={[
            { id: "t1", name: "Creative Professional", price: "Premium", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=grgkv5", imageAlt: "Creative resume template" },
            { id: "t2", name: "Corporate Classic", price: "Premium", imageSrc: "http://img.b2bpic.net/free-psd/artificial-intelligence-template-design_23-2151651507.jpg", imageAlt: "Corporate resume template" },
            { id: "t3", name: "Minimalist Modern", price: "Premium", imageSrc: "http://img.b2bpic.net/free-vector/minimalist-cv-template_23-2148575491.jpg", imageAlt: "Minimalist resume template" },
            { id: "t4", name: "Tech Innovator", price: "Premium", imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-expert-working-with-technology-neon-lights_23-2151645679.jpg", imageAlt: "Tech resume template" },
            { id: "t5", name: "Designer Portfolio", price: "Premium", imageSrc: "http://img.b2bpic.net/free-photo/working-from-home-ergonomic-workstation_23-2149204655.jpg", imageAlt: "Designer resume template" },
            { id: "t6", name: "Marketing Strategist", price: "Premium", imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-playing-poker-casino_23-2151831038.jpg", imageAlt: "Marketing resume template" }
          ]}
          carouselMode="buttons"
          gridVariant="bento-grid"
          animationType="scale-rotate"
          title="Explore Our Premium Template Gallery"
          description="Choose from a diverse collection of modern, animated resume templates, designed to make a lasting impression. From creative to corporate, find your perfect match."
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <SplitAbout
          title="Your Path to a Stellar Resume in 3 Simple Steps"
          description="Webild Resume AI streamlines the resume creation process, making it fast, fun, and incredibly effective."
          bulletPoints={[
            { icon: MessageSquare, title: "1. Enter Your Details", description: "Simply input your work experience, education, skills, and achievements into our intuitive builder." },
            { icon: Zap, title: "2. AI Creates Your Resume", description: "Our powerful AI instantly generates a tailored resume, optimizing content and format for impact." },
            { icon: Download, title: "3. Download & Apply", description: "Export your job-winning resume as a PDF and confidently apply to your dream positions." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/technology-hologram-illustrated_23-2151877744.jpg"
          imageAlt="Cartoon AI character explaining step 1: Enter Details."
          mediaAnimation="reveal-blur"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-choose-us" data-section="why-choose-us">
        <MetricCardThree
          metrics={[
            { id: "m1", icon: FileText, title: "ATS Friendly", value: "99%" },
            { id: "m2", icon: Clock, title: "Fast Creation", value: "Minutes" },
            { id: "m3", icon: Bot, title: "AI Powered", value: "Smart" },
            { id: "m4", icon: MousePointerClick, title: "Easy to Use", value: "Intuitive" },
            { id: "m5", icon: LayoutTemplate, title: "Modern Templates", value: "Stylish" },
            { id: "m6", icon: Share, title: "Instant Export", value: "Ready" }
          ]}
          animationType="depth-3d"
          title="Why Webild Resume AI is Your Best Choice"
          description="Discover the unmatched advantages that make our platform the leading AI resume builder for job seekers worldwide."
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          testimonials={[
            { id: "test1", name: "Sarah J.", handle: "@sarah_tech", testimonial: "Webild Resume AI is a game-changer! My resume landed me an interview within days. The AI suggestions were spot on, and the design is incredibly sleek.", imageSrc: "http://img.b2bpic.net/free-photo/cartoon-man-wearing-glasses_23-2151136887.jpg", imageAlt: "Sarah J. avatar", icon: Sparkles },
            { id: "test2", name: "Michael C.", handle: "@career_mike", testimonial: "I've never seen a resume builder this intuitive and powerful. The ATS checker alone is worth it. Highly recommend for anyone serious about their career.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-cartoon-style_23-2151133955.jpg", imageAlt: "Michael C. avatar", icon: Zap },
            { id: "test3", name: "Emily R.", handle: "@design_emily", testimonial: "The templates are stunning, and the glassmorphism effects add such a premium touch. My design portfolio resume looks incredible. Viral-worthy!", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-cartoon-woman-portrait_23-2151839669.jpg", imageAlt: "Emily R. avatar", icon: Award },
            { id: "test4", name: "David K.", handle: "@dev_david", testimonial: "As a developer, I appreciate efficiency. This AI resume builder delivered. Fast, effective, and truly futuristic. My profile looks investor-ready.", imageSrc: "http://img.b2bpic.net/free-photo/young-boy-with-leather-jacket-standing-bright-circular-light-pattern_181624-57047.jpg", imageAlt: "David K. avatar", icon: ShieldCheck },
            { id: "test5", name: "Olivia P.", handle: "@marketing_olivia", testimonial: "From zero to job-ready in under an hour! The AI assistant characters are a brilliant touch. It feels like a top Silicon Valley product.", imageSrc: "http://img.b2bpic.net/free-photo/view-3d-practicing-lawyer_23-2151023399.jpg", imageAlt: "Olivia P. avatar", icon: Star }
          ]}
          animationType="scale-rotate"
          title="What Our Users Are Saying"
          description="Hear from professionals who transformed their job search with Webild Resume AI and landed their dream roles."
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          topMarqueeDirection="left"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          plans={[
            { id: "free", badge: "Starter", badgeIcon: Gem, price: "Free", subtitle: "Basic features to get started", buttons: [{ text: "Get Started Free", href: "#contact" }], features: ["1 Resume Creation", "Basic Templates", "Standard PDF Export", "Limited AI Suggestions"] },
            { id: "pro", badge: "Popular", badgeIcon: Sparkles, price: "$19/month", subtitle: "Unlock powerful AI features", buttons: [{ text: "Go Pro Now", href: "#contact" }], features: ["5 Resume Creations", "All Premium Templates", "ATS Score Checker", "Advanced AI Suggestions", "AI Summary Writer", "Priority Support"] },
            { id: "premium", badge: "Ultimate", badgeIcon: Zap, price: "$49/month", subtitle: "Maximum advantage for job seekers", buttons: [{ text: "Get Premium", href: "#contact" }], features: ["Unlimited Resumes", "All Features Included", "Cover Letter Generator", "LinkedIn Optimization", "Dedicated Account Manager", "Future Feature Access"] }
          ]}
          animationType="scale-rotate"
          title="Flexible Plans to Boost Your Career"
          description="Choose the perfect plan that fits your needs and budget, designed to give you an unfair advantage in the job market."
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get in Touch"
          title="Ready to Build Your Future?"
          description="Join Webild Resume AI today and transform your job application process with smart AI tools. We're here to help you succeed!"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Start Free Trial"
          termsText="By clicking Start Free Trial you're confirming that you agree with our Terms and Conditions."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            { title: "Product", items: [{ label: "AI Resume Builder", href: "#hero" }, { label: "ATS Checker", href: "#features" }, { label: "Templates", href: "#templates" }, { label: "Pricing", href: "#pricing" }] },
            { title: "Company", items: [{ label: "About Us", href: "#demo" }, { label: "Why Choose Us", href: "#why-choose-us" }, { label: "Testimonials", href: "#testimonials" }, { label: "Contact", href: "#contact" }] },
            { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }, { label: "Cookie Policy", href: "#" }] }
          ]}
          logoText="Webild Resume AI"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=bkswiw"
          copyrightText="© 2024 Webild Resume AI. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}

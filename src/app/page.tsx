"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import TeamCardSix from "@/components/sections/team/TeamCardSix";
import TeamCardOne from "@/components/sections/team/TeamCardOne";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Leaf, TreePine } from "lucide-react";

export default function LandscapingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="large"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            brandName="MOSES JOSEPH SIKILE "
            navItems={[
              { name: "Services", id: "services" },
              { name: "About", id: "about" },
              { name: "Team", id: "team" },
              { name: "Testimonials", id: "testimonials" },
              { name: "Contact", id: "contact" },
            ]}
            button={{ text: "Call Now", href: "#contact" }}
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboard
            tag="Our History"
            tagIcon={Leaf}
            title="Since 1984: A Legacy of Education"
            description="Founded in Narsapur by M.J. Sikile, we started with 424 students and have grown into a premier CBSE institution. We are dedicated to providing quality, modern education to our rural community."
            background={{ variant: "plain" }}
            buttons={[{ text: "Explore Our Journey", href: "#about" }]}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777091336857-f2t9egwj.avif"
            imageAlt="School establishment history"
          />
        </div>

        <div id="about" data-section="about">
          <TestimonialAboutCard
            tag="MOTO : EDUCATION IN PURSIT OF EXCELLENCE"
            tagIcon={Leaf}
            tagAnimation="slide-up"
            title="OUR VISION :  "
            description="UMA GRACE SIKILE , LEAD DESIGNER"
            subdescription="Founded in 1971"
            icon={TreePine}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777091798986-enqio2sh.png"
            mediaAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>

        <div id="services" data-section="services">
          <FeatureCardNineteen
            tag=""
            tagIcon={Leaf}
            title="QUALITY EDUCATION "
            description=""
            buttonAnimation="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            imageContainerClassName="!rotate-0 !aspect-square"
            features={[
              {
                tag: "WITH 200+ STAFF ",                title: "",                subtitle: "HOSTEL FOR girls & boys ",                description: "NO REGRETMENT AFTER JOINING IN OUR SCHOOL ",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777092181201-aioq0d2g.jpg",                imageAlt: "Landscape design"},
              {
                tag: "",                title: "OUR FOUNDER",                subtitle: "",                description: "MOSES JOSEPH SIKILE ",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777092329972-forka0gf.jpg",                imageAlt: "Hardscape installation"},
              {
                tag: "",                title: "CIRRCULAR ACTIVITIES ",                subtitle: "GROUND PROVIDANCE ",                description: "Keep your property looking pristine year-round with our professional maintenance plans.",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777092741837-ydp9ho55.jpg",                imageAlt: "Lawn maintenance"},
              {
                tag: "",                title: "",                subtitle: "HIGENIC MAINTANANCE ",                description: "PLACE FOR CYCLE PARKING AND BIKES ",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777092949894-j56utp99.jpg",                imageAlt: "Irrigation system"},
            ]}
          />
        </div>

        <div id="why-us" data-section="why-us">
          <TeamCardSix
            title="WE GIVE YHE BEST EXPERIANCE IN STUDY "
            description="No.1 school in NARSAPUR."
            textboxLayout="default"
            useInvertedBackground={false}
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            members={[
              {
                id: "1",                name: "B-BLOCK ",                role: "",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777093151210-5adr1767.jpg",                imageAlt: "Expert craftsmanship"},
              {
                id: "2",                name: "F-BLOCK ",                role: "",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777093198160-9yms5b6q.jpg",                imageAlt: "Eco-friendly landscaping"},
              {
                id: "3",                name: "A-BLOCK ",                role: "",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cpka4CCuzQnfLl084AWAssH1L0/uploaded-1777093439079-qsa5svdp.jpg",                imageAlt: "Full-service care"},
            ]}
          />
        </div>

        <div id="team" data-section="team">
          <TeamCardOne
            tag=""
            title=""
            description=""
            textboxLayout="default"
            useInvertedBackground={false}
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            members={[
              {
                id: "1",                name: "James Carter",                role: "Lead Designer",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-11.jpg?_wi=1",                imageAlt: "James Carter"},
              {
                id: "2",                name: "Maria Silva",                role: "Horticulturist",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-10.jpg?_wi=1",                imageAlt: "Maria Silva"},
              {
                id: "3",                name: "Ryan Mitchell",                role: "Project Manager",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-9.jpg?_wi=1",                imageAlt: "Ryan Mitchell"},
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardTwelve
            cardTag="Trusted by Homeowners"
            cardTagIcon={Leaf}
            cardTitle="Over 500 happy clients trust GreenScape to transform and maintain their outdoor spaces."
            buttons={[{ text: "Contact Now", href: "#contact" }]}
            buttonAnimation="slide-up"
            cardAnimation="slide-up"
            useInvertedBackground={false}
            testimonials={[
              {
                id: "1",                name: "Sarah M.",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-10.jpg?_wi=2",                imageAlt: "Sarah M."},
              {
                id: "2",                name: "David K.",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-11.jpg?_wi=2",                imageAlt: "David K."},
              {
                id: "3",                name: "Emily R.",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-4.jpg?_wi=2",                imageAlt: "Emily R."},
              {
                id: "4",                name: "Ryan M.",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/img-9.jpg?_wi=2",                imageAlt: "Ryan M."},
            ]}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqDouble
            tag="FAQ"
            title="Frequently Asked Questions"
            description="Everything you need to know about our landscaping services."
            textboxLayout="default"
            useInvertedBackground={false}
            faqsAnimation="slide-up"
            faqs={[
              {
                id: "1",                title: "How long does a typical landscaping project take?",                content: "Most residential projects take 1-3 weeks depending on scope. We'll provide a detailed timeline during your consultation so you know exactly what to expect."},
              {
                id: "2",                title: "Do you offer free consultations?",                content: "Yes! We offer complimentary on-site consultations where we assess your property, discuss your vision, and provide a detailed estimate — no obligation."},
              {
                id: "3",                title: "What areas do you serve?",                content: "We serve the greater metropolitan area and surrounding suburbs within a 50-mile radius. Contact us to confirm service availability in your location."},
              {
                id: "4",                title: "Do you provide ongoing maintenance?",                content: "Absolutely. We offer weekly, bi-weekly, and monthly maintenance plans that include mowing, trimming, fertilization, and seasonal cleanups."},
              {
                id: "5",                title: "Are your practices eco-friendly?",                content: "Yes, sustainability is core to our approach. We use native plants, organic fertilizers, smart irrigation, and environmentally responsible methods whenever possible."},
              {
                id: "6",                title: "Do you handle permits and HOA approvals?",                content: "We handle all necessary permits and can work directly with your HOA to ensure your project meets community guidelines and gets approved smoothly."},
            ]}
          />
        </div>

        <div id="contact" data-section="contact" className="relative overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <video
              src="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/landscaping/bg-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/70" />
          </div>
          <ContactSplitForm
            title="Get Your Free Estimate"
            description="Tell us about your project and we'll get back to you within 24 hours."
            useInvertedBackground={false}
            buttonText="Send Message"
            inputs={[
              { name: "name", type: "text", placeholder: "Full Name", required: true },
              { name: "email", type: "email", placeholder: "Email Address", required: true },
              { name: "phone", type: "tel", placeholder: "Phone Number" },
            ]}
            multiSelect={{
              name: "service",              label: "Select a Service",              options: ["Landscape Design", "Hardscape & Softscape", "Lawn & Garden Care", "Smart Irrigation"],
            }}
            textarea={{ name: "message", placeholder: "Tell us about your project...", rows: 4, required: true }}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterSimple
            columns={[
              {
                title: "Services",                items: [
                  { label: "Landscape Design", href: "#services" },
                  { label: "Hardscape & Softscape", href: "#services" },
                  { label: "Lawn & Garden Care", href: "#services" },
                  { label: "Smart Irrigation", href: "#services" },
                ],
              },
              {
                title: "Company",                items: [
                  { label: "About", href: "#about" },
                  { label: "Team", href: "#team" },
                  { label: "Testimonials", href: "#testimonials" },
                  { label: "FAQ", href: "#faq" },
                ],
              },
              {
                title: "Contact",                items: [
                  { label: "(555) 123-4567", href: "tel:5551234567" },
                  { label: "hello@greenscape.com", href: "mailto:hello@greenscape.com" },
                  { label: "Los Angeles, CA" },
                ],
              },
            ]}
            bottomLeftText=""
            bottomRightText="All rights reserved"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

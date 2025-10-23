"use client";

import { HeroScreenMockup03 } from "@/components/marketing/header-section/hero-screen-mockup-03";
import { FeaturesIconsAndImage02 } from "@/components/marketing/features/features-icons-and-image-02";
import { FeaturesAlternatingLayout01 } from "@/components/marketing/features/features-alternating-layout-01";
import { FAQAccordion01 } from "@/components/marketing/faq/faq-accordion-01";
import { CTACardHorizontalBrand } from "@/components/marketing/cta/cta-card-horizontal-brand";
import { FooterLarge02Brand } from "@/components/marketing/footers/footer-large-02-brand";

export default function ServicesPage() {
    return (
        <div>
            <HeroScreenMockup03 />
            <FeaturesIconsAndImage02 />
            <FeaturesAlternatingLayout01 />
            <FAQAccordion01 />
            <CTACardHorizontalBrand />
            <FooterLarge02Brand />
        </div>
    );
}

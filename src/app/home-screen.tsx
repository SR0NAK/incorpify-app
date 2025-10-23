"use client";

import { PlayCircle } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { SocialProofFullWidthBrand } from "@/components/marketing/social-proof/social-proof-full-width-brand";
import { FeaturesAlternatingLayout02 } from "@/components/marketing/features/features-alternating-layout-02";
import { TeamSectionImageGlass04 } from "@/components/marketing/team-sections/team-section-image-glass-04";
import { FAQAccordion01 } from "@/components/marketing/faq/faq-accordion-01";
import { CTACardHorizontalBrand } from "@/components/marketing/cta/cta-card-horizontal-brand";
import { FooterLarge02Brand } from "@/components/marketing/footers/footer-large-02-brand";

export const HomeScreen = () => {
    return (
        <div className="relative overflow-hidden bg-secondary">
            {/* Background pattern */}
            <img
                alt="Grid of dots"
                aria-hidden="true"
                loading="lazy"
                src="https://www.untitledui.com/patterns/light/grid-sm-desktop.svg"
                className="pointer-events-none absolute top-0 left-1/2 z-0 hidden max-w-none -translate-x-1/2 md:block dark:brightness-[0.2]"
            />
            <img
                alt="Grid of dots"
                aria-hidden="true"
                loading="lazy"
                src="https://www.untitledui.com/patterns/light/grid-sm-mobile.svg"
                className="pointer-events-none absolute top-0 left-1/2 z-0 max-w-none -translate-x-1/2 md:hidden dark:brightness-[0.2]"
            />

            <section className="relative py-16 md:py-24">
                <div className="mx-auto w-full max-w-container px-4 md:px-8">
                    <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
                        <h1 className="text-display-md font-semibold text-primary md:text-display-lg lg:text-display-xl">Beautiful banking to grow smarter</h1>
                        <p className="mt-4 max-w-3xl text-lg text-balance text-tertiary md:mt-6 md:text-xl">
                            Powerful, self-serve product and growth analytics to help you budget, forecast, and be smarter with your money. Trusted by over
                            4,000 startups.
                        </p>
                        <div className="mt-8 flex w-full flex-col-reverse items-stretch gap-3 sm:w-auto sm:flex-row sm:items-start md:mt-12">
                            <Button iconLeading={PlayCircle} color="secondary" size="xl">
                                Demo
                            </Button>
                            <Button size="xl">Sign up</Button>
                        </div>
                    </div>
                </div>

                <div className="mx-auto mt-16 w-full max-w-container px-4 md:px-8">
                    <div className="mx-auto w-full max-w-3xl">
                        {/* Light mode image (hidden in dark mode) */}
                        <img
                            alt="Dashboard mockup showing application interface"
                            src="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                            className="mx-auto aspect-3/2 w-full rounded object-cover object-top shadow-xl ring-4 ring-screen-mockup-border md:rounded-xl md:shadow-3xl dark:hidden"
                        />
                        {/* Dark mode image (hidden in light mode) */}
                        <img
                            alt="Dashboard mockup showing application interface"
                            src="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                            className="mx-auto aspect-3/2 w-full rounded object-cover object-top shadow-xl ring-4 ring-screen-mockup-border not-dark:hidden md:rounded-xl md:shadow-3xl"
                        />
                    </div>
                </div>
            </section>

            {/* Get Started Button Section */}
            <div className="bg-secondary py-16 md:py-24">
                <div className="mx-auto w-full max-w-container px-4 md:px-8">
                    <div className="flex justify-center">
                        <Button size="xl" color="primary">
                            Get Started
                        </Button>
                    </div>
                </div>
            </div>

            {/* Social Proof Section */}
            <SocialProofFullWidthBrand />

            {/* Features Section */}
            <FeaturesAlternatingLayout02 />

            {/* Features Section 2 */}
            <FeaturesAlternatingLayout02 />

            {/* Features Section 3 */}
            <FeaturesAlternatingLayout02 />

            {/* Team Section */}
            <TeamSectionImageGlass04 />

            {/* FAQ Section */}
            <FAQAccordion01 />

            {/* CTA Section */}
            <CTACardHorizontalBrand />

            {/* Footer */}
            <FooterLarge02Brand />
        </div>
    );
};

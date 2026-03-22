"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Flame, Heart, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "home",
          href: "#home",
        },
        {
          name: "Menu",
          id: "products",
          href: "#products",
        },
        {
          name: "About",
          id: "about",
          href: "#about",
        },
        {
          name: "Testimonials",
          id: "testimonials",
          href: "#testimonials",
        },
        {
          name: "Contact",
          id: "contact",
          href: "#contact",
        },
      ]}
      button={{
        text: "Order Online",
        href: "#contact",
      }}
      brandName="Sweet Delights Bakery"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCarouselLogo
      logoText="Sweet Delights"
      description="Handcrafted pastries, fresh breads, and custom cakes for every occasion. Taste the joy in every bite."
      buttons={[
        {
          text: "View Menu",
          href: "#products",
        },
        {
          text: "Order Online",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dorw4p",
          imageAlt: "Freshly baked croissants",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0yc7hk",
          imageAlt: "Beautifully decorated cake",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=4vzrsf",
          imageAlt: "Rustic sourdough bread loaf",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=9mfxwb",
          imageAlt: "Assorted macarons and pastries",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3cyt0y",
          imageAlt: "Barista preparing coffee in a cozy bakery",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7ib7ne",
          imageAlt: "Variety of baked goods on a rustic table",
        },
      ]}
      autoplayDelay={4000}
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Our Passion for Perfection"
      metrics={[
        {
          icon: Flame,
          label: "Years Baking",
          value: "20+",
        },
        {
          icon: Heart,
          label: "Happy Customers",
          value: "5000+",
        },
        {
          icon: Star,
          label: "Fresh Daily",
          value: "100+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Finest Ingredients",
          description: "We source high-quality, fresh, and local ingredients to ensure superior taste and ethical practices in every bake.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=cu0s6n",
          imageAlt: "Fresh baking ingredients",
        },
        {
          id: 2,
          title: "Artisanal Techniques",
          description: "Our bakers combine traditional methods with modern creativity, perfecting each recipe for exquisite texture and flavor.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8bc3l2",
          imageAlt: "Baker kneading dough",
        },
        {
          id: 3,
          title: "Custom Creations",
          description: "Bring your vision to life with our custom cake and pastry services, designed to make your special occasions unforgettable.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7938pi",
          imageAlt: "Custom decorated cake",
        },
      ]}
      title="Crafted with Care"
      description="Every item from our bakery is made with the finest ingredients and a touch of love, ensuring deliciousness in every bite."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Croissant",
          price: "$3.50",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=anzcyu",
          imageAlt: "Golden flaky croissant",
        },
        {
          id: "p2",
          name: "Artisan Sourdough",
          price: "$7.00",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=qgg90f",
          imageAlt: "Crusty sourdough bread",
        },
        {
          id: "p3",
          name: "Chocolate Fudge Cake",
          price: "$45.00",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=s3vomy",
          imageAlt: "Rich chocolate fudge cake",
        },
        {
          id: "p4",
          name: "Seasonal Fruit Tart",
          price: "$28.00",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nzimz1",
          imageAlt: "Fresh fruit tart with berries",
        },
      ]}
      title="Our Delectable Menu"
      description="Explore our wide range of freshly baked goods, from sweet treats to savory delights. Each item is a masterpiece of flavor."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "December 2023",
          title: "Absolutely Delicious!",
          quote: "Sweet Delights Bakery made the most incredible wedding cake for us. It was not only stunning but tasted divine. Our guests raved about it!",
          tag: "Wedding Cake",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=71oiyl",
          avatarAlt: "Sarah J. avatar",
        },
        {
          id: "t2",
          name: "Michael C.",
          date: "November 2023",
          title: "Best Sourdough in Town",
          quote: "I'm a regular here for their sourdough bread. It's perfectly crusty on the outside and soft on the inside. A true artisan's touch!",
          tag: "Daily Bread",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tzywnf",
          avatarAlt: "Michael C. avatar",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "January 2024",
          title: "Fantastic Pastries",
          quote: "Their croissants are heavenly, and the fruit tarts are always fresh and vibrant. Sweet Delights never disappoints!",
          tag: "Pastries",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=gelh66",
          avatarAlt: "Emily R. avatar",
        },
        {
          id: "t4",
          name: "David K.",
          date: "February 2024",
          title: "My Go-To for Treats",
          quote: "From custom birthday cakes to a simple morning coffee and muffin, this bakery is my favorite spot. Friendly staff and amazing quality.",
          tag: "Coffee & Treats",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0fi0hz",
          avatarAlt: "David K. avatar",
        },
      ]}
      title="What Our Customers Say"
      description="Hear from those who have experienced the Sweet Delights difference firsthand."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "Do you offer gluten-free options?",
          content: "Yes, we have a selection of delicious gluten-free breads and pastries available daily. Please ask our staff for today's special gluten-free items.",
        },
        {
          id: "faq2",
          title: "Can I place a custom cake order?",
          content: "Absolutely! We specialize in custom cakes for all occasions. Please contact us at least one week in advance to discuss your design and flavor preferences.",
        },
        {
          id: "faq3",
          title: "Do you deliver?",
          content: "We offer local delivery services within a 10-mile radius for orders over $50. A delivery fee applies. Please check our website or call for more details.",
        },
        {
          id: "faq4",
          title: "What are your operating hours?",
          content: "We are open Monday to Saturday from 7:00 AM to 6:00 PM, and Sunday from 8:00 AM to 4:00 PM.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Find answers to the most common questions about our products, services, and ordering process."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Craving Something Special?"
      description="Contact us today for custom orders, catering inquiries, or just to say hello! We'd love to hear from you."
      buttons={[
        {
          text: "Send Us a Message",
          href: "mailto:info@sweetdelights.com",
        },
        {
          text: "Call Us",
          href: "tel:+1234567890",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Menu",
              href: "#products",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Our Products",
          items: [
            {
              label: "Breads",
              href: "#products",
            },
            {
              label: "Pastries",
              href: "#products",
            },
            {
              label: "Cakes",
              href: "#products",
            },
            {
              label: "Seasonal Specials",
              href: "#products",
            },
          ],
        },
        {
          title: "Contact Info",
          items: [
            {
              label: "Email: info@sweetdelights.com",
              href: "mailto:info@sweetdelights.com",
            },
            {
              label: "Phone: +1 (234) 567-890",
              href: "tel:+1234567890",
            },
            {
              label: "Address: 123 Bakery Lane, Sweetville",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2023 Sweet Delights Bakery. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

"use client";

import data from "@/lib/data";
import NewsletterForm from "../NewsletterForm";
import FooterLinkList from "./FooterLinkList";
import FooterSocialIcons from "./FooterSocialIcons";
import UpperSvg from "./UpperSvg";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grid-contain mt-54 lg:mt-64 px-margin-1 lg:px-100">
      <UpperSvg className="w-full h-auto mb-48" />
      <section className="justify-between gap-y-24 flex-col md:flex-row border-b border-offblack/8 flex items-center pb-25 mb-48">
        <div className="lg:w-auto w-full">
          <h3 className="text-20">Stay in the loop</h3>
          <p className="text-14 opacity-48 mt-8">
            Subscribe for the latest news & updates
          </p>
        </div>
        <NewsletterForm {...data.footer} />
      </section>
      <section className="grid pb-63 gap-y-41 lg:gap-x-16 items-start grid-cols-2 md:grid-cols-5 lg:grid-cols-6 gap-11">
        {data.footer.linkGroups.map((linkGroup) => (
          <FooterLinkList
            key={linkGroup.heading}
            heading={linkGroup.heading}
            links={linkGroup.links}
          />
        ))}
        <FooterSocialIcons />
      </section>
      <section className="text-12-mono opacity-50 mb-48 flex flex-col lg:flex-row gap-y-24 justify-between lg:items-center uppercase font-mono">
        <div>© {year} Provable. All rights reserved.</div>
        <ul className="flex gap-16 lg:gap-32 flex-wrap items-center">
          {data.footer.legalLinks.map((link) => (
            <li className="whitespace-nowrap" key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </section>
      <img
        src="/branding/logo_gradient.svg"
        className="w-full mb-37 h-auto"
        alt="Logo"
      />
    </footer>
  );
}

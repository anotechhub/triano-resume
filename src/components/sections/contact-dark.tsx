"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ContactDark() {
  return (
    <Section id="contact" className="bg-dark-lighter">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content - Caption */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-ink-2 text-sm mb-3">Get In Touch</p>
              <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
                Let&apos;s <span className="text-lime">Connect</span>
              </h2>
              <p className="text-ink-2 leading-relaxed mb-6">
                Planning a data or AI platform, a proof of concept, or a talk for your campus or community? Email is the fastest way to reach me.
              </p>

              <p className="text-ink-2 leading-relaxed">
                I also share data and AI learning content as AnoTechHub, and I am always glad to talk with students and fellow statisticians.
              </p>
            </motion.div>

            {/* Right Content - Contact Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex min-w-0 flex-col gap-4"
            >
              {/* Email */}
              <a
                href="mailto:trianonurhikmat03@gmail.com"
                className="group flex items-center gap-4 px-6 py-4 rounded-2xl bg-dark-card border border-line hover:border-lime/50 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-lime/10 flex items-center justify-center group-hover:bg-lime/20 transition-all flex-shrink-0">
                  <Mail className="w-6 h-6 text-lime" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <p className="text-ink-2 text-xs mb-1">Email</p>
                  <p className="text-navy font-medium truncate">trianonurhikmat03@gmail.com</p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/trianonurhikmat/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 px-6 py-4 rounded-2xl bg-dark-card border border-line hover:border-lime/50 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-lime/10 flex items-center justify-center group-hover:bg-lime/20 transition-all flex-shrink-0">
                  <Linkedin className="w-6 h-6 text-lime" />
                </div>
                <div className="text-left">
                  <p className="text-ink-2 text-xs mb-1">LinkedIn</p>
                  <p className="text-navy font-medium">trianonurhikmat</p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/anotechhub/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 px-6 py-4 rounded-2xl bg-dark-card border border-line hover:border-lime/50 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-lime/10 flex items-center justify-center group-hover:bg-lime/20 transition-all flex-shrink-0">
                  <Instagram className="w-6 h-6 text-lime" />
                </div>
                <div className="text-left">
                  <p className="text-ink-2 text-xs mb-1">Instagram</p>
                  <p className="text-navy font-medium">@anotechhub</p>
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

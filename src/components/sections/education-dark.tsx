"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const education = {
  degree: "Bachelor of Statistics (S.Stat.)",
  institution: "Universitas Islam Indonesia, Yogyakarta",
  period: "Aug 2014 - Sep 2018",
  thesis:
    "Implementation of Deep Learning for Image Classification Using Convolutional Neural Network Algorithm on Image Golek Puppet",
  note: "Presenter, 4th International Workshop on Big Data Analytics, Universiti Teknologi Malaysia (2018)",
};

// Years intentionally omitted: the CV does not list them (antislop R-17).
const certifications = [
  "Professional Data Engineer",
  "Professional Machine Learning Engineer",
  "Professional Database Engineer",
  "Professional Cloud Architect",
];

export function EducationDark() {
  return (
    <Section id="education" className="bg-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-ink-2 text-sm mb-3">Education & Certifications</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy">
              Academic & Professional <span className="text-lime">Credentials</span>
            </h2>
          </div>

          <div className="grid max-w-5xl mx-auto grid-cols-1 overflow-hidden rounded-3xl border border-line bg-dark-card lg:grid-cols-[1.2fr_1fr]">
            {/* Education */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint">
                  <GraduationCap className="h-6 w-6 text-lime" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-navy">Education</h3>
              </div>
              <p className="text-xl font-bold text-navy">{education.degree}</p>
              <p className="mt-1 text-sm font-semibold text-lime">{education.institution}</p>
              <p className="text-sm text-ink-2">{education.period}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                <span className="font-semibold text-navy">Thesis: </span>
                {education.thesis}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{education.note}</p>
            </div>

            {/* Certifications */}
            <div className="border-t border-line p-6 md:p-8 lg:border-l lg:border-t-0">
              <div className="flex items-center gap-3 mb-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint">
                  <Award className="h-6 w-6 text-lime" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-navy">Google Cloud Certifications</h3>
              </div>
              <ul className="divide-y divide-line">
                {certifications.map((cert) => (
                  <li key={cert} className="py-3 text-[15px] font-semibold text-navy first:pt-0 last:pb-0">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

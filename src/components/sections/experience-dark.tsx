"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const experiences = [
  {
    period: "Mar 2026 – Present",
    current: true,
    title: "Data & AI Solutions",
    company: "Cloudera Indonesia",
    description:
      "I help enterprise customers evaluate and adopt data and AI, from the first architecture discussion to a working proof of concept. I guide discovery, demonstrations, and proof-of-concept work, and design data and AI architectures that fit enterprise requirements across analytics, governance, machine learning, and generative AI, on-premises, in the cloud, and in hybrid setups.",
  },
  {
    period: "Apr 2022 – Jan 2026",
    current: false,
    title: "Manager, Data Analytics and BI",
    company: "PT. Datalabs",
    description:
      "As Data Analytics and Business Intelligence Manager, I lead a team of analysts, developing data-driven strategies to optimize business operations and inform decision-making. I oversee the development, implementation, and maintenance of data infrastructure and BI solutions, ensuring data quality, integrity, and accessibility across the organization. My focus is on leveraging data to unlock insights, improve processes, and drive strategic growth.",
  },
  {
    period: "Oct 2018 – Mar 2022",
    current: false,
    title: "Data Scientist",
    company: "PT. Datalabs",
    description:
      "Responsible for building a machine learning model that would have an immediate and massive impact on the business of the customer. Collaborated with other data scientists and data engineers to build an ecosystem of machine learning.",
  },
];

export function ExperienceDark() {
  return (
    <Section id="experience" className="bg-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-ink-2 text-sm mb-3">My Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold text-navy">
            Professional <span className="text-lime">Experience</span>
          </h2>
        </motion.div>

        <ol className="max-w-5xl mx-auto border-t border-line">
          {experiences.map((exp, index) => (
            <motion.li
              key={exp.period}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="grid gap-3 border-b border-line py-8 md:grid-cols-[240px_1fr] md:gap-10"
            >
              <div>
                <p className="text-lime text-lg font-bold tabular-nums">{exp.period}</p>
                {exp.current && (
                  <span className="mt-2 inline-block rounded-md bg-navy px-2.5 py-1 text-xs font-semibold text-white">
                    Current role
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-navy">{exp.title}</h3>
                <p className="mt-1 text-base font-semibold text-ink-2">{exp.company}</p>
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-2">
                  {exp.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* TODO: restore a "Download CV" link once a CV that includes Cloudera is in public/ */}
      </Container>
    </Section>
  );
}

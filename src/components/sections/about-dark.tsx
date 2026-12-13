"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const services = [
  "MLOps & AI Platform Engineering",
  "Data Engineering & ETL Pipelines",
  "GenAI Solutions (Gemini on Vertex AI)",
  "Cloud Architecture (GCP & AWS)",
];

// Countable from the CV: first job Oct 2018, ten projects listed, four GCP Professional certificates.
const facts = [
  { value: "2018", label: "Working in data & AI since" },
  { value: "10", label: "Client projects delivered" },
  { value: "4", label: "Google Cloud Professional certifications" },
];

export function AboutDark() {
  return (
    <Section id="about" className="bg-dark-lighter">
      <Container>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-ink-2 text-sm mb-3">About Me</p>
            <h2 className="text-4xl md:text-5xl font-bold text-navy">
              Statistician by Training,
              <br />
              <span className="text-lime">Data & AI</span> by Practice
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-ink-2 leading-relaxed mb-5">
                Data & AI Solutions at Cloudera Indonesia, helping enterprises
                adopt data and AI. Before that, more than seven years at Datalabs,
                first as a Data Scientist and then leading the Data Analytics and BI
                team, working on data engineering, MLOps, and generative AI on GCP
                (Vertex AI, BigQuery) and AWS (SageMaker, Redshift).
              </p>

              <p className="text-ink-2 leading-relaxed mb-6">
                My teams built data warehouses, credit and risk models, and Gemini
                based monitoring systems for clients such as Otoritas Jasa Keuangan,
                PT Pegadaian, and Bank BTPNS. I studied statistics at Universitas
                Islam Indonesia, and I still start every project from the data.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-lime mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-ink text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto w-full max-w-[300px]"
            >
              <div className="overflow-hidden rounded-3xl border border-line bg-teal pt-8 px-5">
                <Image
                  src="/triano-cutout.webp"
                  alt="Triano Nurhikmat"
                  width={1086}
                  height={1448}
                  sizes="300px"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>

          <dl className="mt-10 grid grid-cols-1 divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {facts.map((fact) => (
              <div key={fact.label} className="px-0 py-5 sm:px-8 sm:py-6 sm:first:pl-0 sm:last:pr-0">
                <dd className="text-4xl font-bold text-navy tabular-nums">{fact.value}</dd>
                <dt className="mt-1 text-sm text-ink-2">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}

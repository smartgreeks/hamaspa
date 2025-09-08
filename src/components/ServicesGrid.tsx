"use client"

import { motion } from "framer-motion"
import { Flower, Heart, Star } from "lucide-react"
import Link from "next/link"
import business from "@/data/business.json"

const iconMap = {
  "Θεραπευτικό Μασάζ": Flower,
  "Πρόσωπο Anti-Aging": Heart,
  "Body Scrub & Wrap": Star,
}

// Function to create URL-friendly service IDs
function createServiceId(serviceName: string): string {
  return serviceName
    .toLowerCase()
    .replace(/[άα]/g, 'a')
    .replace(/[έε]/g, 'e')
    .replace(/[ήη]/g, 'i')
    .replace(/[ίι]/g, 'i')
    .replace(/[όο]/g, 'o')
    .replace(/[ύυ]/g, 'u')
    .replace(/[ώω]/g, 'o')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
}

export function ServicesGrid() {
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Οι Υπηρεσίες Μας</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ανακαλύψτε τις premium θεραπείες spa που προσφέρουμε για την απόλυτη ανανέωση.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {business.services.map((service, index) => {
            const Icon = iconMap[service.name as keyof typeof iconMap] || Flower
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-card rounded-lg p-6 shadow-sm border hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <Icon className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{service.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{service.priceFrom}</span>
                  <Link 
                    href={`/services#${createServiceId(service.name)}`}
                    className="text-primary hover:underline"
                  >
                    Μάθετε περισσότερα
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

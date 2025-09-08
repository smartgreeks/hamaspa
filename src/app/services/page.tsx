import Image from "next/image"
import { Flower, Heart, Star, Clock, Euro } from "lucide-react"
import business from "@/data/business.json"

export const metadata = {
  title: "Υπηρεσίες - " + business.brandName,
  description: "Ανακαλύψτε τις premium θεραπείες spa που προσφέρουμε για απόλυτη ανανέωση και ευεξία.",
}

const iconMap = {
  "Θεραπευτικό Μασάζ": Flower,
  "Πρόσωπο Anti-Aging": Heart,
  "Body Scrub & Wrap": Star,
}

const extendedServices = [
  {
    id: "therapeftiko-masaz",
    name: "Θεραπευτικό Μασάζ",
    desc: "Βαθύ ιστικό μασάζ για ανακούφιση από άγχος και μυϊκές εντάσεις. Χρησιμοποιούμε ειδικές τεχνικές που στοχεύουν σε συγκεκριμένες περιοχές του σώματος.",
    priceFrom: "€55",
    duration: "60 λεπτά",
    benefits: ["Ανακούφιση από το άγχος", "Βελτίωση κυκλοφορίας", "Μυϊκή χαλάρωση", "Βαθιά αναζωογόνηση"]
  },
  {
    id: "prosopo-anti-aging",
    name: "Πρόσωπο Anti-Aging",
    desc: "Εξατομικευμένες θεραπείες προσώπου με premium προϊόντα για ανανέωση και λάμψη. Στοχεύουμε στη μείωση των ρυτίδων και την ενυδάτωση του δέρματος.",
    priceFrom: "€75",
    duration: "90 λεπτά",
    benefits: ["Μείωση ρυτίδων", "Βαθιά ενυδάτωση", "Σύσφιξη δέρματος", "Φυσική λάμψη"]
  },
  {
    id: "body-scrub-wrap",
    name: "Body Scrub & Wrap",
    desc: "Αποτοξίνωση και ενυδάτωση του δέρματος με φυσικά συστατικά. Περιλαμβάνει απολέπιση και θρεπτική μάσκα σώματος.",
    priceFrom: "€65",
    duration: "75 λεπτά",
    benefits: ["Αποτοξίνωση", "Απαλό δέρμα", "Βελτιωμένη υφή", "Ενυδάτωση"]
  }
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="/service1Image.jpg"
          alt="Spa Services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Οι Υπηρεσίες μας</h1>
          <p className="text-xl md:text-2xl">Premium θεραπείες για απόλυτη ανανέωση</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 max-w-4xl mx-auto">
            {extendedServices.map((service, index) => {
              const Icon = iconMap[service.name as keyof typeof iconMap] || Flower
              return (
                <div
                  key={index}
                  id={service.id}
                  className="bg-card rounded-xl p-8 shadow-lg border hover:shadow-xl transition-shadow scroll-mt-24"
                >
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Service Info */}
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        <Icon className="h-8 w-8 text-primary mr-3" />
                        <h2 className="text-2xl font-bold">{service.name}</h2>
                      </div>
                      
                      <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                        {service.desc}
                      </p>
                      
                      <div className="flex items-center gap-6 mb-6">
                        <div className="flex items-center">
                          <Euro className="h-5 w-5 text-primary mr-2" />
                          <span className="text-2xl font-bold text-primary">{service.priceFrom}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-5 w-5 text-muted-foreground mr-2" />
                          <span className="text-muted-foreground">{service.duration}</span>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold mb-3">Οφέλη θεραπείας:</h3>
                        <ul className="grid grid-cols-2 gap-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center text-sm">
                              <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a
                        href="https://treatwell.gr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors text-center font-medium"
                      >
                        Κλείστε Ραντεβού Online
                      </a>
                      <a
                        href={`tel:${business.contact.phone}`}
                        className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors text-center font-medium"
                      >
                        {business.contact.phone}
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Έτοιμοι για μια μοναδική εμπειρία;</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Επικοινωνήστε μαζί μας για να κλείσετε το επόμενο ραντεβού σας και να ζήσετε την απόλυτη ανανέωση.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Επικοινωνία
            </a>
            <a
              href="https://treatwell.gr"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
            >
              Online Κράτηση
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

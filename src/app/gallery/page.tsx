import Image from "next/image"
import business from "@/data/business.json"

export const metadata = {
  title: "Γκαλερί - " + business.brandName,
  description: "Δείτε εικόνες από τον χώρο μας και τις θεραπείες που προσφέρουμε.",
}

const galleryImages = [
  {
    src: "/heroImage.jpg",
    alt: "Spa Reception Area",
    title: "Χώρος Υποδοχής"
  },
  {
    src: "/aboutImage.jpg", 
    alt: "Treatment Room",
    title: "Χώρος Θεραπειών"
  },
  {
    src: "/service1Image.jpg",
    alt: "Spa Services",
    title: "Υπηρεσίες Spa"
  },
  {
    src: "/heroImage.jpg",
    alt: "Relaxation Area",
    title: "Χώρος Χαλάρωσης"
  },
  {
    src: "/aboutImage.jpg",
    alt: "Premium Products",
    title: "Premium Προϊόντα"
  },
  {
    src: "/service1Image.jpg",
    alt: "Massage Therapy",
    title: "Θεραπευτικό Μασάζ"
  }
]

export default function GalleryPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="/heroImage.jpg"
          alt="Spa Gallery"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Γκαλερί</h1>
          <p className="text-xl md:text-2xl">Δείτε τον χώρο και τις υπηρεσίες μας</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ο Χώρος μας</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ανακαλύψτε τον πολυτελή χώρο του {business.brandName} και τις premium θεραπείες που προσφέρουμε.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Τι μας κάνει ξεχωριστούς</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏛️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Κομψό Περιβάλλον</h3>
              <p className="text-muted-foreground">
                Πολυτελής χώρος στο κέντρο του Κολωνακίου
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Προϊόντα</h3>
              <p className="text-muted-foreground">
                Χρησιμοποιούμε μόνο τα καλύτερα προϊόντα αισθητικής
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Εξειδικευμένη Ομάδα</h3>
              <p className="text-muted-foreground">
                Επαγγελματίες θεραπευτές με χρόνια εμπειρία
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Κλείστε το επόμενο ραντεβού σας</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Ζήστε την εμπειρία του {business.brandName} και ανακαλύψτε την αληθινή ανανέωση.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://treatwell.gr"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Κλείστε Online
            </a>
            <a
              href={`tel:${business.contact.phone}`}
              className="border border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
            >
              {business.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

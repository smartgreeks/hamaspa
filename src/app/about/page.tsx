import Image from "next/image"
import business from "@/data/business.json"

export const metadata = {
  title: "Σχετικά - " + business.brandName,
  description: "Μάθετε περισσότερα για το " + business.brandName + " και την εμπειρία μας στις θεραπείες spa.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="/aboutImage.jpg"
          alt="About Hama Spa Care"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Σχετικά με εμάς</h1>
          <p className="text-xl md:text-2xl">Η ιστορία μας και η φιλοσοφία μας</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="prose prose-lg mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-primary">Η Ιστορία μας</h2>
            <p className="text-lg mb-6">
              Το {business.brandName} ιδρύθηκε με όραμα να προσφέρει απόλυτη ανανέωση σώματος και πνεύματος 
              μέσα από επαγγελματικές θεραπείες spa. Με έδρα το κέντρο της Αθήνας, στο κομψό Κολωνάκι, 
              δημιουργήσαμε έναν χώρο όπου η πολυτέλεια συναντά την ευεξία.
            </p>
            
            <h3 className="text-2xl font-semibold mb-4 text-primary">Η Φιλοσοφία μας</h3>
            <p className="text-lg mb-6">
              Πιστεύουμε ότι η αληθινή ομορφιά προέρχεται από την εσωτερική αρμονία και ευεξία. 
              Κάθε θεραπεία μας σχεδιάζεται με στόχο να προσφέρει όχι μόνο εξωτερική ανανέωση, 
              αλλά και βαθιά χαλάρωση και αναζωογόνηση του πνεύματος.
            </p>

            <h3 className="text-2xl font-semibold mb-4 text-primary">Η Εμπειρία μας</h3>
            <p className="text-lg mb-6">
              Με χρόνια εμπειρίας στον χώρο της αισθητικής και των θεραπειών spa, η ομάδα μας 
              αποτελείται από εξειδικευμένους θεραπευτές που συνδυάζουν παραδοσιακές τεχνικές 
              με σύγχρονες μεθόδους και premium προϊόντα.
            </p>

            <div className="bg-muted/30 p-8 rounded-lg mt-8">
              <h3 className="text-2xl font-semibold mb-4 text-primary">Γιατί να μας επιλέξετε;</h3>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Εξατομικευμένες θεραπείες για κάθε πελάτη
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Premium προϊόντα και εξοπλισμός τελευταίας τεχνολογίας
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Ήρεμο και πολυτελές περιβάλλον
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Επαγγελματική εξυπηρέτηση και φροντίδα
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

import Link from "next/link"
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react"
import business from "@/data/business.json"

export function SiteFooter() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{business.brandName}</h3>
            <p className="text-sm text-muted-foreground">{business.tagline}</p>
            <div className="flex space-x-4">
              <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Υπηρεσίες</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {business.services.map((service, index) => {
                const serviceId = service.name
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
                return (
                  <li key={index}>
                    <Link href={`/services#${serviceId}`} className="hover:text-primary">
                      {service.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Επικοινωνία</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <a href={`tel:${business.contact.phone}`} className="hover:text-primary">
                  {business.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <a href={`mailto:${business.contact.email}`} className="hover:text-primary">
                  {business.contact.email}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{business.primaryLocation.address}</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Ώρες Λειτουργίας</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Δευ-Παρ: {business.contact.hours.mon_fri}</p>
              <p>Σάββατο: {business.contact.hours.sat}</p>
              <p>Κυριακή: {business.contact.hours.sun}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 {business.brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

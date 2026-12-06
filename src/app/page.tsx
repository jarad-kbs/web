import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Philosophy from '@/components/Philosophy';
import Strategies from '@/components/Strategies';
import ServiceAreas from '@/components/ServiceAreas';
import Contact from '@/components/Contact';
import Button from '@/components/ui/Button';
import Image from 'next/image';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://www.keystonebeaverstrategies.com/#business',
  name: 'Keystone Beaver Strategies',
  legalName: 'Keystone Beaver Strategies LLC',
  url: 'https://www.keystonebeaverstrategies.com',
  logo: 'https://www.keystonebeaverstrategies.com/beaver-logo.svg',
  image: 'https://www.keystonebeaverstrategies.com/og-image.jpg',
  description:
    'Beaver consulting firm in Portland, Oregon. Nonlethal beaver conflict solutions and beaver damage prevention, including pond levelers, culvert protection, and tree caging that prevent flooding while supporting beaver restoration.',
  email: 'jarad@keystonebeaverstrategies.com',
  telephone: '+1-603-581-3197',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Portland',
    addressRegion: 'OR',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Portland, Oregon' },
    { '@type': 'Place', name: 'Tualatin River Watershed' },
    { '@type': 'Place', name: 'Johnson Creek Watershed' },
    { '@type': 'State', name: 'Oregon' },
  ],
  knowsAbout: [
    'Beaver consulting',
    'Beaver damage prevention',
    'Beaver conflict resolution',
    'Beaver coexistence',
    'Beaver restoration',
    'Pond leveler flow devices',
    'Culvert protection',
    'Tree caging',
    'Wetland restoration',
  ],
  sameAs: ['https://www.instagram.com/keystonebeaverstrategies/'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Beaver coexistence services',
    itemListElement: [
      'Pond leveler installation',
      'Culvert protection',
      'Tree caging',
      'Beaver consulting and site assessment',
      'Beaver damage prevention',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/hero-background.jpg"
          alt="Beaver dam and wetland pond created by beavers"
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={80}
        />
        <div className="absolute inset-0 bg-black/15"></div>
      </div>

      <Header />
      <main className="relative z-10">
        {/* Text Section */}
        <div id="home" className="px-6 md:px-12 py-16 md:py-24 min-h-[600px] md:min-h-[700px] flex items-center">
          <div className="max-w-4xl bg-black/20 backdrop-blur-sm p-8 rounded-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,1)] [text-shadow:_2px_2px_8px_rgb(0_0_0_/_80%),_0_0_20px_rgb(0_0_0_/_60%)]">
              Coexistence for Oregon&apos;s Waterways
            </h1>

            <p className="text-lg md:text-xl text-white mb-10 leading-relaxed max-w-3xl drop-shadow-[0_2px_2px_rgba(0,0,0,1)] [text-shadow:_1px_1px_4px_rgb(0_0_0_/_80%),_0_0_12px_rgb(0_0_0_/_50%)]">
              We help Oregon landowners, communities, and agencies manage water and wildlife
              harmoniously through coexistence solutions that reduce flooding, restore habitat,
              and keep beavers on the landscape.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" href="#strategies">
                Explore Our Strategies
              </Button>
              <Button variant="secondary" href="#contact">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>

        <div className="py-12 px-6 md:px-12 space-y-12">
          <div className="relative bg-black/20 backdrop-blur-sm shadow-2xl overflow-hidden rounded-2xl">
            <Strategies />
          </div>

          <div className="relative bg-black/20 backdrop-blur-sm shadow-2xl overflow-hidden rounded-2xl">
            <Philosophy />
          </div>

          <div className="relative bg-black/20 backdrop-blur-sm shadow-2xl overflow-hidden rounded-2xl">
            <ServiceAreas />
          </div>

          <div className="relative bg-black/20 backdrop-blur-sm shadow-2xl overflow-hidden rounded-2xl">
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

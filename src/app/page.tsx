import Header from '@/components/Header'
import HeroBanner from '@/components/HeroBanner'
import BrowseRange from '@/components/BrowseRange'
import OurProducts from '@/components/OurProducts'
import Inspirations from '@/components/Inspirations'
import ShareSection from '@/components/ShareSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="bg-white relative min-h-screen">
      <Header />
      <HeroBanner />
      <BrowseRange />
      <OurProducts />
      <Inspirations />
      <ShareSection />
      <Footer />
    </div>
  )
}

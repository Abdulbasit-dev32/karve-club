import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IntroSection from './components/IntroSection'
import TransformerSection from './components/TransformerSection'
import PrivacySection from './components/PrivacySection'
import EscapeSection from './components/EscapeSection'
import AmenitiesSection from './components/AmenitiesSection'
import TrainersSection from './components/TrainersSection'
import AppDownloadSection from './components/AppDownloadSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <IntroSection />
      <TransformerSection />
      <PrivacySection />
      <EscapeSection />
      <AmenitiesSection />
      <TrainersSection />
      <AppDownloadSection />
      <Footer />
    </div>
  )
}

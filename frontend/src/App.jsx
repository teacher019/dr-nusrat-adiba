import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import SkinCareTips from './components/SkinCareTips'
import LatestArticles from './components/LatestArticles'
import FAQ from './components/FAQ'
import Appointment from './components/Appointment'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <SkinCareTips />
        <LatestArticles />
        <FAQ />
        <Appointment />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

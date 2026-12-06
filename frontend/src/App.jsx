import { useEffect, useState } from 'react'

import apiClient from './api/apiClient'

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
  const [homepageContent, setHomepageContent] = useState(null)

  useEffect(() => {
    let isMounted = true

    apiClient
      .get('homepage/')
      .then((response) => {
        if (isMounted) {
          setHomepageContent(response.data)
        }
      })
      .catch((error) => {
        console.error('Homepage API Error:', error)
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <>
      <Header />

      <main>
        <Hero content={homepageContent} />
        <Services />
        <About content={homepageContent} />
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

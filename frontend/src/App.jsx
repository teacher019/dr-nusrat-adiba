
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
  // Central language state
  const [language, setLanguage] = useState('en')

  const [homepageContent, setHomepageContent] = useState(null)

  const [doctorProfile, setDoctorProfile] = useState([])
  const [services, setServices] = useState([])
  const [skinCareTips, setSkinCareTips] = useState([])
  const [articles, setArticles] = useState([])
  const [faqs, setFaqs] = useState([])
  const [clinicInfo, setClinicInfo] = useState([])

  useEffect(() => {
    let isMounted = true

    const fetchData = (endpoint, setter, label) => {
      apiClient
        .get(endpoint)
        .then((response) => {
          if (isMounted) {
            setter(Array.isArray(response.data) ? response.data : [])
          }
        })
        .catch((error) => {
          console.error(`${label} API Error:`, error)
        })
    }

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

    fetchData('doctor/', setDoctorProfile, 'Doctor Profile')
    fetchData('services/', setServices, 'Services')
    fetchData('skin-care-tips/', setSkinCareTips, 'Skin Care Tips')
    fetchData('articles/', setArticles, 'Articles')
    fetchData('faqs/', setFaqs, 'FAQs')
    fetchData('clinic/', setClinicInfo, 'Clinic Information')

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <>
      <Header
        language={language}
        setLanguage={setLanguage}
      />

      <main>
        <Hero content={homepageContent} language={language} />

        <Services
          services={services}
          language={language}
        />

        <About
          content={homepageContent}
          doctor={doctorProfile[0] || null}
          language={language}
        />

        <WhyChooseUs language={language} />

        <SkinCareTips
          tips={skinCareTips}
          language={language}
        />

        <LatestArticles
          articles={articles}
          language={language}
        />

        <FAQ
          faqs={faqs}
          language={language}
        />

        <Appointment language={language} />

        <Contact
          clinicInfo={clinicInfo}
          language={language}
        />
      </main>

      <Footer language={language} />
    </>
  )
}

export default App

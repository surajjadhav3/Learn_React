import Hero from '../../components/Hero/Hero'
import ServicesSection from '../../components/ServicesSection/ServicesSection'
import OffersSection from '../../components/OffersSection/OffersSection'
import TeamSection from '../../components/TeamSection/TeamSection'
import Testimonials from '../../components/home/Testimonials'
import ContactSection from '../../components/ContactSection/ContactSection'
import Footer from '../../components/Footer/Footer'
import { useScrollToSection } from '../../hooks/useScrollToSection'

const Home = () => {
  const { sectionRefs } = useScrollToSection()


  return (
    <>
      <section id="hero" ref={sectionRefs.hero}>
        <Hero />
      </section>
      <section id="services" ref={sectionRefs.services}>
        <ServicesSection />
      </section>
      <section id="offers" ref={sectionRefs.offers}>
        <OffersSection />
      </section>
      <section id="team" ref={sectionRefs.team}>
        <TeamSection />
      </section>
      <Testimonials />
      <section id="contact" ref={sectionRefs.contact}>
        <ContactSection />
      </section>
      <Footer />
    </>
  )
}

export default Home

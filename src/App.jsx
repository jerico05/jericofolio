import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Services from './components/Services'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import { LanguageProvider } from './i18n/LanguageContext'

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <div className="min-h-screen overflow-x-hidden">
          <Header />
          <main>
            <Hero />
            <Projects />
            <Services />
            <Skills />
            <Certifications />
            <Process />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ErrorBoundary>
  )
}

export default App
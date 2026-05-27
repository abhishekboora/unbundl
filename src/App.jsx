import React, { useEffect, useMemo, useState } from 'react'
import facebookIcon from './asests/104498_facebook_icon.svg'
import xIcon from './asests/11053970_x_logo_twitter_new_brand_icon 1.svg'
import instagramIcon from './asests/1161953_instagram_icon.svg'
import callIcon from './asests/Frame 2609386.svg'
import footerPhoneIcon from './asests/phone-call-01.svg'
import footerMailIcon from './asests/mail-01.svg'
import logoImage from './asests/image 1.png'
import heroPersonImage from './asests/AI-Expand-Pranav (9) 2.png'
import whistleDifferenceImage from './asests/Frame 51 2.png'
import nextGenIcon from './asests/Frame 2609800.svg'
import hassleFreeIcon from './asests/Predictable smile.svg'
import transparentPricingIcon from './asests/Price.svg'
import doctorLedImage from './asests/Rectangle 3022.png'
import happySmilersStripGif from './asests/2327457f93a14d94b01b3e2b1188f5ecb9b499d4.gif'

const differenceItems = [
  {
    title: 'Next-Gen',
    text: 'Crafted with top-notch 3D printing, laser tech, and Zendura FLX material.',
    icon: nextGenIcon,
  },
  {
    title: 'Hassle-Free',
    text: 'Predictable, comfortable & lifestyle-friendly for an easy smile transformation.',
    icon: hassleFreeIcon,
  },
  {
    title: 'Transparent Pricing',
    text: 'Everything\'s included - from scans to aligners, doctor consults, and retainers - no hidden costs.',
    icon: transparentPricingIcon,
  },
]

const treatmentSteps = [
  {
    number: '1',
    title: 'Scan',
    text: 'We use an AI-powered scanner to take a detailed 3D image of your teeth.',
  },
  {
    number: '2',
    title: 'Plan',
    text: 'Our Orthodontists design your customized smile enhancement plan using highly advanced software.',
  },
  {
    number: '3',
    title: 'Fabricate',
    text: 'We manufacture your custom aligners leveraging 3D printing & laser technology.',
  },
  {
    number: '4',
    title: 'Wear',
    text: 'Your Whistle Aligners and expert Clove Dental Orthodontists monitor your progress across the journey.',
  },
]

const comparisonRows = [
  {
    feature: 'Easy to complex cases',
    type: 'text',
    whistleText: 'Yes, mild to complex',
    otherText: 'No, only mild to moderate',
  },
  {
    feature: 'Clear-cut Pricing',
    type: 'icon',
    whistleOk: true,
    otherOk: false,
  },
  {
    feature: 'Aligner Change',
    type: 'text',
    whistleText: 'Every 10 days',
    otherText: 'Every 2 weeks',
  },
  {
    feature: 'Clinical Partnership',
    type: 'icon',
    whistleOk: true,
    otherOk: false,
  },
  {
    feature: 'Movement Between Cities',
    type: 'icon',
    whistleOk: true,
    otherOk: false,
  },
  {
    feature: 'Complimentary Teeth Scaling',
    type: 'icon',
    whistleOk: true,
    otherOk: false,
  },
]

const launchBenefits = [
  'Free teeth scan worth ₹500',
  'Free orthodontist consultation worth ₹500',
  'Our inaugural launch benefit',
]

const resultConcernRows = [
  { concern: 'Gaps', condition: 'Open Bite' },
  { concern: 'Crowded Teeth', condition: 'Open Bite' },
  { concern: 'Open Bite', condition: 'Open Bite' },
  { concern: 'Protruding Teeth', condition: 'Open Bite' },
]

const whyWhistleCopy = [
  {
    title: 'Custom-made & invisible',
    text: 'Tailored for your teeth and smile with a clear, discreet appearance.',
  },
  {
    title: 'Predictable results',
    text: 'Advanced 3D modeling and AI-technology for precise planning and predictable results.',
  },
  {
    title: 'Partnership with Clove Dental',
    text: 'Led by highly experienced Orthodontists of Clove Dental and Whistle that have corrected over 2 lakh smiles.',
  },
  {
    title: 'Unlimited Aligners*',
    text: 'Unlimited aligners and doctor consults at no extra cost.',
  },
]

const faqs = [
  {
    question: 'What are aligners?',
    answer:
      'Aligners are clear trays that gradually move teeth into position using a planned sequence of stages.',
  },
  {
    question: 'How do aligners work?',
    answer:
      'Each set applies light pressure to targeted teeth, and doctors review progress before you move through the next stage.',
  },
  {
    question: 'Can any dentist do aligner based treatment?',
    answer:
      'Treatment should be assessed and supervised by qualified dental professionals with a clear treatment plan.',
  },
  {
    question: 'Are there any restrictions on eating or drinking?',
    answer:
      'Aligners are typically removed while eating or drinking anything other than water, which helps keep them clean.',
  },
  {
    question: 'How long does the treatment take?',
    answer:
      'Treatment length varies by case complexity, but the plan and review cadence should be discussed at consultation.',
  },
]

function Header() {
  return (
    <header className="site-header">
      <div className="nav-row container">
        <div className="brand-logo" aria-label="Whistle and Smile logo">
          <img src={logoImage} alt="Whistle and Smile" />
        </div>
        <a className="call-chip" href="tel:01169328350" aria-label="Call 011-6932-8350">
          <span className="call-icon-circle" aria-hidden="true">
            <img src={callIcon} alt="" />
          </span>
          <span className="call-number">011-6932-8350</span>
        </a>
      </div>
      <div className="topline">
        Starting at <s>Rs 69,999</s> Rs 47,999. Hurry! Offer ends soon.
      </div>
    </header>
  )
}

function HeroSection({ preselectedScanMode = 'home' }) {
  const [formValues, setFormValues] = useState({
    teethCondition: 'yes',
    scanMode: preselectedScanMode,
    fullName: '',
    mobile: '',
    consent: false,
  })
  const [formErrors, setFormErrors] = useState({})
  const [submitMessage, setSubmitMessage] = useState('')
  const scanModeLabel = formValues.scanMode === 'clinic' ? 'Clinic' : 'Home'

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      scanMode: preselectedScanMode,
    }))
  }, [preselectedScanMode])

  const validateForm = (values) => {
    const nextErrors = {}
    const cleanName = values.fullName.trim()
    const phoneDigits = values.mobile.replace(/\D/g, '')

    if (cleanName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (phoneDigits.length !== 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.'
    }

    if (!values.consent) {
      nextErrors.consent = 'Please provide consent to continue.'
    }

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSubmitMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(formValues)

    setFormErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitMessage('Please fix the highlighted fields and try again.')
      return
    }

    const submissionPayload = {
      scanMode: formValues.scanMode,
      teethCondition: formValues.teethCondition,
      fullName: formValues.fullName.trim(),
      mobile: formValues.mobile.replace(/\D/g, ''),
      consent: formValues.consent,
      submittedAt: new Date().toISOString(),
    }

    console.info('Hero lead form submitted:', submissionPayload)

    setSubmitMessage(`Thank you! ${scanModeLabel} scan request received. Our team will contact you shortly.`)
    setFormValues({
      teethCondition: 'yes',
      scanMode: preselectedScanMode,
      fullName: '',
      mobile: '',
      consent: false,
    })
  }

  return (
    <section className="hero-section container">
      <div className="hero-top">
        <div className="hero-copy">
          <h1>Invisible Aligners for a dream smile</h1>
          <p>
            Book a Scan and avail a free Orthodontist Consult <span className="accent">worth ₹1500</span>
          </p>
        </div>
        <div className="hero-visual">
          <div className="hero-image-card">
            <img src={heroPersonImage} alt="Smiling patient" />
          </div>
        </div>
      </div>
      <form className="hero-form" id="hero-lead-form" noValidate onSubmit={handleSubmit}>
        <h2>Do you have Teeth Gaps or Crooked Teeth?</h2>
        <p className="hero-form-mode">Selected scan option: {scanModeLabel}</p>
        <div className="choice-row" aria-label="Condition selection">
          <label className="choice-option">
            <input
              type="radio"
              name="teethCondition"
              value="yes"
              checked={formValues.teethCondition === 'yes'}
              onChange={handleChange}
            />
            <span>Yes</span>
          </label>
          <label className="choice-option">
            <input
              type="radio"
              name="teethCondition"
              value="no"
              checked={formValues.teethCondition === 'no'}
              onChange={handleChange}
            />
            <span>No</span>
          </label>
        </div>
        <div className="field-row">
          <div className="field-control">
            <input
              type="text"
              name="fullName"
              value={formValues.fullName}
              onChange={handleChange}
              placeholder="Full Name*"
              aria-label="Name"
              aria-invalid={Boolean(formErrors.fullName)}
            />
            {formErrors.fullName ? <span className="form-error">{formErrors.fullName}</span> : null}
          </div>
          <div className="field-control">
            <input
              type="tel"
              name="mobile"
              value={formValues.mobile}
              onChange={handleChange}
              placeholder="+91 Mobile number*"
              aria-label="Mobile number"
              aria-invalid={Boolean(formErrors.mobile)}
            />
            {formErrors.mobile ? <span className="form-error">{formErrors.mobile}</span> : null}
          </div>
          <button type="submit">Book a Free Scan</button>
        </div>
        <label className="consent-row">
          <input
            type="checkbox"
            name="consent"
            checked={formValues.consent}
            onChange={handleChange}
            aria-invalid={Boolean(formErrors.consent)}
          />
          <span>I hereby consent to receive calls / messages from Whistle and its partners.</span>
        </label>
        {formErrors.consent ? <span className="form-error consent-error">{formErrors.consent}</span> : null}
        {submitMessage ? <p className="hero-form-feedback">{submitMessage}</p> : null}
      </form>
    </section>
  )
}

function PromoBanner() {
  const tickerItems = [...launchBenefits, ...launchBenefits]

  return (
    <section className="container promo-wrap">
      <div className="promo-banner">
        <div>
          <strong>Book a Free 3D Teeth Scan and Orthodontist Consult</strong>
          <span>at a Clove Dental Clinic near you.</span>
        </div>
        <div className="promo-brand">clove</div>
      </div>
      <div className="benefit-strip">
        <div className="benefit-strip-track" aria-label="Launch benefits ticker">
          {tickerItems.map((item, index) => (
            <span className="benefit-item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustSection({ products, isLoading, errorMessage }) {
  const spotlightProduct = products[0]
  const spotlightImage = spotlightProduct?.thumbnail || 'https://picsum.photos/seed/whistle-aligner-pack/260/220'

  return (
    <section className="soft-section">
      <div className="container trust-grid">
        <div className="section-intro">
          <h2>Dream smiles achieved secretly</h2>
          <p>
            Experience the superior quality of our Whistle Aligners crafted with 3-layer PU material. With
            450+ clinics nationwide, enjoy comfortable treatment by expert orthodontists at House of Clove
          </p>
          <p>
            The pricing is different for every case. Cases with higher complexity requiring more aligners and
            additional time and effort from our dentists.
          </p>
        </div>
        <article className="product-spotlight">
          {isLoading ? (
            <div className="card-status">Loading featured aligner plan...</div>
          ) : errorMessage ? (
            <div className="card-status error">{errorMessage}</div>
          ) : (
            <>
              <div className="spotlight-head">
                <h3>Whistle Aligners</h3>
                <img src={spotlightImage} alt="Whistle aligner case" />
              </div>
              <div className="spotlight-pricing">
                <span className="old-price">₹84,000</span>
                <p>
                  starting at <strong>₹47,999</strong>
                </p>
                <small>inc. of all taxes</small>
              </div>
              <div className="spotlight-foot">
                <ul>
                  <li>Offer valid for a limited time</li>
                  <li>Easy financing options</li>
                </ul>
                <a href="#faq">Learn more →</a>
              </div>
            </>
          )}
        </article>
      </div>
    </section>
  )
}

function ResultsSection({ products, isLoading, errorMessage }) {
  const resultCards = [0, 1, 2, 3]
    .map((index) => {
      const before = products[index * 2]
      const after = products[index * 2 + 1]

      if (!before || !after) {
        return null
      }

      return {
        id: `${before.id}-${after.id}`,
        before,
        after,
        meta: resultConcernRows[index],
      }
    })
    .filter(Boolean)

  return (
    <section className="container section-block">
      <div className="section-title center">
        <h2>Results You&apos;ll Love</h2>
      </div>
      {isLoading ? <div className="grid-status">Loading smile results...</div> : null}
      {!isLoading && errorMessage ? <div className="grid-status error">{errorMessage}</div> : null}
      {!isLoading && !errorMessage ? (
        <div className="results-grid">
          {resultCards.map((card) => (
            <article className="result-card" key={card.id}>
              <div className="result-images">
                <img src={card.before.thumbnail} alt={`${card.before.title} before`} />
                <img src={card.after.thumbnail} alt={`${card.after.title} after`} />
              </div>
              <div className="result-labels">
                <span>Before</span>
                <span>After</span>
              </div>
              <div className="result-meta">
                <div>
                  <span>Concern</span>
                  <strong>{card.meta.concern}</strong>
                </div>
                <div>
                  <span>{card.meta.condition}</span>
                </div>
              </div>
              <div className="result-meta duration-row">
                <div>
                  <span>Treatment Duration</span>
                </div>
                <div>
                  <span>8 months</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  )
}

function BenefitsSection({ products, isLoading, errorMessage }) {
  const benefitCards = products.slice(0, 4).map((product, index) => ({
    ...whyWhistleCopy[index],
    image: product.thumbnail,
    id: product.id,
  }))

  return (
    <section className="container section-block">
      <div className="section-title center">
        <h2>Why Whistle?</h2>
      </div>
      {isLoading ? <div className="grid-status">Loading Why Whistle cards...</div> : null}
      {!isLoading && errorMessage ? <div className="grid-status error">{errorMessage}</div> : null}
      {!isLoading && !errorMessage ? (
        <div className="benefit-grid">
          {benefitCards.map((card) => (
            <article className="benefit-card" key={card.id}>
              <img src={card.image} alt={card.title} />
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  )
}

function DifferenceSection() {
  return (
    <section className="soft-section difference-section-wrap">
      <div className="container difference-panel">
        <div className="difference-copy-card">
          <h2>The Whistle Difference</h2>
          <div className="difference-list">
            {differenceItems.map((item) => (
              <article key={item.title}>
                <img src={item.icon} alt="" className="difference-item-icon" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="difference-image-card">
          <img src={whistleDifferenceImage} alt="Lab process" />
        </div>
      </div>
    </section>
  )
}

function ComparisonSection() {
  return (
    <section className="container section-block comparison-section">
      <div className="section-title center">
        <h2>What sets Whistle apart?</h2>
      </div>
      <div className="comparison-table">
        <div className="comparison-head comparison-grid">
          <span className="comparison-feature-head">Features</span>
          <span className="comparison-whistle-head">
            <img src={logoImage} alt="Whistle" />
          </span>
          <span className="comparison-other-head">Other Brands</span>
        </div>
        {comparisonRows.map((row) => (
          <React.Fragment key={row.feature}>
            <div className="comparison-row comparison-grid">
              <span className="comparison-feature-cell">
                <span>{row.feature}</span>
                <span className="feature-chevron">{row.feature === 'Clear-cut Pricing' ? '⌃' : '⌄'}</span>
              </span>
              <span className="comparison-center-cell">
                {row.type === 'icon' ? (
                  <span className={`status-pill ${row.whistleOk ? 'yes' : 'no'}`}>
                    {row.whistleOk ? '✓' : '✕'}
                  </span>
                ) : (
                  <span className="comparison-text-value">{row.whistleText}</span>
                )}
              </span>
              <span className="comparison-right-cell">
                {row.type === 'icon' ? (
                  <span className={`status-pill ${row.otherOk ? 'yes' : 'no'}`}>
                    {row.otherOk ? '✓' : '✕'}
                  </span>
                ) : (
                  <span className="comparison-text-value">{row.otherText}</span>
                )}
              </span>
            </div>
            {row.feature === 'Clear-cut Pricing' ? (
              <div className="comparison-note">
                Whistle Aligners has transparent pricing and does not include any hidden costs. All expenses,
                including consultations and scans, are incorporated into a single fee, offering patients a
                hassle-free and clear financial experience.
              </div>
            ) : null}
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}

function StepsSection() {
  return (
    <section className="soft-section">
      <div className="container steps-card">
        <div className="steps-copy">
          <h2>Get your perfect smile in four simple steps</h2>
          <div className="steps-visual">
            <img src="https://picsum.photos/seed/whistle-treatment/760/860" alt="Dental treatment" />
            <span className="steps-play" aria-hidden="true">
              <span />
            </span>
          </div>
          <div className="steps-grid">
            {treatmentSteps.map((step) => (
              <article className="step-item" key={step.number}>
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function DoctorSection() {
  return (
    <section className="doctor-led-wrap">
      <div className="container doctor-section">
        <div className="doctor-copy">
          <h2>We are Doctor-led, not direct-to-consumers</h2>
          <p>
            We don't offer direct-to-customer invisible aligners. We treat you in a Dental clinic with an
            Orthodontist. Aligners are just the beginning; we ensure comprehensive treatment in over 450+ clinics
            nationwide.
          </p>
          <button type="button">Get a Callback</button>
        </div>
        <div className="doctor-visual">
          <img src={doctorLedImage} alt="Doctor portrait" />
        </div>
      </div>
    </section>
  )
}

function StoriesSection() {
  return (
    <section className="container section-block">
      <div className="section-title center">
        <h2>Happy Smilers!</h2>
      </div>
      <div className="stories-strip">
        <img src={happySmilersStripGif} alt="Happy Smilers testimonial strip" />
      </div>
    </section>
  )
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="container faq-section" id="faq">
      <div className="section-title center faq-title">
        <h2>
          <span>Got Questions?</span> We&apos;ve got answers
        </h2>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = index === openIndex

          return (
            <article className={`faq-item ${isOpen ? 'open' : ''}`} key={faq.question}>
              <button type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                <span>{faq.question}</span>
                <span className="faq-toggle">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen ? <p>{faq.answer}</p> : null}
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Footer({ activeScanMode = 'home', onCtaClick }) {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col footer-links-col">
            <h3>Quick Links</h3>
            <a href="#">Home</a>
            <a href="#">Book a Free Scan</a>
            <a href="#">How it Works</a>
            <a href="#">Range of Aligners</a>
            <a href="#">Aligners vs Braces</a>
            <a href="#faq">FAQs</a>
          </div>
          <div className="footer-col footer-contact-col">
            <h3>Get in Touch Now!</h3>
            <a className="footer-contact-link" href="tel:01169328350">
              <span className="footer-contact-icon footer-phone-icon" aria-hidden="true">
                <img src={footerPhoneIcon} alt="" />
              </span>
              <span>011-6932-8350</span>
            </a>
            <a className="footer-contact-link" href="mailto:support@whistle.in">
              <span className="footer-contact-icon footer-mail-icon" aria-hidden="true">
                <img src={footerMailIcon} alt="" />
              </span>
              <span>support@whistle.in</span>
            </a>
          </div>
          <div className="footer-col footer-social-col">
            <h3>Follow us on</h3>
            <div className="social-icons" aria-label="Social media links">
              <a href="#" aria-label="Instagram">
                <img src={instagramIcon} alt="Instagram" />
              </a>
              <a href="#" aria-label="Facebook">
                <img src={facebookIcon} alt="Facebook" />
              </a>
              <a href="#" aria-label="X">
                <img src={xIcon} alt="X" />
              </a>
            </div>
          </div>
          <div className="footer-col footer-policy-col">
            <h3>Policies</h3>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
      <div className="sticky-cta">
        <p className="sticky-cta-label">Ready for your perfect smile?</p>
        <button
          type="button"
          className={`primary ${activeScanMode === 'home' ? 'active' : ''}`}
          onClick={() => onCtaClick('home')}
        >
          Book scan at Home
        </button>
        <button
          type="button"
          className={activeScanMode === 'clinic' ? 'active' : ''}
          onClick={() => onCtaClick('clinic')}
        >
          Book scan at Clinic
        </button>
      </div>
    </>
  )
}

function App() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [preferredScanMode, setPreferredScanMode] = useState('home')

  const handleCtaClick = (scanMode) => {
    setPreferredScanMode(scanMode)

    const leadForm = document.getElementById('hero-lead-form')
    if (leadForm) {
      leadForm.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const response = await fetch('https://fakestoreapi.com/products?limit=8', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load dynamic result cards right now.')
        }

        const data = await response.json()
        const mappedProducts = (Array.isArray(data) ? data : []).map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          price: item.price,
          thumbnail: item.image,
          brand: item.category,
          category: item.category,
          rating: item.rating?.rate ?? 0,
          stock: item.rating?.count ?? 0,
        }))
        setProducts(mappedProducts)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErrorMessage('Unable to load Fake Store API content at the moment. Please try again shortly.')
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [])

  const reviewedCount = useMemo(() => products.reduce((sum, product) => sum + (product.stock || 0), 0), [products])

  return (
    <div className="page-shell">
      <Header />
      <HeroSection preselectedScanMode={preferredScanMode} />
      <PromoBanner />
      <TrustSection products={products} isLoading={isLoading} errorMessage={errorMessage} />
      <ResultsSection products={products} isLoading={isLoading} errorMessage={errorMessage} />
      <BenefitsSection products={products} isLoading={isLoading} errorMessage={errorMessage} />
      <DifferenceSection />
      <ComparisonSection />
      <StepsSection />
      <DoctorSection />
      <StoriesSection />
      <FaqSection />
      <section className="container stat-line">
        <span>{products.length || 0}+ live cases surfaced from the API feed</span>
        <span>{reviewedCount || 0}+ review slots represented in dynamic content</span>
      </section>
      <Footer activeScanMode={preferredScanMode} onCtaClick={handleCtaClick} />
    </div>
  )
}

export default App
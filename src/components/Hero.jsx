import { ArrowUpRight } from 'lucide-react'
import './Hero.css'

function GrainOverlay() {
  return (
    <svg className="hero-grain" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <filter id="hero-grain-filter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.72"
          numOctaves="4"
          seed="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#hero-grain-filter)" />
    </svg>
  )
}

export default function Hero({ onReady }) {
  return (
    <section className="hero">
      <div className="hero-gradient" />
      <GrainOverlay />

      <div className="hero-image-area">
        <video
          className="hero-model-video"
          src="./Xy_Sales_Guy_Animation.webm"
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={onReady}
        />
      </div>

      <div className="hero-content">
        <p className="hero-upto"> up to</p>
        <h1 className="hero-headline">70% OFF</h1>
        <div className="hero-actions">
          <a href="#sale" className="btn-spring-sale">SPRING SALE</a>
          <a href="#shop" className="btn-shop-all">
            SHOP ALL
            <ArrowUpRight className="arrow-icon" />
          </a>
        </div>
      </div>
    </section>
  )
}

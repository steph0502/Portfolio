import './Hero.css'
import steph from '../../assets/steph(1).jpeg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={steph} alt="profile image" className='profile' />
        <h1><span>Je suis Stephane Tankoua, </span>developpeur fullstack basé au Cameroun.</h1>
        <p>Jeune developpeur avec 3 ans d'expérience, utilisant React, springboot et Nextjs.</p>
        <div className="hero-action">
            <AnchorLink className='anchor-link' offset={50} href='#contact'><div className="hero-connect">Connect with me</div></AnchorLink>
            <div className="hero-resume">My resume</div>
        </div>
        
    </div>
  )
}

export default Hero
import './Footer.css'
import { UserRound } from 'lucide-react'
import theme_pattern from '../../assets/theme_pattern.svg'
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-top">
        <div className="contain-left">
          <h1>STEPH<span>DEV</span><img src={theme_pattern} alt="" /></h1>
          
          <p>I'm a fullstack developer from Cameroon, with 3 years of experience and multiple certifications.</p>
        </div>

        <div className="contain-right">
          <UserRound className='user' />
          <input type="email" placeholder='Enter your email' />
          <button type='submit'>Subscribe</button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2023 Stephane Tankoua. All rights reserved.</p>
        <div className="policy">
          <p>Term of Services</p>
          <p>Privacy Policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
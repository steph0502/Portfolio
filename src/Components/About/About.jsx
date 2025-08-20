import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import steph from '../../assets/steph(1).jpeg'
import { LetterText, CalendarSync, Paintbrush } from 'lucide-react'

const aboutSections = [
    {
        id: 1,
        title: "Frontend Developer",
        description: "I am a Frontend developer with good experience.",
        icon: <LetterText style={{ transform : 'scale(1.5'}} />,
    },
    {
        id: 2,
        title: "Backend Developer",
        description: "I master the basics of backend development to create robust APIs.",
        icon: <CalendarSync style={{ transform : 'scale(1.5'}} />,
    },
    {
        id: 3,
        title: "Passionate about UI/UX",
        description: "Creating attractive and functional user interfaces is my priority.",
        icon: <Paintbrush style={{ transform : 'scale(1.5'}} />,
    },
];
const about = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
          <h1>About Me</h1>
          <img src={theme_pattern} />
        </div>
        <div className="about-sections">
          <div className="about-left">
            <img src={steph} alt="profile image" />
          </div>
          <div className="about-right">
            <div className="about-para">
              <p>Je suis un développeur fullstack expérimenté avec plus de trois ans d'expérience professionnelle dans le domaine. Tout au long de ma carrière, j'ai eu le privilège de collaborer avec des organisations prestigieuses et de contribuer à leur succès et à leur croissance.</p>
              <p>Ma passion pour ce domaine se reflète non seulement dans l'enthousiasme, mais aussi dans l'implication que je mets dans chaque projet.</p>
            </div>
            <div className="about-skills">
              {/* <div className="about-skill">
                <p>HTML & CSS</p><hr style={{width: '50%'}} />
              </div>

              <div className="about-skill">
                <p>React JS</p><hr style={{width: '70%'}} />
              </div>

              <div className="about-skill">
                <p>Springboot</p><hr style={{width: '60%'}} />
              </div>

              <div className="about-skill">
                <p>Next JS</p><hr style={{width: '50%'}} />
              </div> */}

              {aboutSections.map((section) => (
                <div className="about-skill" key={section.id}>
                  <div className="about-skill-icon">{section.icon}</div>
                  <div className="about-skill-info">
                    <h2 className="about-skill-title">{section.title}</h2>
                    <p>{section.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="about-achievements">
          <div className='about-achievement'>
            <h1>3+</h1>
            <p>Years of Experience</p>
          </div>
          <hr />
          <div className='about-achievement'>
            
            <h1>40+</h1>
            <p>Projects Completed</p>
          </div>
          <hr />
          <div className='about-achievement'>
            <h1>8+</h1>
            <p>Happy Clients</p>
          </div>
        </div>
    </div>
  )
}

export default about
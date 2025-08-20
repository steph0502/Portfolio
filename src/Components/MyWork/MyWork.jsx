import './MyWork.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import MyWork_Data from '../../assets/mywork_data.js'
import arrow_icon from '../../assets/arrow_icon.svg'

const MyWork = () => {
  return (
    <div id='work' className='mywork'>
        <div className='mywork-title'>
            <h1>My lastest work</h1>
            <img src={theme_pattern} />
        </div>

        <div className="mywork-container">
            {MyWork_Data.map((work, index) => (
                <div key={index} className="mywork-card">
                    <img src={work.w_img} />
                </div>
            ))}
        </div>
        <div className="mywork-button">
            <p>Show More</p>
            <img src={arrow_icon} alt="" />
        </div>
    </div>
  )
}

export default MyWork
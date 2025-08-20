import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import call_icon from '../../assets/call_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import mail_icon from '../../assets/mail_icon.svg'

const Contact = () => {

    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "57f46f96-818d-46cf-9840-822de79e47da");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };

  return (
    <div id='contact' className='contact'>
        <div className="contact-title">
            <h1>Get in touch</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="contact-container">
            <div className="contact-left">
                <h1>Let's talk</h1>
                <p>I'm currently availabbleto take on new projects, so feel free to send me a messageabout anything that you want me to work on. Yon can contact anytime.</p>
                <div className="contact-detail">
                    <img src={mail_icon} />
                    <p>stephtankoua@gmail.com</p>
                </div>

                <div className="contact-detail">
                    <img src={call_icon} />
                    <p>(+237) 657 893 940</p>
                </div>

                <div className="contact-detail">
                    <img src={location_icon} />
                    <p>Yaoundé, Cameroun</p>
                </div>
            </div>

            <div className="contact-right">
                <form onSubmit={onSubmit}>
                    <div className="contact-name">
                        <label htmlFor="name">Your Name</label> <br />
                        <input type="text" name='name' id='name' placeholder='Enter your name' /> 
                    </div>

                    <div className="contact-mail">
                        <label htmlFor="mail">Your Email</label> <br />
                        <input type="email" id='mail' placeholder='Enter your email' /> 
                    </div>

                    <div className="contact-name">
                        <label htmlFor="message">Write your message here</label> <br />
                        <textarea type="text" id='message' rows="5" placeholder='Enter your message' /> 
                    </div>
                    <button type='submit' className='contact-submit'>Submit now</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Contact
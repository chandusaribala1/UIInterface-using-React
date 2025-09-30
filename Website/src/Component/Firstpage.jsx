import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faPen, 
  faCalendarDays, 
  faUsers, 
  faComment, 
  faChevronDown, 
  faChevronUp,
  faGlobe
} from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";
import "./Firstpage.css";
import logo from "/merida.jpeg";
import man from "/man.png";
import courseimg from "/courseimg.jpg";
import flag from "/flag-.png";
import man1 from "/stairs.png";
import logo1 from "/merida1.png";
import "./Course.css";
import "./Training.css";
import "./Fourth.css";
import "./fifth.css";
import "./sixth.css";
import "./Footer.css";

function Firstpage() {
  const [formData, setFormData] = useState({
    name: "", mobile: "", email: "", course: "", location: "",
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Submitted successfully!");
    setFormData({ name: "", mobile: "", email: "", course: "", location: "" });
  };

  const courses = [
    { id: 1, title: "Data Science", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 2, title: "React", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 3, title: "Java", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 4, title: "Python", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 5, title: "AI & ML", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 6, title: "Cloud", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 7, title: "Cyber Security", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 8, title: "DevOps", duration: "3 Months", salary: "4LPA - 6LPA" },
    { id: 9, title: "Blockchain", duration: "3 Months", salary: "4LPA - 6LPA" },
  ];

  const steps = [
    { text: "Real-world experience", icon: faPen },
    { text: "Faster Skill Development", icon: faCalendarDays },
    { text: "Employee engagement & retention", icon: faUsers },
    { text: "Increased productivity", icon: faComment },
    { text: "Strengthens Team Bonding", icon: faUsers },
    { text: "Cost Savings for Employers", icon: faGlobe },
    { text: "Career Growth for Employees", icon: faPen },
  ];

  const testimonials = [
    { id: 1, name: "Felix", role: "Developer", img: man, rating: 5 },
    { id: 2, name: "Sophia", role: "UI/UX Designer", img: man, rating: 4 },
    { id: 3, name: "Rahul", role: "Data Scientist", img: man, rating: 5 },
  ];

  const [index, setIndex] = useState(0);
  const visible = [
    testimonials[index % testimonials.length],
    testimonials[(index + 1) % testimonials.length],
    testimonials[(index + 2) % testimonials.length],
  ];

  const prevSlide = () => setIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const nextSlide = () => setIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));

  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    "Eget enim quis orci risus suscipit id id dapibus purus. hgdjhs ?",
    "Eget enim quis orci risus suscipit id id dapibus purus. hgdjhs ?",
    "Eget enim quis orci risus suscipit id id dapibus purus. hgdjhs ?",
    "Eget enim quis orci risus suscipit id id dapibus purus. hgdjhs ?",
  ];
  const toggleFAQ = (idx) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <div className="app">
      <nav className="navbar">
        <img src={logo} className="logo merida" alt="merida logo" />
      </nav>
      <button className="enquiry-btn">Enquiry Now</button>

      <div className="content">
        <div className="left-section">
          <h1>You’re <span className="highlight">selected</span></h1>
          <p>Start your <span className="highlight">course</span> with <span className="highlight">offer letter</span></p>
          <img src={man} className="image" alt="person image" />
        </div>

        <div className="form-container">
          <form onSubmit={handleSubmit} className="form-box">
            <h2>Enquiry Form</h2>
            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
            <input type="tel" name="mobile" placeholder="Contact Number" value={formData.mobile} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            <select name="course" value={formData.course} onChange={handleChange} required>
              <option value="">Select Course</option>
              <option value="React">React</option>
              <option value="Java">Java</option>
              <option value="Python">Python</option>
              <option value="Data Science">Data Science</option>
            </select>
            <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      </div>

      <div className="courses-container">
        <h1 className="courses-title">Courses We Offer</h1>
        <div className="courses-grid">
          {courses.map(course => (
            <div className="course-card" key={course.id}>
              <img src={courseimg} alt={course.title} className="course-img" />
              <h3>{course.title}</h3>
              <p> {course.duration}</p>
              <p> {course.salary}</p>
              <p className="desc">Lorem ipsum dolor sit amet consectetur. He lorem fermentum dign aenenas lacinia risus tellus.</p>
              <button className="enroll-btn">Enroll</button>
            </div>
          ))}
        </div>
      </div>

      
      <div className="steps-section">
        <h2 className="step-title">Benefits of an Job Training</h2>
        <img src={man1} alt="Man" className="man-behind" />
        {steps.map((step, i) => (
          <div key={i} className="step-box" style={{ bottom: `${i * 60}px`, left: `${i * 200}px` }}>
            <FontAwesomeIcon icon={step.icon} className="step-icon" /> {step.text}
            {i === steps.length - 1 && <img src={flag} alt="Finish Flag" className="flag-img" />}
          </div>
        ))}
      </div>
      <div className="how-container">
  <h2 className="how-title">How It Works</h2>
  <div className="how-grid">
    <div className="how-card">
      <div className="card-left">
        <span className="step-num">01</span>
        <div className="icon">✏️</div>
      </div>
      <div className="card-right">
        <h3>Assessment of needs</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur. Posuere in convallis
          imperdiet etiam libero vulputate sodales.
        </p>
      </div>
    </div>
    <div className="how-card">
      <div className="card-left">
        <span className="step-num yellow">02</span>
        <div className="icon">📅</div>
      </div>
      <div className="card-right">
        <h3>Customized training plan</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur. Pulvinar nec libero
          vulputate sodales.
        </p>
      </div>
    </div>
    <div className="how-card">
      <div className="card-left">
        <span className="step-num yellow">03</span>
        <div className="icon">👥</div>
      </div>
      <div className="card-right">
        <h3>On-site coaching / mentorship</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur. Posuere in convallis
          imperdiet etiam libero vulputate.
        </p>
      </div>
    </div>
    <div className="how-card">
      <div className="card-left">
        <span className="step-num blue">04</span>
        <div className="icon">💬</div>
      </div>
      <div className="card-right">
        <h3>Progress evaluation & feedback</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur. Pulvinar nec libero
          vulputate sodales.
        </p>
      </div>
    </div>
  </div>
  <button className="enroll-btn">Enroll Now</button>
</div>

      <div className="choose-container">
  <h2 className="choose-title">Why Choose Us</h2>
  <div className="choose-cards">
    <div className="choose-card yellow">
      <h3>ullamcorper</h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo mollitia, nemo enim quidem dicta debitis sint consectetur at, laboriosam in similique consequatur quaerat cumque maxime inventore magni qui hic ipsum quo. Et fugit suscipit laborum illum impedit deleniti ducimus culpa. Esse, rem. Nesciunt iste dignissimos saepe quae perferendis, reiciendis fugit?.</p>
    </div>
    <div className="choose-card dark">
      <h3>ullamcorper</h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et expedita sunt dignissimos eligendi earum, explicabo eum suscipit cum libero minus! Blanditiis ut quod saepe laboriosam soluta? Voluptate itaque repudiandae dignissimos?</p>
    </div>
    <div className="choose-card yellow">
      <h3>ullamcorper</h3>
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cumque odio quos repellat architecto officiis? Fugiat consequatur totam quam dolores, inventore laborum rem voluptatum voluptatem vitae, esse dignissimos est. Suscipit, architecto sunt autem earum tempore vitae fugiat aliquam velit, modi unde sapiente neque a eveniet, dolorum impedit cupiditate. Ad, aliquam assumenda.</p>
    </div>
    <div className="choose-card dark">
      <h3>ullamcorper</h3>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor asperiores delectus voluptates quaerat adipisci repellat laudantium consequuntur in? Perspiciatis iusto esse aut fugit id nostrum vitae facilis magni quos, non dolorem, eveniet nam recusandae dolore nemo hic expedita incidunt soluta. Et minus dolores beatae sunt tempore maxime eaque a molestias!</p>
    </div>
    <div className="choose-card yellow">
      <h3>ullamcorper</h3>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A officiis iste hic eos sapiente illum laudantium fugiat est itaque omnis qui sed reprehenderit ab sequi in impedit, libero dolores dolorem numquam eius molestias fugit! Maiores possimus esse, fuga officia fugit quam dolorum inventore pariatur harum sed voluptatum nobis, nihil obcaecati?.</p>
    </div>
  </div>
  <button className="choose-btn">Enroll Now</button>
</div>

      <div className="testimonial-container">
        <h2 className="testimonial-title">Testimonials</h2>
        <div className="carousel">
          <button className="arrow left" onClick={prevSlide}>
            <FontAwesomeIcon icon={faChevronDown} rotation={90} />
          </button>
          <div className="cards-wrapper">
            {visible.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="img-wrapper">
                  <img src={t.img} alt={t.name} />
                  <span className="corner-icon"><FontAwesomeIcon icon={faPen} /></span>
                </div>
                <h3>{t.name}</h3>
                <p className="role">{t.role}</p>
                <p className="stars">
                  {"★".repeat(t.rating)}
                  <span className="empty">{"★".repeat(5 - t.rating)}</span>
                </p>
              </div>
            ))}
          </div>
          <button className="arrow right" onClick={nextSlide}>
            <FontAwesomeIcon icon={faChevronDown} rotation={-90} />
          </button>
        </div>
      </div>

      <div className="footer1">
        <div className="faq-container">
          <h2 className="faq-title">FAQs</h2>
          {faqs.map((question, idx) => (
            <div key={idx} className="faq-item">
              <button className="faq-question" onClick={() => toggleFAQ(idx)}>
                {question}
                <span className="faq-icon">
                  <FontAwesomeIcon icon={openIndex === idx ? faChevronUp : faChevronDown} />
                </span>
              </button>
              {openIndex === idx && (
                <div className="faq-answer">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nec vestibulum magna, et dapibus lacus.</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-logo"><img src={logo1} className="logo" alt="merida logo" /></div>
        <div className="footer-info">
          <div><strong>Contact</strong><p>944422222</p></div>
          <div><strong>Email</strong><p>info@merida.com</p></div>
          <div><strong>Location Map</strong><p>Click here</p></div>
          <div><strong>Address</strong><p>2nd cross,<br />Jayanagar, Bangalore,<br />India</p></div>
        </div>
        <div className="footer-socials">
          <FontAwesomeIcon icon={faGlobe} /> <FontAwesomeIcon icon={faFacebook} /> <FontAwesomeIcon icon={faInstagram} /> <FontAwesomeIcon icon={faTwitter} />
        </div>
      </footer>
    </div>
  );
}

export default Firstpage;

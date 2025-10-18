import React from 'react'
import { Code, Lightbulb, Users, Target } from 'lucide-react'
import './About.css'

const About = () => {
  const features = [
    {
      icon: <Code size={24} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code is my priority.'
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'Innovation',
      description: 'Always exploring new technologies and methodologies to solve problems creatively.'
    },
    {
      icon: <Users size={24} />,
      title: 'Collaboration',
      description: 'Strong believer in teamwork and effective communication in development processes.'
    },
    {
      icon: <Target size={24} />,
      title: 'Goal-Oriented',
      description: 'Focused on delivering results that meet business objectives and user needs.'
    }
  ]

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I'm an aspiring frontend developer, passionate about building clean and 
              user-friendly web experiences. I recently created this portfolio website 
              as my first step into web development and I'm excited to keep learning and 
              improving my skills.
            </p>
            <p className="about-description">
              I'm currently focusing on HTML, CSS, JavaScript, and React, exploring how 
              these tools come together to create interactive and responsive websites. My 
              goal is to grow as a developer, work on real-world projects, and keep expanding 
              my knowledge in modern web technologies.
            </p>
          </div>
          <div className="about-features">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About


/*<div className="about-stats">
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>*/
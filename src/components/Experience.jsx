import React from 'react'
import './Experience.css'

const Experience = () => {
  const Experiences = [
    {
      title: 'Visteon Corporation',
      description: 'Collaborated with cross-functional teams to analyze requirements and improve workflows, fostering strong problem-solving and communication skills. ',
      image: '/Visteon-Logo.png',
      technologies: ['GIT', 'JIRA'],
      liveUrl: '#',
      githubUrl: '#',
      TimePeriod: 'January 2024 - Present',
      featured: true
    },
    {
      title: 'HCL-Tech',
      description: 'Worked as part of a cross-functional team to design, develop, and deploy automation and robotics solutions for manufacturing and testing environments. Gained experience in problem-solving, debugging, and delivering optimized technical solutions.',
      image: '/hcl-tech.png',
      technologies: ['Problem Solving', 'Debugging'],
      liveUrl: '#',
      githubUrl: '#',
      TimePeriod: 'May 2023 - June 2023',
      featured: false
    },
    {
      title: 'Maven Silicon',
      description: 'Worked on edge cutting technologies and helped in robust compatibility and reliability',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: [],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio website showcasing Experiences and skills with smooth animations and modern design.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'CSS', 'HTML'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    }
  ]

  const featuredExperiences = Experiences.filter(Experience => Experience.featured)
  const otherExperiences = Experiences.filter(Experience => !Experience.featured)

  return (
    <section id="Experiences" className="section Experiences">
      <div className="container">
        <h2 className="section-title">Featured Experiences and Projects</h2>
        
        <div className="featured-Experiences">
          {featuredExperiences.map((Experience, index) => (
            <div key={index} className="featured-Experience">
              <div className="Experience-image">
                <img src={Experience.image} alt={Experience.title} />
              </div>
              <div className="Experience-content">
                <h3 className="Experience-title">{Experience.title}</h3>
                <p className="Experience-description">{Experience.description}</p>
                <div className="Experience-technologies">
                  {Experience.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <div className='Experience-timePeriod'>
                  <p>{Experience.TimePeriod}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="other-Experiences-title">Other Experiences</h3>
        <div className="other-Experiences">
          {otherExperiences.map((Experience, index) => (
            <div key={index} className="Experience-card">
              <div className="Experience-header">
                <h4 className="Experience-name">{Experience.title}</h4>
              </div>
              <p className="Experience-desc">{Experience.description}</p>
              <div className="Experience-tech-list">
                {Experience.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-item">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
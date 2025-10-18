import React, { useState, useEffect } from 'react'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  const [typedText, setTypedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  
  
  useEffect(() => {
    const texts = ['Frontend Developer', 'React Specialist', 'UI/UX Enthusiast', 'Problem Solver', 'Team Player']
    const currentText = texts[currentIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentText.length) {
          setTypedText(currentText.slice(0, typedText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(currentText.slice(0, typedText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentIndex((prev) => (prev + 1) % texts.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [typedText, isDeleting, currentIndex])

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Aakash Raja A</span>
            </h1>
            <div className="typing-container">
              <span className="typed-text">{typedText}</span>
              <span className="cursor">|</span>
            </div>
            <p className="hero-description">
              Passionate about creating beautiful, functional, and user-friendly web experiences. 
              I specialize in modern JavaScript frameworks and love turning ideas into reality.
            </p>
            <div className="hero-buttons">
              <a href="#Experiences" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-outline">Get In Touch</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/AakashRaja19" target="_blank" rel="noreferrer" className="social-link">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/aakash-raja-3190b31ba/" target="_blank" rel="noreferrer" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="mailto:aakash.raja.arun@gmail.com" target="_blank" rel="noreferrer" className="social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <ChevronDown size={24} />
        </div>
      </div>
    </section>
  )
}

export default Hero;
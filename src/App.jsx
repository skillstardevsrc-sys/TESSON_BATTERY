import { useState, useEffect, useRef } from 'react';

// --- High-Quality SVG Icons ---
const IconLightning = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-tessonGreen">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const IconSearch = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const IconArrowRight = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const IconPlay = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-tessonGreen">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const IconDeployed = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
    <line x1="6" y1="6" x2="6.01" y2="6"></line>
    <line x1="6" y1="18" x2="6.01" y2="18"></line>
  </svg>
);

const IconGlobe = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

const IconUptime = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
  </svg>
);

const IconAward = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"></circle>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
  </svg>
);

// --- Stage Icons for Innovation Journey ---
const IconStageResearch = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M6 18h12M12 18v-3m0 0a4 4 0 0 0 4-4V7H8v3a4 4 0 0 0 4 4z" />
    <circle cx="12" cy="5" r="1" />
    <path d="M10 11h4M10 8h4" opacity="0.5" />
  </svg>
);

const IconStageEngineering = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <rect x="2" y="2" width="20" height="20" rx="2.5" />
    <line x1="12" y1="2" x2="12" y2="22" strokeDasharray="3 3" opacity="0.4" />
    <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="3 3" opacity="0.4" />
    <circle cx="12" cy="12" r="5" />
    <path d="M12 7v10M7 12h10" />
  </svg>
);

const IconStageTesting = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 11 11 13 15 9" />
  </svg>
);

const IconStageManufacturing = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const IconStageDeployment = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <polyline points="21 16 12 21 3 16 12 11 21 16" />
    <polyline points="3 16 3 8 12 3 21 8 21 16" />
    <line x1="12" y1="21" x2="12" y2="11" />
    <line x1="12" y1="3" x2="12" y2="11" />
    <line x1="12" y1="11" x2="21" y2="8" />
    <line x1="12" y1="11" x2="3" y2="8" />
  </svg>
);

const IconStageRecycling = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M7 11V7h4M17 13v4h-4" />
    <path d="M21 12a9 9 0 0 0-14.76-7L3 8m0 4a9 9 0 0 0 14.76 7l3.24-3" />
  </svg>
);

// --- Tech Feature Icons ---
const IconTechBMS = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
  </svg>
);

const IconTechThermal = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 12c2-3 4-3 6-3s4 3 2 5-4 1-6-2z" />
    <path d="M12 12c-3-2-3-4-3-6s3-4 5-2-1 4-2 6z" />
    <path d="M12 12c-2 3-4 3-6 3s-4-3-2-5 4-1 6 2z" />
    <path d="M12 12c3 2 3 4 3 6s-3 4-5 2 1-4 2-6z" />
  </svg>
);

const IconTechCells = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="18" r="3" />
    <line x1="9" y1="6" x2="15" y2="6" />
    <line x1="9" y1="18" x2="15" y2="18" />
    <line x1="6" y1="9" x2="6" y2="15" />
    <line x1="18" y1="9" x2="18" y2="15" />
  </svg>
);

const IconTechStructure = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconTechProtection = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

// --- Social & Contact Icons ---
const IconLinkedIn = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const IconYouTube = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const IconTwitter = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const IconFacebook = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const IconInstagram = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const IconEmail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconLocation = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

// --- Industry Icons ---
const IconIndEV = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C20.3 8.8 20 4 20 4s-3 1-4 2c-1.1-1.3-3.4-2-6-2-4.4 0-8 3.1-8 7v5c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
    <path d="M9 17h6" />
  </svg>
);

const IconIndMarine = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M2 17h20L19 21H5L2 17z" />
    <path d="M19 17V8L12 3v14" />
    <path d="M12 8h5" />
  </svg>
);

const IconIndSolar = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const IconIndTelecom = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M12 2a10 10 0 0 1 10 10c0 2.2-.7 4.3-2 6" />
    <path d="M12 6a6 6 0 0 1 6 6c0 1.3-.4 2.6-1.2 3.6" />
    <circle cx="12" cy="12" r="1" />
    <path d="M12 13v8M9 22h6" />
    <path d="M2 18a10 10 0 0 1-2-6A10 10 0 0 1 10 2" />
    <path d="M7.2 15.6A6 6 0 0 1 6 12a6 6 0 0 1 6-6" />
  </svg>
);

const IconIndUPS = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
    <line x1="18" y1="6" x2="18.01" y2="6" />
    <line x1="18" y1="18" x2="18.01" y2="18" />
  </svg>
);

const IconIndIndustrial = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const IconIndMedical = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-tessonGreen">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

// --- Hexagon Badge Wrapper ---
const HexagonBadge = ({ children }) => (
  <div className="stage-hexagon-wrapper">
    <svg className="stage-hexagon-svg" viewBox="0 0 100 115" version="1.1" xmlns="http://www.w3.org/2000/svg">
      <polygon 
        points="50,5 95,30 95,85 50,110 5,85 5,30" 
        fill="#080c14" 
        stroke="#a3ff12" 
        strokeWidth="1.5"
      />
    </svg>
    <div className="stage-hexagon-content">
      {children}
    </div>
  </div>
);

// --- Innovation Journey Timeline Component ---
const JourneySection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stages = [
    {
      id: "01",
      title: "Research",
      desc: "Advanced R&D to push the boundaries of battery technology.",
      icon: <IconStageResearch />
    },
    {
      id: "02",
      title: "Engineering",
      desc: "Precision design and smart systems integration.",
      icon: <IconStageEngineering />
    },
    {
      id: "03",
      title: "Testing",
      desc: "Rigorous testing for safety, reliability and performance.",
      icon: <IconStageTesting />
    },
    {
      id: "04",
      title: "Manufacturing",
      desc: "State-of-the-art production with strict quality control.",
      icon: <IconStageManufacturing />
    },
    {
      id: "05",
      title: "Deployment",
      desc: "Global delivery with on-time, in-full execution.",
      icon: <IconStageDeployment />
    },
    {
      id: "06",
      title: "Recycling",
      desc: "Sustainable recycling for a cleaner tomorrow.",
      icon: <IconStageRecycling />
    }
  ];

  return (
    <section ref={sectionRef} id="journey" className={`journey-section ${isVisible ? 'is-visible' : ''}`}>
      <div className="journey-header">
        <div className="journey-header-left">
          <span className="journey-badge">OUR INNOVATION JOURNEY</span>
          <h3 className="journey-title-main">Engineering Excellence<br />At Every Step</h3>
        </div>
        <div className="journey-header-right">
          <p className="journey-desc-main">
            From research to recycling, we build with precision, test with purpose, and deliver with responsibility.
          </p>
        </div>
      </div>

      <div className="journey-steps-container">
        <div className="journey-steps-grid">
          {stages.map((stage, idx) => (
            <div className="journey-step-column" key={stage.id}>
              <div className="stage-icon-row">
                <HexagonBadge>
                  {stage.icon}
                </HexagonBadge>
                
                {/* Horizontal Connector */}
                {idx < stages.length - 1 && (
                  <div className="stage-connector">
                    <div className="connector-line"></div>
                    <div className="connector-node"></div>
                    <div className="connector-arrow">
                      <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                        <polyline points="2 2 6 6 2 10" stroke="#a3ff12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>

              <div className="stage-text-block">
                <span className="stage-number">{stage.id}</span>
                <h4 className="stage-title">{stage.title}</h4>
                <p className="stage-desc">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Products Showcase Section with Carousel ---
const ProductsSection = ({ openInfoModal, onViewAll }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const products = [
    {
      id: "ess-system",
      category: "Energy Storage",
      badge: "ENERGY STORAGE",
      title: "Energy Storage Systems",
      desc: "Scalable ESS for commercial, industrial, and utility-scale energy storage.",
      img: "/prod-ess-system.png",
      specs: [
        { icon: "⚡", label: "Voltage Range", value: "48V – 1000V" },
        { icon: "🔋", label: "Capacity Range", value: "5kWh – 1MWh" },
        { icon: "⏱️", label: "Life Expectancy", value: ">15 Years" }
      ],
      info: "Energy Storage Systems"
    },
    {
      id: "industrial-battery",
      category: "Industrial",
      badge: "INDUSTRIAL BATTERIES",
      title: "Industrial Batteries",
      desc: "Built tough for material handling, AGVs, robotics, and industrial applications.",
      img: "/prod-industrial-battery.png",
      specs: [
        { icon: "⚡", label: "Voltage Range", value: "24V – 80V" },
        { icon: "🔋", label: "Capacity Range", value: "50Ah – 1000Ah" },
        { icon: "🛡️", label: "Protection", value: "IP65 Rated" }
      ],
      info: "Industrial Batteries"
    },
    {
      id: "ev-battery",
      category: "EV Solutions",
      badge: "EV SOLUTIONS",
      title: "EV Battery Packs",
      desc: "High-energy density lithium batteries engineered for EV performance and long life.",
      img: "/prod-ev-battery.png",
      specs: [
        { icon: "⚡", label: "Voltage Range", value: "72V – 800V" },
        { icon: "🔋", label: "Capacity", value: "20Ah – 300Ah" },
        { icon: "♻️", label: "Life Cycles", value: ">6000 Cycles" }
      ],
      info: "EV Battery Packs"
    },
    {
      id: "custom-battery",
      category: "Custom Solutions",
      badge: "CUSTOM SOLUTIONS",
      title: "Custom Battery Solutions",
      desc: "Tailor-made lithium battery solutions designed to fit your unique requirements.",
      img: "/prod-custom-battery.png",
      specs: [
        { icon: "🔧", label: "Custom Design", value: "By Requirement" },
        { icon: "🛡️", label: "Advanced BMS", value: "Fully Integrated" },
        { icon: "✅", label: "Support", value: "End-to-End" }
      ],
      info: "Custom Battery Solutions"
    },
    {
      id: "smart-charger",
      category: "Chargers",
      badge: "SMART CHARGERS",
      title: "Smart Chargers",
      desc: "Intelligent, fast, and safe charging solutions for every application.",
      img: "/prod-smart-charger.png",
      specs: [
        { icon: "⚡", label: "Power Range", value: "1.5kW – 240kW" },
        { icon: "🔌", label: "Output Type", value: "AC / DC" },
        { icon: "🛡️", label: "Protection", value: "Smart BMS" }
      ],
      info: "Smart Chargers"
    }
  ];

  const categories = ["All Products", "EV Solutions", "Energy Storage", "Chargers", "Custom Solutions"];
  const [activeIndex, setActiveIndex] = useState(2);
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [selectedProd, setSelectedProd] = useState(null);

  const handlePrev = () => setActiveIndex(prev => (prev - 1 + products.length) % products.length);
  const handleNext = () => setActiveIndex(prev => (prev + 1) % products.length);

  // Scroll-linked battery frame sequence — direct DOM refs, zero React re-renders
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const lastSrcRef = useRef(''); // tracks relative path to avoid absolute-vs-relative mismatch

  useEffect(() => {
    // Preload: battery role frames 1-250, split frames 21-200
    for (let i = 1; i <= 250; i++) {
      const preImgA = new Image();
      preImgA.src = `/battery role/ezgif-frame-${String(i).padStart(3, '0')}.png`;
    }
    for (let i = 21; i <= 200; i++) {
      const preImgB = new Image();
      preImgB.src = `/split/ezgif-frame-${String(i).padStart(3, '0')}.png`;
    }
  }, []);

  useEffect(() => {
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;
    let animationFrameId = null;

    const loop = () => {
      const diff = targetScroll - currentScroll;
      if (Math.abs(diff) < 0.1) {
        currentScroll = targetScroll;
        animationFrameId = null;
      } else {
        // Slow down the transition to give it a nice deceleration/inertia effect
        currentScroll += diff * 0.06;
        animationFrameId = window.requestAnimationFrame(loop);
      }

      const container = containerRef.current;
      const imgEl = imgRef.current;
      const techPlaceholder = document.getElementById('tech-img-placeholder');
      const explodedImg = techPlaceholder ? techPlaceholder.querySelector('.exploded-img') : null;

      if (!container || !imgEl || !techPlaceholder) {
        return;
      }

      if (window.innerWidth < 1024) {
        imgEl.style.transform = '';
        if (explodedImg) explodedImg.style.opacity = '1';
        return;
      }

      const rectContainer = container.getBoundingClientRect();
      const rectTarget = techPlaceholder.getBoundingClientRect();
      const wrapper = document.querySelector('.tech-pin-wrapper');
      if (!wrapper) {
        return;
      }
      const rectWrapper = wrapper.getBoundingClientRect();
      const realScroll = window.scrollY;

      // Compute startScroll (when container reaches 25% of viewport height from the top)
      const startScroll = realScroll + rectContainer.top - window.innerHeight * 0.25;

      // Compute landScroll (when wrapper reaches top of viewport, i.e. sticky locking starts)
      const landScroll = realScroll + rectWrapper.top;

      // Compute endScroll (4 viewport heights of scrolling for split animation)
      const endScroll = landScroll + window.innerHeight * 4;

      // Compute document relative positions (constant during scroll)
      const containerDocTop = realScroll + rectContainer.top;
      const containerDocLeft = window.scrollX + rectContainer.left;
      const targetDocTop = realScroll + rectTarget.top;
      const targetDocLeft = window.scrollX + rectTarget.left;

      const diffX = targetDocLeft + rectTarget.width / 2 - (containerDocLeft + rectContainer.width / 2);
      const diffY = targetDocTop + rectTarget.height / 2 - (containerDocTop + rectContainer.height / 2);
      const scale = rectTarget.width / rectContainer.width;

      let progress1 = 0;
      let progress2 = 0;

      if (currentScroll <= startScroll) {
        progress1 = 0;
        progress2 = 0;
      } else if (currentScroll <= landScroll) {
        progress1 = (currentScroll - startScroll) / (landScroll - startScroll);
        progress2 = 0;
      } else if (currentScroll <= endScroll) {
        progress1 = 1;
        progress2 = (currentScroll - landScroll) / (endScroll - landScroll);
      } else {
        progress1 = 1;
        progress2 = 1;
      }

      const splitFrameImg = document.getElementById('split-frame-img');

      if (progress1 < 1) {
        // ---- Phase 1: Battery role frames — fly down into tech section ----
        if (splitFrameImg) splitFrameImg.style.display = 'none';
        imgEl.style.opacity = '1';

        const frameNum1 = Math.min(250, Math.max(1, Math.floor(progress1 * 249) + 1));
        const padded1 = String(frameNum1).padStart(3, '0');
        const newSrc1 = `/battery role/ezgif-frame-${padded1}.png`;
        if (lastSrcRef.current !== newSrc1) {
          imgEl.src = newSrc1;
          lastSrcRef.current = newSrc1;
        }

        const tx = progress1 * diffX;
        const ty = progress1 * diffY;
        const s  = 1 + progress1 * (scale - 1);
        imgEl.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;

      } else {
        // ---- Phase 2: Split frames — static in tech section ----
        imgEl.style.opacity = '0'; // hide flying battery

        if (splitFrameImg) {
          splitFrameImg.style.display = 'block';
          // Frames 21-200 (180 frames, first 20 deleted)
          const frameNum2 = Math.min(200, Math.max(21, Math.floor(progress2 * 179) + 21));
          const padded2 = String(frameNum2).padStart(3, '0');
          const newSrc2 = `/split/ezgif-frame-${padded2}.png`;
          if (lastSrcRef.current !== newSrc2) {
            splitFrameImg.src = newSrc2;
            lastSrcRef.current = newSrc2;
          }

          // Smooth size increase
          const targetScale = 3.8;
          const scaleFactor = 1 + progress2 * (targetScale - 1);
          splitFrameImg.style.transform = `scale(${scaleFactor})`;
        }
      }
    };

    const handleScroll = () => {
      targetScroll = window.scrollY;
      if (!animationFrameId) {
        animationFrameId = window.requestAnimationFrame(loop);
      }
    };

    const handleResize = () => {
      targetScroll = window.scrollY;
      currentScroll = window.scrollY;
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      loop();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    
    // Initial update
    loop();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  const features = [
    {
      title: "High Energy Density",
      sub: "More power in less space",
      stat: "800V Max",
      svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
    },
    {
      title: "Advanced Safety",
      sub: "Multi-layer BMS protection",
      stat: "IP65 Rated",
      svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    },
    {
      highlight: true,
      img: "/prod-ev-battery.png",
      imgAlt: "Tesson EV Battery Pack"
    },
    {
      title: "Fast Charging",
      sub: "240kW peak charge speed",
      stat: "240kW",
      svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="23" y1="13" x2="23" y2="11"/><polyline points="11 6 7 12 13 12 9 18"/><path d="M5 18H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.19M15 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.19"/></svg>
    },
    {
      title: "Sustainable Future",
      sub: "Clean. Reliable. Responsible.",
      stat: "Carbon–0",
      svg: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    },
  ];


  return (
    <section ref={sectionRef} id="products" className={`products-section ${isVisible ? 'is-visible' : ''}`}>

      {/* Header */}
      <div className="products-header">
        <div className="products-header-left">
          <span className="products-badge-main">OUR PRODUCTS</span>
          <h3 className="products-title-main">Advanced Energy Solutions<br />Built for <span className="products-title-accent">Performance</span></h3>
          <p className="products-subtitle">From electric vehicles to grid-scale storage, our lithium battery systems deliver unmatched power, safety, and reliability.</p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="products-tabs-row">
        {categories.map(cat => (
          <button
            key={cat}
            className={`product-tab-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
        <a href="#" className="view-all-link-tab" onClick={(e) => { e.preventDefault(); onViewAll(); }}>
          View All Products
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
      </div>

      {/* Cards Carousel */}
      <div className="products-cards-row">
        <button className="prod-nav-btn" onClick={handlePrev} aria-label="Previous">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        </button>

        <div className="products-cards-track">
          {products.map((prod, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={prod.id}
                className={`prod-card ${isActive ? 'prod-card-active' : ''}`}
                onClick={() => { setActiveIndex(idx); setSelectedProd(prod); }}
              >
                <span className="prod-card-badge">{prod.badge}</span>
                <div className="prod-card-img-wrap">
                  <img src={prod.img} alt={prod.title} className="prod-card-img" loading="lazy" />
                </div>
                <div className="prod-card-body">
                  <h4 className="prod-card-title">{prod.title}</h4>
                  <p className="prod-card-desc">{prod.desc}</p>
                  <ul className="prod-spec-list">
                    {prod.specs.map((spec, si) => (
                      <li key={si} className="prod-spec-item">
                        <span className="prod-spec-icon">{spec.icon}</span>
                        <div className="prod-spec-text">
                          <span className="prod-spec-value">{spec.value}</span>
                          <span className="prod-spec-label">{spec.label}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#"
                    className={`prod-view-btn ${isActive ? 'prod-view-btn-active' : ''}`}
                    onClick={(e) => { e.preventDefault(); openInfoModal(prod.info, `Explore the full specifications and applications for our ${prod.title}. Contact our San Jose engineering team for custom configurations.`); }}
                  >
                    <span>View Details</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <button className="prod-nav-btn" onClick={handleNext} aria-label="Next">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </div>

      {/* Product Detail Bottom-Sheet Modal */}
      {selectedProd && (
        <div className="prod-detail-overlay" onClick={() => setSelectedProd(null)}>
          <div className="prod-detail-sheet" onClick={e => e.stopPropagation()}>
            <button className="prod-detail-close" onClick={() => setSelectedProd(null)}>&times;</button>
            <div className="prod-detail-img-wrap">
              <img src={selectedProd.img} alt={selectedProd.title} className="prod-detail-img" />
              <div className="prod-detail-img-grad" />
              <span className="prod-detail-badge">{selectedProd.badge}</span>
            </div>
            <div className="prod-detail-body">
              <h3 className="prod-detail-title">{selectedProd.title}</h3>
              <p className="prod-detail-desc">{selectedProd.desc}</p>
              <div className="prod-detail-specs">
                {selectedProd.specs.map((spec, i) => (
                  <div key={i} className="prod-detail-spec-chip">
                    <span className="prod-detail-spec-icon">{spec.icon}</span>
                    <div className="prod-detail-spec-text">
                      <span className="prod-detail-spec-val">{spec.value}</span>
                      <span className="prod-detail-spec-lbl">{spec.label}</span>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#" className="prod-detail-cta" onClick={e => { e.preventDefault(); setSelectedProd(null); openInfoModal(selectedProd.info, `Explore the full specifications and applications for our ${selectedProd.title}. Contact our San Jose engineering team for custom configurations.`); }}>
                View Full Details
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Feature Strip */}
      <div className="products-features-strip">
        {features.map((f, i) =>
          f.highlight ? (
            <div key={i} ref={containerRef} className="prod-feature-item prod-feature-center">
              <img
                ref={imgRef}
                src="/battery role/ezgif-frame-001.png"
                alt=""
                className="prod-feature-center-img scroll-animated-battery"
                onError={(e) => {
                  // Instantly skip to split folder (frame 021, first available) if any deleted frame is requested
                  e.target.src = '/split/ezgif-frame-021.png';
                  lastSrcRef.current = '/split/ezgif-frame-021.png';
                }}
                style={{ zIndex: 999, position: 'relative', pointerEvents: 'none', transformOrigin: 'center center' }}
              />
            </div>
          ) : (
            <div key={i} className="prod-feature-item">
              <div className="prod-feature-icon-wrap">
                {f.svg}
              </div>
              <div>
                <div className="prod-feature-stat">{f.stat}</div>
                <div className="prod-feature-title">{f.title}</div>
                <div className="prod-feature-sub">{f.sub}</div>
              </div>
            </div>
          )
        )}
      </div>

    </section>
  );
};

// --- Inside Every Tesson Battery Technology Section ---
const TechnologySection = ({ openInfoModal }) => {
  const techItems = [
    {
      id: "01",
      code: "BMS",
      title: "Intelligent BMS",
      desc: "Real-time monitoring and protection.",
      icon: <IconTechBMS />
    },
    {
      id: "02",
      code: "D2",
      title: "Thermal Management",
      desc: "Advanced cooling for optimal performance.",
      icon: <IconTechThermal />
    },
    {
      id: "03",
      code: "D3",
      title: "Premium Cells",
      desc: "High density, long life lithium cells.",
      icon: <IconTechCells />
    },
    {
      id: "04",
      code: "D4",
      title: "Structural Design",
      desc: "Engineered for safety and durability.",
      icon: <IconTechStructure />
    },
    {
      id: "05",
      code: "D5",
      title: "Smart Protection",
      desc: "Multi-layer protection for every condition.",
      icon: <IconTechProtection />
    }
  ];

  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className="tech-pin-wrapper">
      <section id="technology" className="tech-section">
        <div className="tech-grid">
          {/* Left text column */}
          <div className="tech-col-left">
            <span className="tech-badge-main">
              <span className="green-dot"></span>
              INSIDE EVERY TESSON BATTERY
            </span>
            <h3 className="tech-title-main">Technology<br />That Powers More</h3>
            <a href="#" className="btn-tech-more" onClick={(e) => { e.preventDefault(); openInfoModal('Tesson Advanced Battery Technology', 'Tesson Energy batteries feature: \n\n- High-Density Chemistries: Advanced LFP (Lithium Iron Phosphate) and NMC cells for custom power requirements. \n\n- Smart BMS: Real-time cell balancing, state-of-health (SOH) predictive models, and active safety switches. \n\n- Thermal Management: Advanced cooling and isolation barriers to prevent thermal runaway. \n\n- Robust Enclosures: IP67-certified metallic shell design built to resist moisture, shock, and vibration.'); }}>
              <span>Learn More About Technology</span>
              <IconArrowRight size={16} />
            </a>
          </div>

          {/* Center: Exploded view image with overlay lines */}
          <div className="tech-col-center">
            <div className="exploded-image-wrapper" id="tech-img-placeholder">
              {/* Split frame display — shown during Phase 2 (locked split animation), no transform needed */}
              <img
                id="split-frame-img"
                src=""
                alt=""
                className="exploded-img"
                style={{ display: 'none' }}
              />
              {/* SVG Overlay Lines pointing to parts */}
              <div className="tech-lines-overlay">
                <svg className="tech-svg-lines" viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Line 1 (BMS - top layer) */}
                  <path d="M70,80 L250,80" className={`tech-line-path ${hoveredIdx === 0 ? 'active' : ''}`} />
                  <circle cx="70" cy="80" r="3" className={`tech-line-dot ${hoveredIdx === 0 ? 'active' : ''}`} />
                  <circle cx="250" cy="80" r="4" className={`tech-line-anchor ${hoveredIdx === 0 ? 'active' : ''}`} />

                  {/* Line 2 (Thermal - casing/cooling layer) */}
                  <path d="M120,150 L250,150" className={`tech-line-path ${hoveredIdx === 1 ? 'active' : ''}`} />
                  <circle cx="120" cy="150" r="3" className={`tech-line-dot ${hoveredIdx === 1 ? 'active' : ''}`} />
                  <circle cx="250" cy="150" r="4" className={`tech-line-anchor ${hoveredIdx === 1 ? 'active' : ''}`} />

                  {/* Line 3 (Cells - middle layer) */}
                  <path d="M100,220 L250,220" className={`tech-line-path ${hoveredIdx === 2 ? 'active' : ''}`} />
                  <circle cx="100" cy="220" r="3" className={`tech-line-dot ${hoveredIdx === 2 ? 'active' : ''}`} />
                  <circle cx="250" cy="220" r="4" className={`tech-line-anchor ${hoveredIdx === 2 ? 'active' : ''}`} />

                  {/* Line 4 (Structure - bottom layers/case) */}
                  <path d="M110,290 L250,290" className={`tech-line-path ${hoveredIdx === 3 ? 'active' : ''}`} />
                  <circle cx="110" cy="290" r="3" className={`tech-line-dot ${hoveredIdx === 3 ? 'active' : ''}`} />
                  <circle cx="250" cy="290" r="4" className={`tech-line-anchor ${hoveredIdx === 3 ? 'active' : ''}`} />

                  {/* Line 5 (Protection - tray base) */}
                  <path d="M120,360 L250,360" className={`tech-line-path ${hoveredIdx === 4 ? 'active' : ''}`} />
                  <circle cx="120" cy="360" r="3" className={`tech-line-dot ${hoveredIdx === 4 ? 'active' : ''}`} />
                  <circle cx="250" cy="360" r="4" className={`tech-line-anchor ${hoveredIdx === 4 ? 'active' : ''}`} />
                </svg>
              </div>
            </div>
          </div>

          {/* Right column: Interactive list */}
          <div className="tech-col-right">
            <div className="tech-features-list">
              {techItems.map((item, idx) => (
                <div 
                  className={`tech-feature-item ${hoveredIdx === idx ? 'hovered' : ''}`} 
                  key={item.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <div className="tech-feature-icon-wrapper">
                    {item.icon}
                  </div>
                  <div className="tech-feature-info">
                    <div className="tech-feature-number-row">
                      <span className="tech-feature-num">{item.id}</span>
                      <span className="tech-feature-code">{item.code}</span>
                    </div>
                    <h4 className="tech-feature-title">{item.title}</h4>
                    <p className="tech-feature-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Industries Section ---
const IndustriesSection = () => {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const industries = [
    {
      id: "ev",
      label: "Electric Vehicle",
      icon: <IconIndEV />,
      bg: "/ind-ev.png"
    },
    {
      id: "marine",
      label: "Marine",
      icon: <IconIndMarine />,
      bg: "/ind-marine.png"
    },
    {
      id: "solar",
      label: "Solar Energy",
      icon: <IconIndSolar />,
      bg: "/ind-solar.png"
    },
    {
      id: "telecom",
      label: "Telecom",
      icon: <IconIndTelecom />,
      bg: "/ind-telecom.png"
    },
    {
      id: "ups",
      label: "UPS & Backup",
      icon: <IconIndUPS />,
      bg: "/ind-ups.png"
    },
    {
      id: "industrial",
      label: "Industrial",
      icon: <IconIndIndustrial />,
      bg: "/ind-industrial.png"
    },
    {
      id: "medical",
      label: "Medical",
      icon: <IconIndMedical />,
      bg: "/ind-medical.png"
    }
  ];

  return (
    <section id="industries" className="industries-section" ref={sectionRef}>
      <div className="industries-header">
        <span className="industries-badge-main">POWERING MULTIPLE INDUSTRIES</span>
        <h3 className="industries-title-main">One Energy Solution<br />Countless Possibilities</h3>
      </div>

      <div className={`industries-grid ${animate ? 'animate-spread' : ''}`}>
        {industries.map((ind) => (
          <div className="industry-card" key={ind.id}>
            <div 
              className="industry-card-bg" 
              style={{ backgroundImage: `url(${ind.bg})` }}
            ></div>
            <div className="industry-card-overlay"></div>
            
            <div className="industry-card-content">
              <div className="industry-icon-circle">
                {ind.icon}
              </div>
              <h4 className="industry-card-label">{ind.label}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- Global Impact Stats Section ---
const StatsSection = () => {
  const stats = [
    { value: "500+", label: "MWh Deployed" },
    { value: "50+", label: "Countries" },
    { value: "250+", label: "Projects" },
    { value: "100+", label: "Global Partners" },
    { value: "1000+", label: "Happy Customers" },
    { value: "15M+", label: "KG CO2 Saved" }
  ];

  return (
    <section id="impact" className="stats-journey-section">
      <div className="stats-journey-grid">
        <div className="stats-journey-left">
          <span className="stats-journey-badge">GLOBAL IMPACT</span>
          <h3 className="stats-journey-title">Numbers That<br />Define Our Journey</h3>
          <div className="title-underline-green"></div>
        </div>
        <div className="stats-journey-right">
          {stats.map((stat, idx) => (
            <div className="stat-circle-card" key={idx}>
              <div className="stat-circle-glow">
                <span className="stat-circle-val">{stat.value}</span>
              </div>
              <span className="stat-circle-lbl">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Info Dashboard Section (Testimonials, Certifications, Presence) ---
const DashboardSection = ({ openInfoModal }) => {
  const certs = [
    { code: "ISO", label: "ISO 9001:2015" },
    { code: "CE", label: "CE Certified" },
    { code: "RoHS", label: "RoHS Compliant" },
    { code: "UN38.3", label: "UN38.3 Certified" },
    { code: "IEC", label: "IEC 62619" }
  ];

  return (
    <section className="dashboard-section">
      <div className="dashboard-grid">
        {/* Testimonials Panel */}
        <div className="dash-panel testimonial-panel">
          <span className="dash-panel-badge">WHAT OUR PARTNERS SAY</span>
          <div className="quote-mark-icon">“</div>
          <p className="testimonial-text">
            Tesson Energy delivers not just products, but reliability, innovation and partnership that drives our business forward.
          </p>
          <div className="testimonial-author">
            <img src="/arun-kumar.png" alt="Arun Kumar" className="author-img" />
            <div className="author-info">
              <h4 className="author-name">Arun Kumar</h4>
              <span className="author-title">CTO, GreenDrive Mobility</span>
            </div>
            <div className="carousel-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>

        {/* Certifications Panel */}
        <div className="dash-panel certifications-panel">
          <span className="dash-panel-badge">CERTIFICATIONS</span>
          <div className="certs-row">
            {certs.map((cert, idx) => (
              <div className="cert-item-col" key={idx}>
                <div className="cert-circle">
                  <span className="cert-code">{cert.code}</span>
                </div>
                <span className="cert-label">{cert.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Presence Panel */}
        <div className="dash-panel presence-panel" style={{ backgroundImage: "url(/world-map.png)" }}>
          <div className="presence-overlay"></div>
          <div className="presence-content">
            <span className="dash-panel-badge">GLOBAL PRESENCE</span>
            {/* Presence markers */}
            <div className="presence-marker marker-1"></div>
            <div className="presence-marker marker-2"></div>
            <div className="presence-marker marker-3"></div>
            <div className="presence-marker marker-4"></div>
            
            <a href="#" className="btn-presence-map" onClick={(e) => { e.preventDefault(); openInfoModal('Global Distribution Network Map', 'Tesson Energy features global logistics hubs and service centers: \n\n- North America: San Jose HQ (CA), Detroit Technical Center (MI), and Houston Logistics Hub (TX). \n\n- Europe: Frankfurt Office (Germany) & Rotterdam Distribution Depot (Netherlands). \n\n- Asia-Pacific: Chennai Engineering Facility (India), Shanghai Manufacturing Plant (China), and Tokyo Service Center (Japan). \n\n- Australia: Sydney Support Center.'); }}>
              <span>View Presence Map</span>
              <IconArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Chevron Icon Helper ---
const IconChevronDown = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

// --- FAQ Section ---
const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What types of battery solutions does Tesson Energy manufacture in California?",
      answer: "Tesson Energy manufactures high-performance custom lithium-ion battery packs, commercial and industrial Energy Storage Systems (ESS), electric vehicle (EV) battery packs, and smart high-efficiency chargers. Headquartered in San Jose, California, our engineering team custom-designs LFP (Lithium Iron Phosphate) and NMC cell integrations optimized for high density, thermal safety, and peak load shifting."
    },
    {
      question: "How does Tesson Energy's Smart Battery Management System (BMS) ensure thermal safety?",
      answer: "Our intelligent BMS provides real-time monitoring of voltage, current, and cell temperatures. Engineered with multi-layer smart protection, it mitigates thermal runaway risk, balances battery cells dynamically, and extends cycle life by up to 150%. This advanced battery protection is vital for renewable energy storage, solar microgrids, and electric vehicle drivetrains."
    },
    {
      question: "Are Tesson Energy lithium battery packs certified for global deployment and transportation?",
      answer: "Yes. All Tesson Energy lithium battery products are fully certified under UN38.3 for safe transportation, CE for European market compliance, RoHS for environmental safety, and manufactured under ISO 9001:2015 quality standards. Our ESS models also comply with IEC 62619 safety benchmarks, making them approved for global industrial, marine, and telecommunication deployments."
    },
    {
      question: "Can Tesson Energy customize lithium-ion battery packs for specific industrial applications?",
      answer: "Absolutely. Tesson Energy specializes in custom battery engineering. We design custom voltage configurations, enclosure shapes, and communication protocols (CANbus, Modbus, RS485) tailored for heavy industrial machinery, marine propulsion systems, off-grid telecom towers, and hospital backup power grids."
    },
    {
      question: "What sustainability practices does Tesson Energy follow in battery manufacturing?",
      answer: "Sustainability is central to Tesson Energy. From sourcing eco-friendly raw materials to implementing closed-loop battery recycling programs, we minimize carbon footprint at every lifecycle stage. Our energy storage projects have successfully saved over 15 million kilograms of CO2 emissions globally, supporting global net-zero goals."
    }
  ];

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <span className="faq-badge">FREQUENTLY ASKED QUESTIONS</span>
        <h3 className="faq-title-main">FAQ: Key Insights Into Tesson Battery Technology</h3>
        <div className="title-underline-green faq-underline"></div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                className={`faq-item ${isOpen ? 'active' : ''}`} 
                key={index}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question-row">
                  <h4 className="faq-question-text">{faq.question}</h4>
                  <div className="faq-icon-wrapper">
                    <IconChevronDown size={20} />
                  </div>
                </div>
                <div className="faq-answer-row">
                  <p className="faq-answer-text">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- Footer CTA Banner Section ---
const CtaBannerSection = ({ setActiveModal }) => {
  return (
    <section className="cta-banner-section">
      <div 
        className="cta-banner-container" 
        style={{ backgroundImage: "url(/cta-banner-bg.png)" }}
      >
        <div className="cta-banner-overlay"></div>
        <div className="cta-banner-grid">
          <div className="cta-banner-left">
            <span className="cta-badge-power">READY TO POWER WHAT'S NEXT?</span>
            <div className="cta-line-divider"></div>
          </div>
          <div className="cta-banner-center">
            <h3 className="cta-banner-title">Let's Build Tomorrow Together</h3>
            <p className="cta-banner-desc">
              Whether you need a standard product or a fully customized energy solution, our team is ready to bring your vision to life.
            </p>
          </div>
          <div className="cta-banner-right">
            <a href="#" className="btn-cta-quote" onClick={(e) => { e.preventDefault(); setActiveModal('quote'); }}>
              <span>Request a Quote</span>
              <IconArrowRight size={18} />
            </a>
            <a href="#impact" className="btn-cta-dealer">
              <span>Find a Dealer</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Brand Footer Section ---
const FooterSection = ({ setActiveModal, openInfoModal }) => {
  return (
    <footer className="brand-footer">
      <div className="footer-grid">
        {/* Bio & Logo Column */}
        <div className="footer-col bio-col">
          <div className="footer-logo-container">
            <img src="/logo.png" alt="Tesson Energy Logo" className="footer-logo-img" />
            <div className="footer-logo-text">
              <h4 className="footer-logo-title">TESSON</h4>
              <span className="footer-logo-subtitle">ENERGY</span>
            </div>
          </div>
          <p className="footer-bio-text">
            Delivering next-generation lithium battery solutions for a sustainable and electrified world. Engineered. Reliable. Responsible.
          </p>
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" title="LinkedIn">
              <IconLinkedIn />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" title="YouTube">
              <IconYouTube />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" title="Twitter">
              <IconTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" title="Facebook">
              <IconFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" title="Instagram">
              <IconInstagram />
            </a>
          </div>
        </div>

        {/* Products Column */}
        <div className="footer-col links-col">
          <h4 className="footer-col-title">Products</h4>
          <ul className="footer-links-list">
            <li><a href="#products">EV Battery Packs</a></li>
            <li><a href="#products">Energy Storage Systems</a></li>
            <li><a href="#products">Industrial Batteries</a></li>
            <li><a href="#products">Smart Chargers</a></li>
            <li><a href="#products">Custom Solutions</a></li>
          </ul>
        </div>

        {/* Industries Column */}
        <div className="footer-col links-col">
          <h4 className="footer-col-title">Industries</h4>
          <ul className="footer-links-list">
            <li><a href="#industries">Electric Vehicle</a></li>
            <li><a href="#industries">Marine</a></li>
            <li><a href="#industries">Solar Energy</a></li>
            <li><a href="#industries">Telecom</a></li>
            <li><a href="#industries">Industrial</a></li>
            <li><a href="#industries">Medical</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="footer-col links-col">
          <h4 className="footer-col-title">Company</h4>
          <ul className="footer-links-list">
            <li><a href="#journey">About Us</a></li>
            <li><a href="#technology">Technology</a></li>
            <li><a href="#impact">Certifications</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); openInfoModal('Careers at Tesson Energy', 'Join our team of elite battery engineers, software developers, and sustainability pioneers! We have open positions in San Jose (CA), Detroit (MI), and Munich (Germany). Send your resume to careers@tessonenergy.com.'); }}>Careers</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); openInfoModal('Latest Tesson Energy News', 'Keep up with our latest battery technology developments: \n\n- June 2026: Tesson Energy completes deployment of a 50MWh LFP energy storage microgrid in Arizona. \n\n- May 2026: Unveiling our next-generation liquid-cooled heavy-duty EV battery pack. \n\n- March 2026: Tesson partners with solar microgrid developers to deploy smart backup solutions across India.'); }}>News & Blog</a></li>
          </ul>
        </div>

        {/* Support Column */}
        <div className="footer-col links-col">
          <h4 className="footer-col-title">Support</h4>
          <ul className="footer-links-list">
            <li><a href="#impact">Find a Dealer</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveModal('quote'); }}>Get a Quote</a></li>
            <li><a href="#faq">Contact Us</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        {/* Contact Us Column */}
        <div className="footer-col contact-col">
          <h4 className="footer-col-title">Contact Us</h4>
          <ul className="footer-contact-list">
            <li className="contact-item">
              <div className="contact-icon-circle">
                <IconEmail />
              </div>
              <a href="mailto:info@tessonenergy.com" className="contact-item-text">
                info@tessonenergy.com
              </a>
            </li>
            <li className="contact-item">
              <div className="contact-icon-circle">
                <IconPhone />
              </div>
              <a href="tel:+14085550140" className="contact-item-text">
                +1 (408) 555-0140
              </a>
            </li>
            <li className="contact-item">
              <div className="contact-icon-circle">
                <IconLocation />
              </div>
              <span className="contact-item-text">
                San Jose, CA, USA
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright-bar">
        <span className="copyright-text">
          © 2026 TESSON Energy. All rights reserved.
        </span>
        <div className="copyright-links">
          <a href="#" onClick={(e) => { e.preventDefault(); openInfoModal('Privacy Policy', 'Tesson Energy respects your privacy. We collect only necessary corporate information for product requests. We never sell your data to third parties. For full policy terms, contact privacy@tessonenergy.com.'); }}>Privacy Policy</a>
          <span className="copyright-divider">|</span>
          <a href="#" onClick={(e) => { e.preventDefault(); openInfoModal('Terms of Service', 'Welcome to Tesson Energy. All technical content, drawings, and specs are copyright Tesson Energy 2026. Custom engineering agreements are subject to local state laws of California, USA.'); }}>Terms of Service</a>
          <span className="copyright-divider">|</span>
          <a href="#" onClick={(e) => { e.preventDefault(); openInfoModal('Sitemap', 'Tesson Energy Site Directory: \n\n1. Home: Hero banner and video introduction. \n\n2. Journey: Our 6-stage engineering and deployment timeline. \n\n3. Products: Prismatic battery packs, ESS systems, and chargers carousel. \n\n4. Technology: Interactive exploded CAD model of cell safety. \n\n5. Industries: 7 key vertical segments powered by Tesson. \n\n6. Global Impact: Operations statistics, ISO certifications, and presence map. \n\n7. FAQ: Key customer Q&As optimized for search queries.'); }}>Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

// --- Interactive Futuristic SVG Battery Component ---
const AnimatedSvgBattery = () => {
  return (
    <div className="battery-svg-wrapper">
      <svg width="100%" height="100%" viewBox="0 0 200 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Definitions for Gradients and Filters */}
        <defs>
          <linearGradient id="metalBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#121824" />
            <stop offset="25%" stopColor="#2c3548" />
            <stop offset="50%" stopColor="#0b0e14" />
            <stop offset="75%" stopColor="#2c3548" />
            <stop offset="100%" stopColor="#121824" />
          </linearGradient>
          <linearGradient id="glassCap" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1a2333" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#4a5a78" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1a2333" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="neonGreenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a3ff12" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.2" />
          </linearGradient>
          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glowFaint" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Metallic Base Platform */}
        <ellipse cx="100" cy="295" rx="75" ry="18" fill="#0d111a" stroke="#2c3548" strokeWidth="2" />
        <ellipse cx="100" cy="295" rx="60" ry="12" fill="#070a0f" stroke="#a3ff12" strokeWidth="1" strokeOpacity="0.4" filter="url(#glowFaint)" />
        {/* Base glow pulse */}
        <ellipse cx="100" cy="295" rx="50" ry="8" fill="none" stroke="#a3ff12" strokeWidth="2" filter="url(#neonGlow)">
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite" />
          <animate attributeName="rx" values="45;55;45" dur="4s" repeatCount="indefinite" />
        </ellipse>

        {/* Outer Body Structure */}
        {/* Main Cylinder Column */}
        <path d="M35,60 C35,60 35,275 35,275 C35,285 165,285 165,275 C165,275 165,60 165,60 C165,50 35,50 35,60 Z" fill="url(#metalBody)" stroke="#4a5a78" strokeWidth="2.5" />

        {/* Core Glowing Core Panel */}
        <rect x="55" y="70" width="90" height="190" rx="10" fill="#06090f" stroke="#1d2636" strokeWidth="2" />
        {/* Interior Green Ambient Light */}
        <rect x="58" y="73" width="84" height="184" rx="8" fill="url(#neonGreenGlow)" opacity="0.15" />

        {/* Core Cell Segments (Lithium Stack) */}
        <g opacity="0.85">
          {/* Cell 1 */}
          <rect x="68" y="85" width="64" height="10" rx="2" fill="#0c1017" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="71" y="87" width="58" height="6" rx="1" fill="#a3ff12" filter="url(#glowFaint)">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
          </rect>

          {/* Cell 2 */}
          <rect x="68" y="105" width="64" height="10" rx="2" fill="#0c1017" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="71" y="107" width="58" height="6" rx="1" fill="#a3ff12" filter="url(#glowFaint)">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
          </rect>

          {/* Cell 3 */}
          <rect x="68" y="125" width="64" height="10" rx="2" fill="#0c1017" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="71" y="127" width="58" height="6" rx="1" fill="#a3ff12" filter="url(#glowFaint)">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="1.8s" repeatCount="indefinite" />
          </rect>

          {/* Cell 4 */}
          <rect x="68" y="145" width="64" height="10" rx="2" fill="#0c1017" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="71" y="147" width="58" height="6" rx="1" fill="#a3ff12" filter="url(#glowFaint)">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
          </rect>

          {/* Cell 5 */}
          <rect x="68" y="165" width="64" height="10" rx="2" fill="#0c1017" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="71" y="167" width="58" height="6" rx="1" fill="#a3ff12" filter="url(#glowFaint)">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite" />
          </rect>

          {/* Cell 6 (Inactive/Charging style at bottom) */}
          <rect x="68" y="185" width="64" height="10" rx="2" fill="#0c1017" stroke="#22c55e" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="71" y="187" width="58" height="6" rx="1" fill="#a3ff12" opacity="0.3" />
        </g>

        {/* Glowing Center Lightning Bolt */}
        <path d="M104,115 L90,140 L101,140 L96,170 L110,145 L99,145 Z" fill="#a3ff12" filter="url(#neonGlow)">
          <animate attributeName="opacity" values="0.75;1;0.75" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="transform" type="scale" values="1;1.03;1" additive="sum" pivot="100 142" dur="1.5s" repeatCount="indefinite" />
        </path>

        {/* Branding Label on Core */}
        <text x="100" y="228" fill="#ffffff" fontFamily="'Orbitron', sans-serif" fontWeight="700" fontSize="10" textAnchor="middle" letterSpacing="2">TESSON</text>
        <text x="100" y="240" fill="#a3ff12" fontFamily="'Orbitron', sans-serif" fontWeight="600" fontSize="7" textAnchor="middle" letterSpacing="1">ENERGY</text>

        {/* Top Metallic Cap */}
        <path d="M40,55 C40,55 40,40 40,40 C40,32 160,32 160,40 C160,40 160,55 160,55 Z" fill="url(#metalBody)" stroke="#4a5a78" strokeWidth="2" />
        {/* Top Cap Tip Pin */}
        <rect x="92" y="23" width="16" height="10" rx="2" fill="url(#metalBody)" stroke="#4a5a78" strokeWidth="1.5" />
        {/* Top indicator light */}
        <circle cx="100" cy="22" r="3" fill="#a3ff12" filter="url(#glowFaint)">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.5s" repeatCount="indefinite" />
        </circle>

        {/* Vertical Corner Ribs / Grips (Adds depth) */}
        <path d="M35,60 C37,60 37,275 35,275" stroke="#718096" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M165,60 C163,60 163,275 165,275" stroke="#718096" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M46,65 L46,270" stroke="#1d2636" strokeWidth="3" opacity="0.6" />
        <path d="M154,65 L154,270" stroke="#1d2636" strokeWidth="3" opacity="0.6" />

        {/* Glass Reflection Overlay (Highlights) */}
        <path d="M58,73 Q70,90 58,150" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" opacity="0.15" />
        <path d="M142,73 Q130,90 142,150" stroke="#ffffff" strokeWidth="0.5" strokeLinecap="round" opacity="0.1" />

        {/* Rising Energy Particles/Bubbles */}
        <circle cx="75" cy="245" r="1.5" fill="#a3ff12" filter="url(#glowFaint)">
          <animate attributeName="cy" values="245;75" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0.8;0" dur="4s" repeatCount="indefinite" />
          <animate attributeName="cx" values="75;80;72;75" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="125" cy="220" r="2" fill="#a3ff12" filter="url(#glowFaint)">
          <animate attributeName="cy" values="220;80" dur="3s" begin="1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0.7;0" dur="3s" begin="1s" repeatCount="indefinite" />
          <animate attributeName="cx" values="125;120;128;123" dur="3s" begin="1s" repeatCount="indefinite" />
        </circle>
        <circle cx="90" cy="255" r="1" fill="#a3ff12">
          <animate attributeName="cy" values="255;90" dur="5s" begin="0.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="5s" begin="0.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

// --- All Products Page (Inline, no routing) ---
const ALL_PRODUCTS = [
  { id: "ev-battery", category: "EV Batteries", title: "EV Battery Packs", desc: "High energy density batteries for electric vehicles.", img: "/prod-ev-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "72V–800V" }, { icon: "🔋", label: "Capacity", value: "20–300Ah" }] },
  { id: "ess-system", category: "Energy Storage", title: "Energy Storage Systems", desc: "Scalable ESS for commercial & utility-scale storage.", img: "/prod-ess-system.png", specs: [{ icon: "⚡", label: "Voltage", value: "48V–1000V" }, { icon: "🔋", label: "Capacity", value: "5kWh–1MWh" }] },
  { id: "industrial-battery", category: "Industrial Batteries", title: "Industrial Batteries", desc: "Built tough for AGVs, robotics, and automation.", img: "/prod-industrial-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "24V–80V" }, { icon: "🛡️", label: "Protection", value: "IP65 Rated" }] },
  { id: "smart-charger", category: "Chargers", title: "Smart Chargers", desc: "Intelligent fast charging solutions for every need.", img: "/prod-smart-charger.png", specs: [{ icon: "⚡", label: "Power", value: "1.5kW–240kW" }, { icon: "🔌", label: "Output", value: "AC / DC" }] },
  { id: "custom-battery", category: "Custom Solutions", title: "Custom Battery Solutions", desc: "Tailor-made lithium battery solutions by requirement.", img: "/prod-custom-battery.png", specs: [{ icon: "🔧", label: "Design", value: "By Requirement" }, { icon: "✅", label: "Support", value: "End-to-End" }] },
  { id: "marine-battery", category: "Industrial Batteries", title: "Marine Batteries", desc: "Built for boats, yachts and marine applications.", img: "/prod-marine-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "12V / 24V" }, { icon: "🔋", label: "Capacity", value: "50Ah–500Ah" }] },
  { id: "solar-battery", category: "Energy Storage", title: "Solar Storage Batteries", desc: "Efficient energy storage for solar and renewable systems.", img: "/prod-solar-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "48V–600V" }, { icon: "🔋", label: "Capacity", value: "5kWh–500kWh" }] },
  { id: "telecom-battery", category: "Industrial Batteries", title: "Telecom Batteries", desc: "Reliable power backup for telecom infrastructure.", img: "/prod-telecom-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "48V" }, { icon: "🔋", label: "Capacity", value: "50Ah–200Ah" }] },
  { id: "ups-battery", category: "Industrial Batteries", title: "UPS Batteries", desc: "High reliability batteries for UPS and backup systems.", img: "/prod-ups-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "12V / 24V" }, { icon: "🔋", label: "Capacity", value: "7Ah–250Ah" }] },
  { id: "forklift-battery", category: "Industrial Batteries", title: "Forklift Batteries", desc: "Heavy duty power for electric forklifts and material handling.", img: "/prod-forklift-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "24V–80V" }, { icon: "🔋", label: "Capacity", value: "200Ah–1200Ah" }] },
  { id: "medical-battery", category: "Custom Solutions", title: "Medical Batteries", desc: "Safe and reliable power for medical devices.", img: "/prod-medical-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "12V–48V" }, { icon: "🔋", label: "Capacity", value: "10Ah–100Ah" }] },
  { id: "erickshaw-battery", category: "EV Batteries", title: "E-Rickshaw Batteries", desc: "Optimized power solutions for e-rickshaws and 3-wheelers.", img: "/prod-erickshaw-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "48V / 60V" }, { icon: "🔋", label: "Capacity", value: "60Ah–150Ah" }] },
  { id: "golfcart-battery", category: "EV Batteries", title: "Golf Cart Batteries", desc: "Long life & deep cycle batteries for golf carts.", img: "/prod-golfcart-battery.png", specs: [{ icon: "⚡", label: "Voltage", value: "36V / 48V" }, { icon: "🔋", label: "Capacity", value: "50Ah–120Ah" }] },
  { id: "lithium-cells", category: "Accessories", title: "Lithium Cells", desc: "Premium grade lithium cells for high performance.", img: "/prod-lithium-cells.png", specs: [{ icon: "🔬", label: "Chemistry", value: "LiFePO4" }, { icon: "⚡", label: "Voltage", value: "3.2V – 3.7V" }] },
  { id: "accessories", category: "Accessories", title: "Battery Accessories", desc: "BMS, connectors, cables & accessories for battery systems.", img: "/prod-accessories.png", specs: [{ icon: "🔧", label: "Includes", value: "BMS" }, { icon: "🔌", label: "Includes", value: "Connectors" }] },
];

const PRODUCT_CATEGORIES = ["All Products", "EV Batteries", "Energy Storage", "Industrial Batteries", "Chargers", "Custom Solutions", "Accessories"];

const AllProductsPage = ({ onBack, openInfoModal }) => {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [selectedProd, setSelectedProd] = useState(null);
  const filtered = activeCategory === "All Products" ? ALL_PRODUCTS : ALL_PRODUCTS.filter(p => p.category === activeCategory);

  const features = [
    { icon: "🏆", title: "Premium Quality", sub: "Highest quality standards" },
    { icon: "⚡", title: "Advanced Technology", sub: "Latest battery innovations" },
    { icon: "✅", title: "Global Certifications", sub: "IEC, UN38.3, CE, RoHS" },
    { icon: "🛡️", title: "2+ Years Warranty", sub: "Reliable products, assured" },
    { icon: "🌍", title: "Global Support", sub: "Experts always by your side" },
  ];

  return (
    <div className="all-products-page">
      {/* Page Header */}
      <div className="ap-page-header">
        <div className="ap-hero-bg"></div>
        <div className="ap-header-content">
          <button className="ap-back-btn" onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Back to Home</span>
          </button>
          <div className="ap-title-block">
            <span className="ap-badge">OUR PRODUCTS</span>
            <h2 className="ap-title">Complete Energy Solutions<br />For <span className="ap-title-accent">Every Application</span></h2>
            <p className="ap-subtitle">From high-performance batteries to intelligent chargers, we deliver reliable, safe, and future-ready energy solutions.</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="ap-tabs-bar">
        {PRODUCT_CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`ap-tab-btn ${activeCategory === cat ? 'ap-tab-active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="ap-products-grid">
        {filtered.map(prod => (
          <div key={prod.id} className="ap-prod-card" onClick={() => setSelectedProd(prod)}>
            <div className="ap-prod-img-wrap">
              <img src={prod.img} alt={prod.title} className="ap-prod-img" />
            </div>
            <div className="ap-prod-body">
              <h4 className="ap-prod-title">{prod.title}</h4>
              <p className="ap-prod-desc">{prod.desc}</p>
              <div className="ap-prod-specs">
                {prod.specs.map((s, i) => (
                  <div key={i} className="ap-spec-chip">
                    <span className="ap-spec-icon">{s.icon}</span>
                    <span className="ap-spec-val">{s.value}</span>
                    <span className="ap-spec-lbl">{s.label}</span>
                  </div>
                ))}
              </div>
              <a
                href="#"
                className="ap-view-btn"
                onClick={e => { e.preventDefault(); e.stopPropagation(); openInfoModal(prod.title, `Explore full specifications for ${prod.title}. Contact our engineering team in San Jose for custom configurations and volume pricing.`); }}
              >
                <span>View Details</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Product Detail Bottom-Sheet Modal */}
      {selectedProd && (
        <div className="prod-detail-overlay" onClick={() => setSelectedProd(null)}>
          <div className="prod-detail-sheet" onClick={e => e.stopPropagation()}>
            <button className="prod-detail-close" onClick={() => setSelectedProd(null)}>&times;</button>
            <div className="prod-detail-img-wrap">
              <img src={selectedProd.img} alt={selectedProd.title} className="prod-detail-img" />
              <div className="prod-detail-img-grad" />
              <span className="prod-detail-badge">{selectedProd.category}</span>
            </div>
            <div className="prod-detail-body">
              <h3 className="prod-detail-title">{selectedProd.title}</h3>
              <p className="prod-detail-desc">{selectedProd.desc}</p>
              <div className="prod-detail-specs">
                {selectedProd.specs.map((spec, i) => (
                  <div key={i} className="prod-detail-spec-chip">
                    <span className="prod-detail-spec-icon">{spec.icon}</span>
                    <div className="prod-detail-spec-text">
                      <span className="prod-detail-spec-val">{spec.value}</span>
                      <span className="prod-detail-spec-lbl">{spec.label}</span>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#" className="prod-detail-cta" onClick={e => { e.preventDefault(); setSelectedProd(null); openInfoModal(selectedProd.title, `Explore full specifications for ${selectedProd.title}. Contact our engineering team in San Jose for custom configurations and volume pricing.`); }}>
                View Full Details
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Feature Strip */}
      <div className="ap-features-strip">
        {features.map((f, i) => (
          <div key={i} className="ap-feature-item">
            <span className="ap-feature-icon">{f.icon}</span>
            <div>
              <div className="ap-feature-title">{f.title}</div>
              <div className="ap-feature-sub">{f.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Root Component ---
function App() {
  // Direct absolute path to generated image
  const imageSrc = "file:///C:/Users/ramcs/.gemini/antigravity-ide/brain/97b615e9-de29-402a-9d48-eacba379f10c/tesson_battery_1784095592652.png";
  const [useFallback, setUseFallback] = useState(false);

  // Stat counters animation simulation
  const [deployed, setDeployed] = useState(120);
  const [countries, setCountries] = useState(12);

  // Modal State Manager
  const [activeModal, setActiveModal] = useState(null); // 'search' | 'quote' | 'info' | null
  const [modalData, setModalData] = useState({ title: '', content: '' });
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
  };

  const openInfoModal = (title, content) => {
    setModalData({ title, content });
    setActiveModal('info');
  };

  useEffect(() => {
    // Fast counter simulation on load
    const interval = setInterval(() => {
      setDeployed(prev => {
        if (prev >= 500) {
          clearInterval(interval);
          return 500;
        }
        return prev + 19;
      });
      setCountries(prev => {
        if (prev >= 50) return 50;
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="home" className="app-wrapper">
      {/* All Products Page */}
      {showAllProducts && (
        <AllProductsPage onBack={() => setShowAllProducts(false)} openInfoModal={openInfoModal} />
      )}

      {/* Main Landing Page — hidden when All Products is shown */}
      <div style={{ display: showAllProducts ? 'none' : 'block' }}>
      <div className="hero-container">
        {/* Twinkling stars backgrounds */}
        <div className="stars-layer-1"></div>
        <div className="stars-layer-2"></div>

        {/* Bottom planetary curve */}
        <div className="planet-horizon"></div>

        {/* --- Navigation Bar --- */}
        <header className="navbar">
          <a href="#home" className="logo-container">
            <img src="/logo.png" alt="Tesson Energy Logo" className="logo-img" />
            <div className="logo-text">
              <h1 className="logo-title">TESSON</h1>
              <div className="logo-subtitle">ENERGY</div>
            </div>
          </a>

          <nav>
            <ul className="nav-links">
              <li className="nav-item"><a href="#home">Home</a></li>
              <li className="nav-item"><a href="#journey">Journey</a></li>
              <li className="nav-item"><a href="#products">Products</a></li>
              <li className="nav-item"><a href="#technology">Technology</a></li>
              <li className="nav-item"><a href="#industries">Industries</a></li>
              <li className="nav-item"><a href="#impact">Global Impact</a></li>
              <li className="nav-item"><a href="#faq">FAQ</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <button className="search-btn" title="Search" onClick={() => setActiveModal('search')}>
              <IconSearch />
            </button>
            <a href="#impact" className="find-dealer">Find Dealer</a>
            <a href="#" className="btn-quote" onClick={(e) => { e.preventDefault(); setActiveModal('quote'); }}>Get Quote</a>
          </div>

          {/* Mobile Actions & Toggle (hidden on desktop via CSS) */}
          <div className="nav-actions-mobile">
            <button className="search-btn" title="Search" onClick={() => setActiveModal('search')}>
              <IconSearch />
            </button>
            <button 
              className={`nav-hamburger ${mobileMenuOpen ? 'active' : ''}`} 
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>

          {/* Slide-out mobile drawer (hidden on desktop via CSS) */}
          <div className={`nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="drawer-links">
              <li className="drawer-item"><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
              <li className="drawer-item"><a href="#journey" onClick={() => setMobileMenuOpen(false)}>Journey</a></li>
              <li className="drawer-item"><a href="#products" onClick={() => setMobileMenuOpen(false)}>Products</a></li>
              <li className="drawer-item"><a href="#technology" onClick={() => setMobileMenuOpen(false)}>Technology</a></li>
              <li className="drawer-item"><a href="#industries" onClick={() => setMobileMenuOpen(false)}>Industries</a></li>
              <li className="drawer-item"><a href="#impact" onClick={() => setMobileMenuOpen(false)}>Global Impact</a></li>
              <li className="drawer-item"><a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a></li>
            </ul>
            <div className="drawer-actions">
              <a href="#impact" className="drawer-find-dealer" onClick={() => setMobileMenuOpen(false)}>Find Dealer</a>
              <a href="#" className="drawer-btn-quote" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setActiveModal('quote'); }}>Get Quote</a>
            </div>
          </div>
        </header>

        {/* --- Main Hero Content Grid --- */}
        <main className="hero-content">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="hero-bg-video"
            poster="/hero-poster.png"
            preload="auto"
          >
            <source src="/tesson-hero.mp4" type="video/mp4" />
          </video>

          {/* Left Info Column */}
          <div className="hero-left">
            <div className="badge-nextgen">
              <IconLightning />
              <span>Next-Gen Energy Solutions</span>
            </div>

            <h2 className="hero-title">
              <span className="title-white">Powering Tomorrow's</span>
              <span className="title-primary">Energy Ecosystem</span>
            </h2>

            <p className="hero-subtitle">
              High-performance lithium battery solutions for electric vehicles, energy storage, and industrial applications. Engineered for a sustainable future.
            </p>

            <div className="hero-ctas">
              <a href="#products" className="btn-primary">
                <span>Explore Products</span>
                <IconArrowRight size={18} />
              </a>
              <a href="#" className="btn-outline" onClick={(e) => { e.preventDefault(); openInfoModal('Tesson Energy Overview Video', 'Thank you for watching our overview video: \n\nTesson Energy is a global leader in intelligent lithium-ion battery architectures, engineering high-voltage prismatic modules for EV platforms, utility-scale liquid-cooled ESS containers, and heavy industrial automation grids. Our San Jose, California facility drives continuous innovation in BMS safety and cell longevity.'); }}>
                <IconPlay />
                <span>Watch Overview</span>
                <IconArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Column (Empty to preserve layout position of hero-left and keep background video fully clear) */}
          <div className="hero-right"></div>
        </main>

        {/* --- Hero Footer Stats & Interaction --- */}
        <footer className="hero-footer">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-header">
                <div className="stat-icon-wrapper">
                  <IconDeployed />
                </div>
                <span className="stat-value">{deployed}+</span>
              </div>
              <span className="stat-label">MWh Deployed</span>
            </div>

            <div className="stat-item">
              <div className="stat-header">
                <div className="stat-icon-wrapper">
                  <IconGlobe />
                </div>
                <span className="stat-value">{countries}+</span>
              </div>
              <span className="stat-label">Countries</span>
            </div>

            <div className="stat-item">
              <div className="stat-header">
                <div className="stat-icon-wrapper">
                  <IconUptime />
                </div>
                <span className="stat-value">99.7%</span>
              </div>
              <span className="stat-label">Uptime</span>
            </div>

            <div className="stat-item">
              <div className="stat-header">
                <div className="stat-icon-wrapper">
                  <IconAward />
                </div>
                <span className="stat-value">10+</span>
              </div>
              <span className="stat-label">Years of Innovation</span>
            </div>
          </div>
        </footer>
      </div>

      <JourneySection />
      <ProductsSection openInfoModal={openInfoModal} onViewAll={() => setShowAllProducts(true)} />
      <TechnologySection openInfoModal={openInfoModal} />
      <IndustriesSection />
      <StatsSection />
      <DashboardSection openInfoModal={openInfoModal} />
      <FaqSection />
      <CtaBannerSection setActiveModal={setActiveModal} />
      <FooterSection setActiveModal={setActiveModal} openInfoModal={openInfoModal} />

      </div>
      {/* End Landing Page */}

      {/* --- Search Modal Overlay --- */}
      {activeModal === 'search' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content search-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>&times;</button>
            <h3 className="modal-title">Search Tesson Energy</h3>
            <div className="search-input-wrapper">
              <input 
                type="text" 
                placeholder="Search battery specifications, industrial verticals..." 
                className="search-modal-input"
                autoFocus
              />
              <button className="search-modal-submit-btn">Search</button>
            </div>
            <div className="search-tags">
              <span className="tag-label">Popular Searches:</span>
              <span className="search-tag-chip" onClick={() => openInfoModal('EV Packs', 'Our high-voltage EV battery packs are built using cylindrical and prismatic cells. Engineered for light passenger vehicles, heavy delivery trucks, and electric buses. Compliance standards include UN38.3 and ISO 9001:2015.')}>EV Drivetrains</span>
              <span className="search-tag-chip" onClick={() => openInfoModal('LFP Chemistry', 'Lithium Iron Phosphate (LFP) chemistry offers superior thermal stability, high cycle life (up to 6000 cycles), and 100% safety from combustion, making it perfect for custom commercial microgrids.')}>LFP Chemistry</span>
              <span className="search-tag-chip" onClick={() => openInfoModal('ESS Containers', 'Our utility-scale Energy Storage Systems (ESS) range from 100kWh cabinets to 5MWh modular liquid-cooled containers. Integrates with solar/wind fields for active load shifting.')}>ESS Containers</span>
              <span className="search-tag-chip" onClick={() => openInfoModal('ISO Certifications', 'Tesson Energy products are fully tested. We are ISO 9001:2015 certified, CE compliant, RoHS environmentally approved, and comply with IEC 62619 guidelines.')}>ISO Certifications</span>
            </div>
          </div>
        </div>
      )}

      {/* --- Request Quote Modal --- */}
      {activeModal === 'quote' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content form-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>&times;</button>
            {!quoteSubmitted ? (
              <>
                <h3 className="modal-title">Request a Battery Solution Quote</h3>
                <p className="modal-subtitle">Fill in your requirements below and our engineering team in San Jose, CA will follow up within 24 hours.</p>
                <form onSubmit={handleQuoteSubmit} className="modal-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" required placeholder="John Doe" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label>Corporate Email</label>
                    <input type="email" required placeholder="john@company.com" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label>Target Application</label>
                    <select className="form-input">
                      <option>Electric Vehicle Battery Pack</option>
                      <option>Commercial Energy Storage (ESS)</option>
                      <option>Marine Propulsion System</option>
                      <option>Telecom Backup Grid</option>
                      <option>Custom Industrial Battery Chemistries</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message / Specifications</label>
                    <textarea rows="3" required placeholder="Describe your voltage, capacity, and dimensions..." className="form-input"></textarea>
                  </div>
                  <button type="submit" className="form-submit-btn">Submit Proposal Request</button>
                </form>
              </>
            ) : (
              <div className="form-success-state">
                <div className="success-icon-circle">✓</div>
                <h3 className="success-title">Proposal Request Logged!</h3>
                <p className="success-desc">Thank you. Your request has been logged. Our San Jose engineering office will contact you shortly.</p>
                <button className="form-success-close-btn" onClick={() => { setActiveModal(null); setQuoteSubmitted(false); }}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- General Info Modal --- */}
      {activeModal === 'info' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content info-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>&times;</button>
            <h3 className="modal-title">{modalData.title}</h3>
            <div className="info-modal-body">
              {modalData.content.split('\n\n').map((para, i) => (
                <p key={i} className="info-paragraph">{para}</p>
              ))}
            </div>
            <button className="info-modal-close-btn" onClick={() => setActiveModal(null)}>Understood</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

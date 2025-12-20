import React, { useState, useContext, useEffect } from 'react';
import { ArrowRight, LayoutTemplate, Menu, X, Zap, Download } from 'lucide-react';
import { landingPageStyles } from '../assets/dummystyle';
import { UserContext } from '../context/userContext.jsx';
import { useNavigate, useLocation } from 'react-router-dom';
import { ProfileInfoCard } from '../components/card.jsx';
import Modal from '../components/Modal.jsx';
import Login from '../components/Login.jsx';
import Signup from '../components/Signup.jsx';

const LandingPage = () => {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [openAuthModel, setOpenAuthModel] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState('login');
    
    // ✅ Auto-open login modal when redirected from templates page
    useEffect(() => {
        if (location.state?.openAuth && !user) {
            setOpenAuthModel(true);
        }
    }, [location.state, user]);
    
    const handleCTA = () => {
        if (!user) {
            setOpenAuthModel(true);
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div className={landingPageStyles.container}>
            {/* Header */}
            <header className={landingPageStyles.header}>
                <div className={landingPageStyles.headerContainer}>
                    <div className={landingPageStyles.logoContainer}>
                        <div className={landingPageStyles.logoIcon}>
                            <LayoutTemplate className={landingPageStyles.logoIconInner} />
                        </div>
                        <span className={landingPageStyles.logoText}>
                            ResuMyze
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className={landingPageStyles.navContainer}>
                         {/* Add nav links if needed in future */}
                    </div>

                    {/* Desktop Auth */}
                    <div className='hidden md:flex items-center gap-4'>
                        {user ? (
                            <ProfileInfoCard />
                        ) : (
                            <button className={landingPageStyles.desktopAuthButton} onClick={() => setOpenAuthModel(true)}>
                                <span className={landingPageStyles.desktopAuthButtonText}>Get Started</span>
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className={landingPageStyles.mobileMenuButton} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ?
                            <X className={landingPageStyles.mobileMenuIcon} /> :
                            <Menu className={landingPageStyles.mobileMenuIcon} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className={landingPageStyles.mobileMenu}>
                        <div className={landingPageStyles.mobileMenuContainer}>
                            {user ? (
                                <div className={landingPageStyles.mobileUserInfo}>
                                    <div className={landingPageStyles.mobileUserWelcome}>
                                        Welcome Back
                                    </div>
                                    <button className={landingPageStyles.mobileDashboardButton}
                                        onClick={() => {
                                            navigate('/dashboard');
                                            setMobileMenuOpen(false);
                                        }}>
                                        Go to Dashboard
                                    </button>
                                </div>
                            ) : (
                                <button className={landingPageStyles.mobileAuthButton}
                                    onClick={() => {
                                        setOpenAuthModel(true);
                                        setMobileMenuOpen(false);
                                    }}>
                                    Get Started
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className={landingPageStyles.main}>
                <section className={landingPageStyles.heroSection}>
                    <div className={landingPageStyles.heroGrid}> 
                        {/* Left Content */}
                        <div className={landingPageStyles.heroLeft}>
                            <div className={landingPageStyles.tagline}>
                                <Zap size={16} className="text-violet-600" />
                                <span>AI-Powered Resume Builder</span>
                            </div>

                            <h1 className={landingPageStyles.heading}>
                                <span className={landingPageStyles.headingText}>Craft Your</span>
                                <span className={landingPageStyles.headingGradient}>Perfect Career</span>
                                <span className={landingPageStyles.headingText}>Story</span>
                            </h1>

                            <p className={landingPageStyles.description}>
                                Create professional, ATS-optimized resumes in minutes. 
                                Stand out to recruiters with modern templates.
                            </p>

                            <div className={landingPageStyles.ctaButtons}>
                                <button className={landingPageStyles.primaryButton} onClick={handleCTA}>
                                    <div className={landingPageStyles.primaryButtonOverlay}></div>
                                    <span className={landingPageStyles.primaryButtonContent}>
                                        Build My Resume
                                        <ArrowRight className={landingPageStyles.primaryButtonIcon} size={20}/>
                                    </span>
                                </button>

                                <button 
                                    onClick={() => navigate('/templates')}
                                    className={landingPageStyles.secondaryButton}
                                >
                                    View Templates
                                </button>
                            </div>

                           
                        </div>

                        {/* Right Section - Visual */}
                        <div className={landingPageStyles.heroIllustration}>
                            <div className={landingPageStyles.heroIllustrationBg}></div>
                            <div className={landingPageStyles.heroIllustrationContainer}>
                                <svg
                                    viewBox="0 0 400 500"
                                    className={landingPageStyles.svgContainer}
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    {/* Abstract UI Representation */}
                                    <rect x="0" y="0" width="400" height="500" className="fill-slate-50" />
                                    
                                    {/* Header Area */}
                                    <circle cx="50" cy="50" r="20" className="fill-violet-200" />
                                    <rect x="90" y="35" width="120" height="10" rx="5" className="fill-slate-200" />
                                    <rect x="90" y="55" width="80" height="8" rx="4" className="fill-slate-100" />
                                    
                                    {/* Content Blocks */}
                                    <rect x="30" y="100" width="340" height="80" rx="12" className="fill-white drop-shadow-sm" />
                                    <rect x="50" y="120" width="200" height="10" rx="5" className="fill-slate-200" />
                                    <rect x="50" y="140" width="280" height="8" rx="4" className="fill-slate-100" />
                                    <rect x="50" y="155" width="240" height="8" rx="4" className="fill-slate-100" />
                                    
                                    <rect x="30" y="200" width="160" height="120" rx="12" className="fill-white drop-shadow-sm" />
                                    <rect x="210" y="200" width="160" height="120" rx="12" className="fill-white drop-shadow-sm" />
                                    
                                    {/* Floating Elements (Animated) */}
                                    <circle cx="350" cy="80" r="30" className={landingPageStyles.svgAnimatedCircle}>
                                        <animate attributeName="cy" values="80;70;80" dur="4s" repeatCount="indefinite" />
                                    </circle>
                                    
                                    <rect x="40" y="350" width="40" height="40" rx="10" className={landingPageStyles.svgAnimatedRect}>
                                        <animateTransform attributeName="transform" type="rotate" from="0 60 370" to="360 60 370" dur="10s" repeatCount="indefinite" />
                                    </rect>
                                    
                                    <polygon points="320,400 340,430 300,430" className={landingPageStyles.svgAnimatedPolygon}>
                                         <animateTransform attributeName="transform" type="translate" values="0,0; 0,-10; 0,0" dur="3s" repeatCount="indefinite" />
                                    </polygon>
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className={landingPageStyles.featuresSection}>
                    <div className={landingPageStyles.featuresContainer}>
                        <div className={landingPageStyles.featuresHeader}>
                            <h2 className={landingPageStyles.featureTitle}>
                                Why Choose <span className={landingPageStyles.featuresTitleGradient}>ResuMyze?</span>
                            </h2>
                            <p className={landingPageStyles.featureDescription}>
                                We've reimagined the resume building experience to be faster, smarter, and more effective.
                            </p>
                        </div>

                        <div className={landingPageStyles.featuresGrid}>
                            {[
                                {
                                    icon: <Zap />,
                                    title: "Lightning Fast",
                                    description: "Our AI-powered engine helps you build a professional resume in under 5 minutes.",
                                },
                                {
                                    icon: <LayoutTemplate />,
                                    title: "Modern Templates",
                                    description: "Choose from a curated collection of ATS-friendly templates designed by HR experts.",
                                },
                                {
                                    icon: <Download />,
                                    title: "Instant Export",
                                    description: "Download your resume in high-quality PDF format, ready for your job application.",
                                }
                            ].map((feature, index) => (
                                <div key={index} className={landingPageStyles.featureCard}>
                                    <div className={landingPageStyles.featureCardContent}>
                                        <div className={landingPageStyles.featureIconContainer}>
                                            <div className={landingPageStyles.featureIcon}>{feature.icon}</div>
                                        </div>
                                        <h3 className={landingPageStyles.featureCardTitle}>
                                            {feature.title}
                                        </h3>
                                        <p className={landingPageStyles.featureCardDescription}>
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */} 
                <section className={landingPageStyles.ctaSection}>
                    <div className={landingPageStyles.ctaContainer}>
                        <div className={landingPageStyles.ctaCard}>
                            <div className={landingPageStyles.ctaCardBg}></div>
                            <div className={landingPageStyles.ctaCardContent}>
                                <h2 className={landingPageStyles.ctaTitle}>
                                    Ready to <span className={landingPageStyles.ctaTitleGradient}>Level Up?</span>
                                </h2>
                                <p className={landingPageStyles.ctaDescription}>
                                    Join thousands of professionals who have landed their dream jobs with ResuMyze.
                                </p>
                                <div className={landingPageStyles.ctaButtonDiv}>
                                    <button className={landingPageStyles.ctaButton} onClick={handleCTA}>
                                        <div className={landingPageStyles.ctaButtonOverlay}/>
                                        <span className={landingPageStyles.ctaButtonText}>
                                            Start Building Now
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer Section */}
            <footer className={landingPageStyles.footer}>
                <div className={landingPageStyles.footerContainer}>
                    <p className={landingPageStyles.footerText}>
                        © 2025 ResuMyze. Crafted with <span className={landingPageStyles.footerHeart}>❤️</span> by{' '}                    
                        <a href="https://github.com/jaimilgorajiya" target='_blank' rel="noreferrer" className={landingPageStyles.footerLink}>
                            Jaimil Gorajiya
                        </a>
                    </p>
                </div>
            </footer>

            {/* Modal For Login and Signup */}
            <Modal isOpen={openAuthModel} onClose={() => {
                setOpenAuthModel(false);
                setCurrentPage('login');
            }} hideHeader>
                <div>
                    {currentPage === 'login' && (
                        <Login 
                            setCurrentPage={setCurrentPage}
                            message={location.state?.openAuth ? "Please sign in to use this template and start building your resume." : null}
                        />
                    )}
                    {currentPage === 'signup' && <Signup setCurrentPage={setCurrentPage}/>}
                </div>
            </Modal>
        </div>
    );
};

export default LandingPage;

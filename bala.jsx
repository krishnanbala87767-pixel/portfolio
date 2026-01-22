<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Bala Krishnan M - B.Tech AI&DS Student Portfolio showcasing programming skills in C, C++, Java, Python, HTML, CSS">
    <meta name="keywords" content="Bala Krishnan M, Karunya Institute, AI&DS, Portfolio, Web Developer, Programmer">
    <meta name="author" content="Bala Krishnan M">
    <title>Bala Krishnan M - Portfolio</title>
    <style type="text/css">
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow-x: hidden;
            background: #0a0e27;
            color: #fff;
        }

        /* Animated Background */
        .bg-animation {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%);
        }

        .bg-animation::before {
            content: '';
            position: absolute;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(96, 165, 250, 0.1) 1px, transparent 1px);
            background-size: 50px 50px;
            animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
            0% { transform: translate(0, 0); }
            100% { transform: translate(50px, 50px); }
        }

        /* Navigation */
        nav {
            position: fixed;
            top: 0;
            width: 100%;
            padding: 20px 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 1000;
            background: rgba(10, 14, 39, 0.8);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(96, 165, 250, 0.15);
            transition: all 0.3s;
        }

        nav.scrolled {
            padding: 15px 60px;
            background: rgba(10, 14, 39, 0.95);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }

        .logo {
            font-size: 24px;
            font-weight: 700;
            background: linear-gradient(135deg, #60a5fa, #a78bfa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            letter-spacing: 2px;
        }

        .nav-links {
            display: flex;
            gap: 40px;
            list-style: none;
        }

        .nav-links a {
            color: #e2e8f0;
            text-decoration: none;
            font-size: 15px;
            transition: all 0.3s;
            font-weight: 500;
            position: relative;
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: linear-gradient(90deg, #60a5fa, #a78bfa);
            transition: width 0.3s;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        .nav-links a:hover {
            color: #60a5fa;
        }

        /* Hero Section */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 120px 80px 50px;
            gap: 80px;
            position: relative;
        }

        .hero-left {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .hero-left h1 {
            font-size: 64px;
            margin-bottom: 15px;
            background: linear-gradient(135deg, #e0f2fe, #60a5fa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 800;
            letter-spacing: 2px;
            line-height: 1.2;
        }

        .hero-left h2 {
            font-size: 24px;
            color: #a78bfa;
            margin-bottom: 25px;
            font-weight: 500;
        }

        .hero-left p {
            font-size: 17px;
            line-height: 1.8;
            color: #cbd5e1;
            margin-bottom: 40px;
            max-width: 650px;
        }

        .cta-buttons {
            display: flex;
            gap: 20px;
        }

        .cta-btn {
            display: inline-block;
            padding: 16px 40px;
            background: linear-gradient(135deg, #60a5fa, #3b82f6);
            color: #fff;
            text-decoration: none;
            border-radius: 12px;
            font-size: 16px;
            transition: all 0.4s;
            font-weight: 600;
            position: relative;
            overflow: hidden;
        }

        .cta-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transition: left 0.5s;
        }

        .cta-btn:hover::before {
            left: 100%;
        }

        .cta-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 40px rgba(96, 165, 250, 0.5);
        }

        .cta-btn-secondary {
            background: transparent;
            border: 2px solid #60a5fa;
            color: #60a5fa;
        }

        .cta-btn-secondary:hover {
            background: rgba(96, 165, 250, 0.1);
            box-shadow: 0 10px 40px rgba(96, 165, 250, 0.3);
        }

        .hero-right {
            flex: 0 0 350px;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: fadeInRight 1s ease-out 0.3s backwards;
        }

        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .profile-image {
            width: 350px;
            height: 400px;
            border-radius: 20px;
            overflow: hidden;
            border: 3px solid transparent;
            background: linear-gradient(135deg, #60a5fa, #a78bfa) padding-box,
                        linear-gradient(135deg, #60a5fa, #a78bfa) border-box;
            box-shadow: 0 20px 60px rgba(96, 165, 250, 0.3);
            position: relative;
            transition: transform 0.3s;
        }

        .profile-image:hover {
            transform: scale(1.05);
        }

        .profile-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        /* Placeholder for image */
        .profile-placeholder {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1e3a5f, #2d4a6f);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 120px;
            color: #60a5fa;
        }

        /* Sections */
        .section {
            min-height: auto;
            padding: 100px 80px;
            position: relative;
        }

        .section-content {
            max-width: 1400px;
            margin: 0 auto;
        }

        .section h2 {
            font-size: 48px;
            margin-bottom: 70px;
            background: linear-gradient(135deg, #e0f2fe, #60a5fa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-align: center;
            font-weight: 800;
        }

        /* About Section */
        .about-content {
            display: flex;
            gap: 60px;
            align-items: flex-start;
        }

        .about-text {
            flex: 1;
        }

        .about-text p {
            font-size: 18px;
            line-height: 1.9;
            color: #cbd5e1;
            margin-bottom: 25px;
        }

        .contact-quick {
            margin-top: 40px;
            padding: 35px;
            background: linear-gradient(135deg, rgba(96, 165, 250, 0.05), rgba(167, 139, 250, 0.05));
            border-radius: 16px;
            border: 1px solid rgba(96, 165, 250, 0.2);
            backdrop-filter: blur(10px);
        }

        .contact-quick p {
            font-size: 16px;
            margin-bottom: 15px;
            color: #cbd5e1;
        }

        .contact-quick a {
            color: #60a5fa;
            text-decoration: none;
            transition: all 0.3s;
        }

        .contact-quick a:hover {
            color: #93c5fd;
            text-decoration: underline;
        }

        /* Skills Section */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
        }

        .skill-card {
            background: linear-gradient(135deg, rgba(96, 165, 250, 0.05), rgba(167, 139, 250, 0.05));
            padding: 35px 30px;
            border-radius: 16px;
            border: 1px solid rgba(96, 165, 250, 0.2);
            transition: all 0.4s;
            backdrop-filter: blur(10px);
            position: relative;
            overflow: hidden;
        }

        .skill-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.1), transparent);
            transition: left 0.5s;
        }

        .skill-card:hover::before {
            left: 100%;
        }

        .skill-card:hover {
            transform: translateY(-8px);
            background: linear-gradient(135deg, rgba(96, 165, 250, 0.1), rgba(167, 139, 250, 0.1));
            box-shadow: 0 15px 40px rgba(96, 165, 250, 0.3);
            border-color: #60a5fa;
        }

        .skill-card h3 {
            font-size: 24px;
            margin-bottom: 18px;
            color: #60a5fa;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .skill-card p {
            color: #cbd5e1;
            line-height: 1.7;
            font-size: 15px;
        }

        /* Projects Section */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 35px;
        }

        .project-card {
            background: linear-gradient(135deg, rgba(96, 165, 250, 0.05), rgba(167, 139, 250, 0.05));
            border-radius: 16px;
            overflow: hidden;
            border: 1px solid rgba(96, 165, 250, 0.2);
            transition: all 0.4s;
            backdrop-filter: blur(10px);
            cursor: pointer;
        }

        .project-card:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 20px 50px rgba(96, 165, 250, 0.4);
            border-color: #60a5fa;
        }

        .project-img {
            width: 100%;
            height: 200px;
            background: linear-gradient(135deg, #60a5fa, #a78bfa);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 72px;
            transition: all 0.3s;
        }

        .project-card:hover .project-img {
            transform: scale(1.1);
        }

        .project-info {
            padding: 32px;
        }

        .project-info h3 {
            font-size: 22px;
            margin-bottom: 15px;
            color: #e0f2fe;
            font-weight: 700;
        }

        .project-info p {
            color: #cbd5e1;
            line-height: 1.7;
            font-size: 15px;
        }

        /* Contact Section */
        .contact-container {
            max-width: 900px;
            margin: 0 auto;
        }

        .contact-info {
            margin-bottom: 50px;
            padding: 40px;
            background: linear-gradient(135deg, rgba(96, 165, 250, 0.05), rgba(167, 139, 250, 0.05));
            border-radius: 16px;
            border: 1px solid rgba(96, 165, 250, 0.2);
            backdrop-filter: blur(10px);
        }

        .contact-info p {
            font-size: 17px;
            margin-bottom: 16px;
            color: #cbd5e1;
        }

        .contact-info a {
            color: #60a5fa;
            text-decoration: none;
            transition: all 0.3s;
        }

        .contact-info a:hover {
            color: #93c5fd;
            text-decoration: underline;
        }

        .contact-form {
            background: linear-gradient(135deg, rgba(96, 165, 250, 0.05), rgba(167, 139, 250, 0.05));
            padding: 45px;
            border-radius: 16px;
            border: 1px solid rgba(96, 165, 250, 0.2);
            backdrop-filter: blur(10px);
        }

        .form-group {
            margin-bottom: 28px;
        }

        .form-group label {
            display: block;
            margin-bottom: 12px;
            color: #cbd5e1;
            font-weight: 600;
            font-size: 16px;
        }

        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 16px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(96, 165, 250, 0.3);
            border-radius: 10px;
            color: #fff;
            font-size: 15px;
            transition: all 0.3s;
            font-family: inherit;
        }

        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #60a5fa;
            box-shadow: 0 0 20px rgba(96, 165, 250, 0.3);
            background: rgba(255,255,255,0.08);
        }

        .form-group textarea {
            resize: vertical;
            min-height: 160px;
        }

        .submit-btn {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #60a5fa, #3b82f6);
            border: none;
            border-radius: 10px;
            color: #fff;
            font-size: 17px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.4s;
            position: relative;
            overflow: hidden;
        }

        .submit-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transition: left 0.5s;
        }

        .submit-btn:hover::before {
            left: 100%;
        }

        .submit-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 40px rgba(96, 165, 250, 0.5);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
            .hero {
                flex-direction: column-reverse;
                padding: 140px 40px 50px;
                gap: 50px;
            }

            .hero-right {
                flex: none;
            }

            .hero-left h1 {
                font-size: 52px;
            }

            .about-content {
                flex-direction: column;
            }

            .skills-grid,
            .projects-grid {
                grid-template-columns: repeat(2, 1fr);
            }

            .section {
                padding: 80px 40px;
            }

            nav {
                padding: 20px 40px;
            }
        }

        @media (max-width: 768px) {
            nav {
                padding: 15px 25px;
            }

            nav.scrolled {
                padding: 12px 25px;
            }

            .logo {
                font-size: 20px;
            }

            .nav-links {
                gap: 25px;
            }

            .nav-links a {
                font-size: 14px;
            }

            .profile-image {
                width: 300px;
                height: 360px;
            }

            .hero-left h1 {
                font-size: 40px;
            }

            .hero-left h2 {
                font-size: 20px;
            }

            .section h2 {
                font-size: 36px;
                margin-bottom: 50px;
            }

            .cta-buttons {
                flex-direction: column;
                width: 100%;
            }

            .cta-btn {
                width: 100%;
                text-align: center;
            }

            .skills-grid,
            .projects-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="bg-animation"></div>

    <!-- Navigation -->
    <nav id="navbar">
        <div class="logo">BK</div>
        <ul class="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero">
        <div class="hero-left">
            <h1>BALA KRISHNAN M</h1>
            <h2>B.Tech AI & Data Science Student</h2>
            <p>Passionate programmer and developer with expertise in C, C++, Java, Python, HTML, and CSS. Currently pursuing AI & Data Science at Karunya Institute of Technology and Sciences, dedicated to creating innovative solutions and mastering new technologies.</p>
            <div class="cta-buttons">
                <a href="#projects" class="cta-btn">View My Work</a>
                <a href="#contact" class="cta-btn cta-btn-secondary">Get In Touch</a>
            </div>
        </div>
        <div class="hero-right">
            <div class="profile-image">
                <div class="profile-placeholder">👨‍💻</div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="section">
        <div class="section-content">
            <h2>About Me</h2>
            <div class="about-content">
                <div class="about-text">
                    <p>
                        I'm Bala Krishnan M, a passionate B.Tech 2nd year student pursuing Artificial Intelligence and Data Science 
                        at Karunya Institute of Technology and Sciences. I'm dedicated to learning and mastering various programming 
                        languages and web technologies.
                    </p>
                    <p>
                        My journey in technology is driven by curiosity and a desire to solve real-world problems through innovative 
                        solutions. I believe in continuous learning and staying updated with the latest trends in AI, data science, 
                        and software development.
                    </p>
                    <div class="contact-quick">
                        <p><strong>📧 Email:</strong> <a href="mailto:balakrishnanm@karunya.edu.in">balakrishnanm@karunya.edu.in</a></p>
                        <p><strong>📱 Phone:</strong> <a href="tel:+917418446844">+91 7418446844</a></p>
                        <p><strong>🎓 Institution:</strong> Karunya Institute of Technology and Sciences</p>
                        <p><strong>📚 Course:</strong> B.Tech 2nd Year - AI & Data Science</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Skills Section -->
    <section id="skills" class="section">
        <div class="section-content">
            <h2>My Skills</h2>
            <div class="skills-grid">
                <div class="skill-card">
                    <h3>💻 C & C++</h3>
                    <p>Strong foundation in system programming, data structures, and algorithms. Experience in building efficient and optimized solutions.</p>
                </div>
                <div class="skill-card">
                    <h3>☕ Java</h3>
                    <p>Object-oriented programming expertise. Developing robust applications with strong understanding of OOP principles.</p>
                </div>
                <div class="skill-card">
                    <h3>🐍 Python</h3>
                    <p>Proficient in Python for data analysis, automation, and AI/ML applications. Clean and readable code implementation.</p>
                </div>
                <div class="skill-card">
                    <h3>🌐 Web Development</h3>
                    <p>HTML & CSS for creating responsive, modern web interfaces. Focus on user experience and clean design.</p>
                </div>
                <div class="skill-card">
                    <h3>🤖 AI & Data Science</h3>
                    <p>Currently pursuing B.Tech in AI&DS. Learning machine learning algorithms, data analysis, and statistical modeling.</p>
                </div>
                <div class="skill-card">
                    <h3>🎯 Problem Solving</h3>
                    <p>Strong analytical thinking and algorithmic problem-solving skills. Passionate about competitive programming.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="section">
        <div class="section-content">
            <h2>Featured Projects</h2>
            <div class="projects-grid">
                <div class="project-card">
                    <div class="project-img">🚀</div>
                    <div class="project-info">
                        <h3>Portfolio Website</h3>
                        <p>A modern, responsive portfolio showcasing my skills and projects using HTML, CSS, and JavaScript with smooth animations and clean design.</p>
                    </div>
                </div>
                <div class="project-card">
                    <div class="project-img">💎</div>
                    <div class="project-info">
                        <h3>Programming Projects</h3>
                        <p>Collection of projects built with C, C++, Java, and Python demonstrating data structures, algorithms, and problem-solving skills.</p>
                    </div>
                </div>
                <div class="project-card">
                    <div class="project-img">🎯</div>
                    <div class="project-info">
                        <h3>AI & Data Science Projects</h3>
                        <p>Exploring machine learning algorithms, data analysis techniques, and building predictive models as part of my academic journey.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="section">
        <div class="section-content">
            <h2>Get In Touch</h2>
            <div class="contact-container">
                <div class="contact-info">
                    <p><strong>Name:</strong> Bala Krishnan M</p>
                    <p><strong>Education:</strong> B.Tech 2nd Year - AI & Data Science</p>
                    <p><strong>Institution:</strong> Karunya Institute of Technology and Sciences</p>
                    <p><strong>Email:</strong> <a href="mailto:balakrishnanm@karunya.edu.in">balakrishnanm@karunya.edu.in</a></p>
                    <p><strong>Phone:</strong> <a href="tel:+917418446844">+91 7418446844</a></p>
                </div>
                <form class="contact-form">
                    <div class="form-group">
                        <label>Your Name</label>
                        <input type="text" required>
                    </div>
                    <div class="form-group">
                        <label>Your Email</label>
                        <input type="email" required>
                    </div>
                    <div class="form-group">
                        <label>Your Message</label>
                        <textarea required></textarea>
                    </div>
                    <button type="submit" class="submit-btn">Send Message</button>
                </form>
            </div>
        </div>
    </section>

    <script>
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Form submission
        document.querySelector('.contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            e.target.reset();
        });

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe skill cards and project cards
        document.querySelectorAll('.skill-card, .project-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s, transform 0.6s';
            observer.observe(card);
        });
    </script>
</body>
</html>
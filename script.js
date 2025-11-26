
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const sections = document.querySelectorAll('section');
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});


navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


window.addEventListener('scroll', () => {
    
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
    
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    
    loadServices();
    
    
    loadTestimonials();
    
    
    loadBlogPosts();
    
    
    if (document.getElementById('team-container')) {
        loadTeamMembers();
    }
    
    
    loadTechNews();
    
    
    initScrollAnimations();
    
    
    if (contactForm) {
        initFormValidation();
    }
});


function loadServices() {
    const servicesContainer = document.getElementById('services-container');
    if (!servicesContainer) return;
    
    
    const services = [
        {
            title: 'Web Development',
            description: 'Custom web applications built with cutting-edge technologies to drive your business forward.',
            image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Mobile Applications',
            description: 'Native and cross-platform mobile solutions that deliver exceptional user experiences.',
            image: 'https://images.unsplash.com/photo-1551706597-646d8c5d8f7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Cloud Solutions',
            description: 'Scalable cloud infrastructure and services to optimize your operations and reduce costs.',
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'AI & Machine Learning',
            description: 'Intelligent solutions that leverage data to automate processes and generate insights.',
            image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Cybersecurity',
            description: 'Comprehensive security solutions to protect your digital assets and ensure compliance.',
            image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Technology Consulting',
            description: 'Strategic guidance to help you navigate technology decisions and digital transformation.',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        }
    ];
    
    servicesContainer.innerHTML = '';
    
    services.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.title}" class="service-img">
            <div class="service-content">
                <h3 class="service-title">${service.title}</h3>
                <p class="service-description">${service.description}</p>
                <a href="#" class="btn btn-primary">Learn More</a>
            </div>
        `;
        
        servicesContainer.appendChild(serviceCard);
        
        
        setTimeout(() => {
            serviceCard.classList.add('animate');
        }, index * 100);
    });
}


function loadTestimonials() {
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (!testimonialsContainer) return;
    
    
    const testimonials = [
        {
            text: 'Techvision transformed our digital infrastructure, resulting in a 40% increase in operational efficiency. Their expertise in cloud solutions is unmatched.',
            author: 'Michael Reynolds',
            position: 'CTO, Global Finance Inc.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
        },
        {
            text: 'The mobile application developed by Techvision has revolutionized how we interact with our customers. User engagement has increased by 65%.',
            author: 'Sarah Johnson',
            position: 'Product Director, RetailPlus',
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
        },
        {
            text: 'Working with Techvision on our AI implementation was a game-changer. Their team delivered beyond our expectations and on schedule.',
            author: 'David Chen',
            position: 'CEO, HealthTech Solutions',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
        }
    ];
    
    testimonialsContainer.innerHTML = '';
    
    testimonials.forEach((testimonial, index) => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        testimonialCard.innerHTML = `
            <p class="testimonial-text">${testimonial.text}</p>
            <div class="testimonial-author">
                <img src="${testimonial.image}" alt="${testimonial.author}" class="author-img">
                <div class="author-info">
                    <h4>${testimonial.author}</h4>
                    <p>${testimonial.position}</p>
                </div>
            </div>
        `;
        
        testimonialsContainer.appendChild(testimonialCard);
        
        
        setTimeout(() => {
            testimonialCard.classList.add('animate');
        }, index * 100);
    });
}


function loadBlogPosts() {
    const blogContainer = document.getElementById('blog-container');
    if (!blogContainer) return;
    
    
    const blogPosts = [
        {
            title: 'The Future of AI in Business',
            excerpt: 'Exploring how artificial intelligence is reshaping industries and creating new opportunities for growth.',
            date: 'June 15, 2023',
            image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Cloud Migration Best Practices',
            excerpt: 'A comprehensive guide to successfully migrating your infrastructure to the cloud with minimal disruption.',
            date: 'May 28, 2023',
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Cybersecurity Trends for 2023',
            excerpt: 'Key security trends and threats to watch out for this year, and how to protect your organization.',
            date: 'May 10, 2023',
            image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        }
    ];
    
    blogContainer.innerHTML = '';
    
    blogPosts.forEach((post, index) => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        blogCard.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="blog-img">
            <div class="blog-content">
                <p class="blog-date">${post.date}</p>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <a href="#" class="blog-link">Read More <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        
        blogContainer.appendChild(blogCard);
        
        // Add animation with delay
        setTimeout(() => {
            blogCard.classList.add('animate');
        }, index * 100);
    });
}


function loadTeamMembers() {
    const teamContainer = document.getElementById('team-container');
    if (!teamContainer) return;
    
    
    const teamMembers = [
        {
            name: 'Alexandra Chen',
            position: 'CEO & Founder',
            bio: 'Visionary leader with 15+ years in technology innovation and digital transformation.',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
        },
        {
            name: 'Marcus Johnson',
            position: 'CTO',
            bio: 'Technology strategist specializing in scalable architectures and emerging technologies.',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
        },
        {
            name: 'Sophia Rodriguez',
            position: 'Head of AI Research',
            bio: 'AI expert with a PhD in Machine Learning and extensive industry experience.',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
        },
        {
            name: 'David Kim',
            position: 'Director of Security',
            bio: 'Cybersecurity specialist with certifications in ethical hacking and security architecture.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
        }
    ];
    
    teamContainer.innerHTML = '';
    
    teamMembers.forEach((member, index) => {
        const teamCard = document.createElement('div');
        teamCard.className = 'team-member';
        teamCard.innerHTML = `
            <img src="${member.image}" alt="${member.name}" class="team-img">
            <div class="team-info">
                <h3 class="team-name">${member.name}</h3>
                <p class="team-position">${member.position}</p>
                <p class="team-bio">${member.bio}</p>
            </div>
        `;
        
        teamContainer.appendChild(teamCard);
        
        
        setTimeout(() => {
            teamCard.classList.add('animate');
        }, index * 100);
    });
}


function loadTechNews() {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return;
    
    
    const apiKey = 'YOUR_API_KEY'; 
    const apiUrl = `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=3&apiKey=${apiKey}`;
    
    
    setTimeout(() => {
        const mockNewsData = {
            articles: [
                {
                    title: 'Breakthrough in Quantum Computing Announced',
                    description: 'Scientists achieve new milestone in quantum computing, bringing practical applications closer to reality.',
                    publishedAt: '2023-06-20T10:30:00Z',
                    source: { name: 'Tech Journal' },
                    url: '#'
                },
                {
                    title: 'New AI Model Surpasses Human Performance in Complex Tasks',
                    description: 'Researchers develop an AI system that outperforms humans in a range of complex cognitive tasks.',
                    publishedAt: '2023-06-19T14:45:00Z',
                    source: { name: 'AI Today' },
                    url: '#'
                },
                {
                    title: 'Global Cybersecurity Threats on the Rise, Report Finds',
                    description: 'A new report highlights increasing cybersecurity threats and the need for enhanced protection measures.',
                    publishedAt: '2023-06-18T09:15:00Z',
                    source: { name: 'Security Weekly' },
                    url: '#'
                }
            ]
        };
        
        displayNewsData(mockNewsData);
    }, 1500);
    
    
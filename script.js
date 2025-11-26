// ============================================
// Smooth Scrolling
// ============================================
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

// ============================================
// Contact Us Button
// ============================================
document.querySelector('.btn-primary')?.addEventListener('click', function() {
    const contactSection = document.querySelector('.contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
});

// ============================================
// Read More Functionality
// ============================================
document.querySelector('.btn-secondary')?.addEventListener('click', function() {
    const knowledgeText = document.querySelector('.knowledge-text');
    const hiddenContent = document.createElement('div');
    hiddenContent.className = 'hidden-content';
    hiddenContent.innerHTML = `
        <p>収穫後、コーヒー豆は2つの方法のいずれかで処理されます：乾燥法または湿式法です。乾燥法はコーヒーを処理する伝統的な方法で、水資源が限られている多くの国でまだ使用されています。摘みたてのチェリーは巨大な表面に広げられ、太陽の下で乾燥させます。湿式法では、収穫後にコーヒーチェリーから果肉が取り除かれ、羊皮紙の皮だけが残った状態で豆を乾燥させます。</p>
        <p>豆が処理されると、それらは選別され、等級付けされます。その後、豆はローストされ、私たちが知っていて愛している香り高い茶色の豆に変わります。ローストプロセスは、コーヒーの風味プロファイルを決定するため、重要です。</p>
    `;
    
    if (!knowledgeText.querySelector('.hidden-content')) {
        knowledgeText.appendChild(hiddenContent);
        hiddenContent.style.display = 'block';
        setTimeout(() => hiddenContent.classList.add('show'), 10);
        this.textContent = '折りたたむ';
    } else {
        const existing = knowledgeText.querySelector('.hidden-content');
        existing.classList.remove('show');
        setTimeout(() => {
            existing.remove();
            this.textContent = '続きを読む';
        }, 300);
    }
});

// ============================================
// Enhanced Header Scroll Effect
// ============================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
        header.style.padding = '20px 0';
        header.classList.add('scrolled');
        
        // Animate logo
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.style.transform = 'scale(0.95)';
            logo.style.transition = 'transform 0.3s ease';
        }
    } else {
        header.style.boxShadow = 'none';
        header.style.backgroundColor = '#ffffff';
        header.style.backdropFilter = 'none';
        header.style.padding = '30px 0';
        header.classList.remove('scrolled');
        
        // Reset logo
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.style.transform = 'scale(1)';
        }
    }
    
    // Hide/show header on scroll
    if (currentScroll > lastScroll && currentScroll > 200) {
        header.style.transform = 'translateY(-100%)';
        header.style.transition = 'transform 0.3s ease';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    // Active navigation highlighting
    updateActiveNavigation();
    
    // Show/hide back to top button
    toggleBackToTop(currentScroll);
    
    lastScroll = currentScroll;
});

// ============================================
// Active Navigation Highlighting
// ============================================
function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ============================================
// Enhanced Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Add stagger effect for multiple items
            if (entry.target.classList.contains('stagger-item')) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Enhanced observer for more elements
const enhancedObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

// Observe all sections and features
document.addEventListener('DOMContentLoaded', () => {
    // Standard fade-on-scroll elements
    document.querySelectorAll('section, .feature, .product-card').forEach(el => {
        el.classList.add('fade-on-scroll');
        observer.observe(el);
    });
    
    // Enhanced animations for specific elements
    document.querySelectorAll('.contact-item, .knowledge-text p, .feature p').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        enhancedObserver.observe(el);
    });
    
    // Stagger animation for product cards
    document.querySelectorAll('.product-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});

// ============================================
// Enhanced Product Card Hover Effects
// ============================================
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
        
        // Animate product info
        const productInfo = this.querySelector('.product-info');
        if (productInfo) {
            productInfo.style.transform = 'translateY(-5px)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
        
        const productInfo = this.querySelector('.product-info');
        if (productInfo) {
            productInfo.style.transform = 'translateY(0)';
        }
    });
    
    // Add mouse move effect for 3D tilt
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `translateY(-10px) scale(1.02) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
});

// ============================================
// Image Lazy Loading & Zoom Effect
// ============================================
document.querySelectorAll('img').forEach(img => {
    // Lazy loading
    if ('loading' in HTMLImageElement.prototype) {
        img.loading = 'lazy';
    }
    
    // Zoom effect on hover
    img.addEventListener('mouseenter', function() {
        if (this.closest('.product-card img') || this.closest('.knowledge-image img')) {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.4s ease';
        }
    });
    
    img.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ============================================
// Back to Top Button
// ============================================
function createBackToTopButton() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.innerHTML = '↑';
    button.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(button);
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function toggleBackToTop(scrollPosition) {
    const button = document.querySelector('.back-to-top');
    if (button) {
        if (scrollPosition > 300) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    }
}

// ============================================
// Mobile Menu Toggle
// ============================================
function createMobileMenu() {
    const nav = document.querySelector('.nav');
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '☰';
            toggle.setAttribute('aria-label', 'Toggle menu');
            document.querySelector('.header .container').insertBefore(toggle, nav);
            
            toggle.addEventListener('click', () => {
                nav.classList.toggle('mobile-open');
                toggle.innerHTML = nav.classList.contains('mobile-open') ? '✕' : '☰';
            });
        }
    }
}

// ============================================
// Form Validation (if contact form exists)
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================
// Enhanced Feature Icons Animation
// ============================================
document.querySelectorAll('.feature-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2) rotate(5deg)';
        this.style.transition = 'transform 0.3s ease';
        this.style.filter = 'drop-shadow(0 5px 15px rgba(139, 69, 19, 0.3))';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
        this.style.filter = 'none';
    });
    
    // Add click animation
    icon.addEventListener('click', function() {
        this.style.animation = 'bounce 0.6s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 600);
    });
});

// ============================================
// Enhanced Parallax Effect for Hero Section
// ============================================
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image img');
    const heroText = document.querySelector('.hero-text');
    
    if (heroImage) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroImage.style.transform = `translateY(${rate}px) scale(${1 + scrolled * 0.0005})`;
    }
    
    if (heroText) {
        const scrolled = window.pageYOffset;
        const opacity = Math.max(0, 1 - scrolled * 0.002);
        heroText.style.opacity = opacity;
    }
    
    // Parallax for other sections
    const knowledgeImage = document.querySelector('.knowledge-image img');
    if (knowledgeImage) {
        const rect = knowledgeImage.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const scrolled = window.pageYOffset;
            const rate = (scrolled - rect.top) * 0.2;
            knowledgeImage.style.transform = `translateY(${rate}px)`;
        }
    }
});

// ============================================
// Contact Form Handling
// ============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (validateEmail(email)) {
            // Show success message
            const notification = document.createElement('div');
            notification.className = 'cart-notification';
            notification.style.background = '#4a7c59';
            notification.innerHTML = '<span>✓ メッセージが正常に送信されました！すぐにご連絡いたします。</span>';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 3000);
            
            // Reset form
            contactForm.reset();
        } else {
            alert('有効なメールアドレスを入力してください。');
        }
    });
}

// ============================================
// Gallery Lightbox (optional enhancement)
// ============================================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'gallery-lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                <img src="${img.src}" alt="${img.alt}">
            </div>
        `;
        document.body.appendChild(lightbox);
        setTimeout(() => lightbox.classList.add('show'), 10);
        
        lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            lightbox.classList.remove('show');
            setTimeout(() => lightbox.remove(), 300);
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('show');
                setTimeout(() => lightbox.remove(), 300);
            }
        });
    });
});

// ============================================
// Initialize on Page Load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    createBackToTopButton();
    createMobileMenu();
    updateActiveNavigation();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        createMobileMenu();
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        const nav = document.querySelector('.nav');
        const toggle = document.querySelector('.mobile-menu-toggle');
        if (nav && toggle && !nav.contains(e.target) && !toggle.contains(e.target)) {
            nav.classList.remove('mobile-open');
            if (toggle) toggle.innerHTML = '☰';
        }
    });
});

// ============================================
// Loading Animation
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations after page load
    setTimeout(() => {
        // Animate sections that should appear on load
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            if (section.classList.contains('knowledge') || 
                section.classList.contains('coffee-easy') ||
                section.classList.contains('contact')) {
                section.style.opacity = '1';
            }
        });
        
        // Animate features with stagger
        const features = document.querySelectorAll('.feature');
        features.forEach((feature, index) => {
            setTimeout(() => {
                feature.style.opacity = '1';
            }, index * 200);
        });
        
        // Animate product cards with stagger
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
            }, index * 150);
        });
    }, 100);
});

// ============================================
// Blog Functionality
// ============================================
const blogPosts = {
    1: {
        title: "コーヒー豆の選別と等級付けの重要性",
        date: "2024年1月15日",
        author: "by CafeDeParis",
        category: "コーヒーの知識",
        image: "写真素材_CafeDeParis/img3.jpg",
        content: `
            <p>コーヒー豆の選別と等級付けは、高品質なコーヒーを生産する上で最も重要なステップの一つです。このプロセスでは、豆のサイズ、密度、欠陥の有無など、さまざまな要因を考慮します。</p>
            
            <p>選別プロセスは、収穫されたコーヒーチェリーから始まります。まず、未熟な果実や過熟した果実を手作業で取り除きます。その後、果肉を除去し、豆を乾燥させます。乾燥後、豆はサイズ、密度、色、欠陥に基づいて分類されます。</p>
            
            <p>等級付けシステムは、豆の品質を評価する標準化された方法です。一般的に、豆はサイズ（スクリーンサイズ）と欠陥の数に基づいて等級付けされます。高品質の豆は、均一なサイズ、欠陥が少なく、密度が高い特徴を持っています。</p>
            
            <p>適切な選別と等級付けにより、コーヒーの風味の一貫性が保証されます。各等級の豆は、特定の風味特性を持ち、異なるローストプロファイルに適しています。私たちは、最高品質の豆のみを選別し、お客様に最高のコーヒー体験を提供することを約束します。</p>
        `
    },
    2: {
        title: "完璧なコーヒーを淹れるための5つのヒント",
        date: "2024年1月10日",
        author: "by CafeDeParis",
        category: "淹れ方",
        image: "写真素材_CafeDeParis/img2.jpg",
        content: `
            <p>自宅でカフェ品質のコーヒーを淹れることは、適切な知識と技術があれば可能です。この記事では、コーヒーの風味を最大限に引き出すための実践的なヒントを紹介します。</p>
            
            <h3>1. 新鮮な豆を使用する</h3>
            <p>コーヒーの風味は、豆の新鮮さに大きく依存します。可能な限り、焙煎後2週間以内の豆を使用してください。豆は密閉容器に保存し、直射日光を避けてください。</p>
            
            <h3>2. 適切な粉砕サイズ</h3>
            <p>淹れ方に応じて、適切な粉砕サイズを選択することが重要です。エスプレッソには細挽き、ドリップには中挽き、フレンチプレスには粗挽きが適しています。</p>
            
            <h3>3. 正確な水の温度</h3>
            <p>理想的な抽出温度は90-96°Cです。沸騰したお湯を少し冷ましてから使用することで、苦味を避け、風味を引き出せます。</p>
            
            <h3>4. 適切なコーヒーと水の比率</h3>
            <p>一般的な比率は、コーヒー1に対して水15-18です。好みに応じて調整できますが、この比率から始めることをお勧めします。</p>
            
            <h3>5. 抽出時間の管理</h3>
            <p>抽出時間は、淹れ方によって異なります。エスプレッソは25-30秒、ドリップは3-4分、フレンチプレスは4-5分が目安です。時間を正確に管理することで、過抽出や抽出不足を防げます。</p>
        `
    },
    3: {
        title: "持続可能なコーヒー栽培の未来",
        date: "2024年1月5日",
        author: "by CafeDeParis",
        category: "持続可能性",
        image: "写真素材_CafeDeParis/img5.jpg",
        content: `
            <p>持続可能なコーヒー栽培は、環境保護とコーヒー農家の生活の質を向上させるために不可欠です。この記事では、持続可能な農業慣行の重要性と、私たちがどのように貢献しているかを探ります。</p>
            
            <p>持続可能なコーヒー栽培には、環境、社会、経済の3つの側面があります。環境的には、生物多様性の保護、水資源の管理、化学肥料の使用削減が重要です。社会的には、農家の公正な賃金、安全な労働環境、地域コミュニティの支援が含まれます。経済的には、長期的な収益性と市場の安定性が求められます。</p>
            
            <p>私たちは、認証された持続可能なコーヒー農園と直接取引を行い、農家に公正な価格を支払っています。また、環境に配慮した包装材を使用し、カーボンフットプリントの削減に取り組んでいます。</p>
            
            <p>持続可能なコーヒー栽培は、単なるトレンドではなく、コーヒー産業の未来を確保するための必須の取り組みです。私たちは、次世代のためにコーヒー産業を持続可能なものにする責任を負っています。</p>
        `
    },
    4: {
        title: "コーヒーローストの芸術：浅煎りから深煎りまで",
        date: "2023年12月28日",
        author: "by CafeDeParis",
        category: "ロースト",
        image: "写真素材_CafeDeParis/img4.jpg",
        content: `
            <p>ローストレベルは、コーヒーの風味プロファイルに大きな影響を与えます。浅煎りから深煎りまで、各ローストレベルがどのようにコーヒーの特性を変えるかを探ります。</p>
            
            <h3>浅煎り（ライトロースト）</h3>
            <p>浅煎りは、豆の本来の風味を最大限に引き出します。フルーティで明るい酸味、花のような香りが特徴です。エチオピアやケニアなどのアフリカ産コーヒーに最適です。</p>
            
            <h3>中煎り（ミディアムロースト）</h3>
            <p>中煎りは、バランスの取れた風味を提供します。酸味と苦味のバランスが良く、コーヒーの本来の特性を保ちながら、ローストの香ばしさも加わります。コロンビアやグアテマラなどのコーヒーに適しています。</p>
            
            <h3>深煎り（ダークロースト）</h3>
            <p>深煎りは、強い苦味と香ばしい風味が特徴です。コーヒーの本来の風味は後退し、ローストの風味が前面に出ます。エスプレッソやイタリアンスタイルのコーヒーに最適です。</p>
            
            <p>私たちのローストマスターは、各豆の特性を理解し、最適なローストレベルを決定します。これにより、各コーヒーの最高の風味を引き出すことができます。</p>
        `
    },
    5: {
        title: "完璧なエスプレッソを抽出するためのガイド",
        date: "2023年12月20日",
        author: "by CafeDeParis",
        category: "エスプレッソ",
        image: "写真素材_CafeDeParis/img6.jpg",
        content: `
            <p>エスプレッソは、コーヒー芸術の頂点です。この記事では、完璧なエスプレッソショットを抽出するための技術、機器、そして秘密を共有します。</p>
            
            <h3>適切な機器</h3>
            <p>高品質なエスプレッソマシンとグラインダーは、完璧なエスプレッソを抽出するための基本です。マシンは9バールの圧力と適切な温度管理ができるものを選びましょう。</p>
            
            <h3>豆の選択</h3>
            <p>エスプレッソには、深煎りの豆が適しています。ブレンドを使用する場合は、異なる産地の豆を組み合わせることで、複雑な風味を作り出せます。</p>
            
            <h3>粉砕とタンピング</h3>
            <p>豆は細挽きにし、均一にタンピングします。タンピングの圧力は一貫性が重要で、約15-20kgの圧力が推奨されます。</p>
            
            <h3>抽出パラメータ</h3>
            <p>理想的なエスプレッソは、25-30秒で25-30ml抽出されます。最初の数滴は濃い色（エスプレッソの「ハート」）、中間は黄金色（「ボディ」）、最後は薄い色（「クレマ」）になります。</p>
            
            <p>完璧なエスプレッソは、練習と経験によって習得できます。各ステップを注意深く行い、結果を記録することで、一貫した高品質なエスプレッソを抽出できるようになります。</p>
        `
    },
    6: {
        title: "世界のコーヒー産地を探索：エチオピアからコロンビアまで",
        date: "2023年12月15日",
        author: "by CafeDeParis",
        category: "産地",
        image: "写真素材_CafeDeParis/img7.jpg",
        content: `
            <p>世界各地のコーヒー産地は、それぞれ独自の風味特性を持っています。エチオピアのフルーティな風味から、コロンビアのバランスの取れた味わいまで、世界のコーヒーを旅します。</p>
            
            <h3>エチオピア</h3>
            <p>コーヒーの発祥地であるエチオピアは、独特のフルーティで花のような風味で知られています。イエルガチェフやシダモなどの地域は、特に高品質なコーヒーで有名です。</p>
            
            <h3>コロンビア</h3>
            <p>コロンビアのコーヒーは、バランスの取れた風味と滑らかな口当たりが特徴です。標高の高い地域で栽培され、マイルドで甘みのある風味を持っています。</p>
            
            <h3>ブラジル</h3>
            <p>世界最大のコーヒー生産国であるブラジルは、ナッツのような風味と低い酸味が特徴です。エスプレッソブレンドのベースとしてよく使用されます。</p>
            
            <h3>グアテマラ</h3>
            <p>グアテマラのコーヒーは、複雑な風味と明るい酸味で知られています。火山性土壌と標高の高い栽培環境が、独特の風味を生み出します。</p>
            
            <p>各産地のコーヒーは、その地域の気候、土壌、栽培方法によって独特の風味を持っています。私たちは、世界中の最高品質のコーヒーを厳選し、お客様に提供しています。</p>
        `
    }
};

// Blog category filtering
document.querySelectorAll('.category-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const category = this.dataset.category;
        
        // Update active state
        document.querySelectorAll('.category-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        // Filter posts
        const posts = document.querySelectorAll('.blog-post');
        posts.forEach(post => {
            if (category === 'all' || post.dataset.category === category) {
                post.style.display = 'flex';
                setTimeout(() => {
                    post.style.opacity = '1';
                    post.style.transform = 'translateY(0)';
                }, 10);
            } else {
                post.style.opacity = '0';
                post.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    post.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Blog search functionality
const blogSearchInput = document.getElementById('blog-search-input');
const blogSearchButton = document.querySelector('.btn-search');

if (blogSearchInput && blogSearchButton) {
    blogSearchButton.addEventListener('click', function(e) {
        e.preventDefault();
        performBlogSearch();
    });
    
    blogSearchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            performBlogSearch();
        }
    });
}

function performBlogSearch() {
    const searchTerm = blogSearchInput.value.toLowerCase().trim();
    const posts = document.querySelectorAll('.blog-post');
    
    if (!searchTerm) {
        posts.forEach(post => {
            post.style.display = 'flex';
            post.style.opacity = '1';
        });
        return;
    }
    
    posts.forEach(post => {
        const title = post.querySelector('.blog-post-title').textContent.toLowerCase();
        const excerpt = post.querySelector('.blog-post-excerpt').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
            post.style.display = 'flex';
            post.style.opacity = '1';
        } else {
            post.style.display = 'none';
        }
    });
}

// Blog modal functionality
const blogModal = document.getElementById('blogModal');
const blogModalBody = document.getElementById('blogModalBody');
const blogModalClose = document.querySelector('.blog-modal-close');

document.querySelectorAll('.btn-read-more').forEach(btn => {
    btn.addEventListener('click', function() {
        const postId = this.dataset.postId;
        const post = blogPosts[postId];
        
        if (post) {
            blogModalBody.innerHTML = `
                <div class="blog-post-image">
                    <img src="${post.image}" alt="${post.title}">
                    <div class="blog-post-category">${post.category}</div>
                </div>
                <div class="blog-post-meta">
                    <span class="blog-post-date">${post.date}</span>
                    <span class="blog-post-author">${post.author}</span>
                </div>
                <h2 class="blog-post-title">${post.title}</h2>
                <div class="blog-post-full-content">
                    ${post.content}
                </div>
            `;
            
            blogModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

if (blogModalClose) {
    blogModalClose.addEventListener('click', closeBlogModal);
}

if (blogModal) {
    blogModal.addEventListener('click', function(e) {
        if (e.target === blogModal) {
            closeBlogModal();
        }
    });
}

function closeBlogModal() {
    blogModal.classList.remove('show');
    document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && blogModal && blogModal.classList.contains('show')) {
        closeBlogModal();
    }
});

// ============================================
// Enhanced Button Animations
// ============================================
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    // Ripple effect on click
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
    
    // Pulse animation on hover
    btn.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 2s ease-in-out infinite';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.animation = '';
    });
});

// ============================================
// Text Reveal Animation
// ============================================
function animateTextReveal(element) {
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.opacity = '0';
        span.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.05}s`;
        element.appendChild(span);
    });
}

// ============================================
// Cursor Follow Effect (Optional)
// ============================================
let cursor = null;
document.addEventListener('DOMContentLoaded', () => {
    cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #8B4513;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        display: none;
    `;
    document.body.appendChild(cursor);
    
    // Show custom cursor on desktop only
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.display = 'block';
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
        });
        
        // Scale cursor on hover over interactive elements
        document.querySelectorAll('a, button, .product-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.backgroundColor = 'rgba(139, 69, 19, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    }
});



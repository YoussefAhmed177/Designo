// ============================================
// Designo Website - JavaScript Code
// ============================================

// ============ تهيئة مكتبة AOS للأنيميشن ============
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ============ تأثير النافبار عند السكرول ============
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============ سكرول سلس للروابط ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
            
            // إغلاق القائمة المتنقلة إذا كانت مفتوحة
            const navbarToggler = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
});

// ============ تحديث السنة في الفوتر ============
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ============ متغيرات إدارة الفيديو ============
let currentVideo = null;
let videoModalInstance = null;

// ============ دالة قوية لإيقاف الفيديو نهائيًا ============
function stopVideoCompletely(videoElement) {
    if (!videoElement) return;
    
    // تسجيل في الكونسول للمراقبة
    console.log('🛑 جاري إيقاف الفيديو نهائيًا...');
    
    // 1. إيقاف التشغيل فورًا
    videoElement.pause();
    
    // 2. العودة للبداية
    videoElement.currentTime = 0;
    
    // 3. كتم الصوت تمامًا
    videoElement.muted = true;
    videoElement.volume = 0;
    
    // 4. مسح مصدر الفيديو
    videoElement.src = "";
    
    // 5. إزالة كل عناصر المصدر الداخلية
    while(videoElement.firstChild) {
        videoElement.removeChild(videoElement.firstChild);
    }
    
    // 6. إضافة مصدر فارغ
    const emptySource = document.createElement('source');
    emptySource.src = "";
    emptySource.type = "video/mp4";
    videoElement.appendChild(emptySource);
    
    // 7. إعادة تحميل الفيديو الفارغ
    videoElement.load();
    
    // 8. تعطيل عناصر التحكم مؤقتًا
    videoElement.controls = false;
    
    // 9. إعادة تعيين الأبعاد
    videoElement.style.width = "0";
    videoElement.style.height = "0";
    
    // 10. إضافة تأخير بسيط ثم إعادة التحكم
    setTimeout(() => {
        videoElement.controls = true;
        videoElement.style.width = "";
        videoElement.style.height = "";
    }, 100);
    
    console.log('✅ الفيديو توقف تمامًا');
}

// ============ فتح مودال الفيديو ============
function openVideoModal(videoSrc) {
    console.log('🎬 جاري فتح الفيديو:', videoSrc);
    
    // 1. أولًا: إيقاف أي فيديو شغال حاليًا
    if (currentVideo) {
        stopVideoCompletely(currentVideo);
    }
    
    // 2. إيقاف جميع الفيديوهات في الصفحة
    document.querySelectorAll('video').forEach(video => {
        if (video.id !== 'modalVideo') {
            video.pause();
            video.currentTime = 0;
            video.muted = true;
        }
    });
    
    // 3. تحضير الفيديو في المودال
    const modalVideo = document.getElementById('modalVideo');
    
    // 4. تنظيف الفيديو القديم
    stopVideoCompletely(modalVideo);
    
    // 5. تعيين المصدر الجديد
    modalVideo.src = videoSrc;
    currentVideo = modalVideo;
    
    // 6. تحميل الفيديو الجديد
    modalVideo.load();
    
    // 7. إنشاء وعرض المودال
    videoModalInstance = new bootstrap.Modal(document.getElementById('videoModal'));
    videoModalInstance.show();
    
    // 8. تشغيل الفيديو بعد فتح المودال
    modalVideo.onloadeddata = function() {
        // تشغيل الصوت
        modalVideo.muted = false;
        modalVideo.volume = 1;
        
        // محاولة التشغيل
        modalVideo.play().catch(e => {
            console.log("⚠️ المتصفح منع التشغيل التلقائي");
        });
    };
}

// ============ فتح مودال الصور ============
function openImageModal(imageSrc) {
    const modalImage = document.getElementById('modalImage');
    const imageModal = new bootstrap.Modal(document.getElementById('imageModal'));
    
    modalImage.src = imageSrc;
    imageModal.show();
}

// ============ التحكم في الفيديوهات الصغيرة في الصفحة ============
document.querySelectorAll('.portfolio-video').forEach(videoContainer => {
    const video = videoContainer.querySelector('video');
    const overlay = videoContainer.querySelector('.video-overlay');
    
    if (video && overlay) {
        // عند الضغط على الفيديو الصغير
        overlay.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                overlay.style.opacity = '0';
            } else {
                video.pause();
                overlay.style.opacity = '1';
            }
        });
        
        // عند انتهاء الفيديو
        video.addEventListener('ended', () => {
            overlay.style.opacity = '1';
        });
        
        // عند إيقاف الفيديو
        video.addEventListener('pause', () => {
            overlay.style.opacity = '1';
        });
        
        // عند تشغيل الفيديو
        video.addEventListener('play', () => {
            overlay.style.opacity = '0';
        });
    }
});

// ============ الأحداث الرئيسية لإيقاف الفيديو ============

// 1. عند الضغط على زر ❌ (علامة الغلق) - الحل الأساسي
document.querySelector('#videoModal .btn-close').addEventListener('click', function(e) {
    console.log('❌ تم الضغط على زر الإغلاق');
    e.stopPropagation(); // منع انتشار الحدث
    
    // إيقاف الفيديو نهائيًا
    const modalVideo = document.getElementById('modalVideo');
    if (modalVideo) {
        stopVideoCompletely(modalVideo);
    }
    
    // إخفاء المودال
    if (videoModalInstance) {
        videoModalInstance.hide();
    }
});

// 2. عند إغلاق المودال بأي طريقة
document.getElementById('videoModal').addEventListener('hidden.bs.modal', function() {
    console.log('🚪 المودال تم إغلاقه');
    
    // التأكد من إيقاف الفيديو
    const modalVideo = document.getElementById('modalVideo');
    if (modalVideo) {
        stopVideoCompletely(modalVideo);
    }
});

// 3. عند النقر خارج المودال (على الخلفية)
document.getElementById('videoModal').addEventListener('click', function(event) {
    if (event.target === this) {
        console.log('🌌 تم النقر خارج المودال');
        
        // إيقاف الفيديو
        const modalVideo = document.getElementById('modalVideo');
        if (modalVideo) {
            stopVideoCompletely(modalVideo);
        }
        
        // إخفاء المودال
        if (videoModalInstance) {
            videoModalInstance.hide();
        }
    }
});

// 4. عند الضغط على زر ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        console.log('⌨️ تم الضغط على ESC');
        
        // إيقاف الفيديو أولًا
        const modalVideo = document.getElementById('modalVideo');
        if (modalVideo) {
            stopVideoCompletely(modalVideo);
        }
        
        // إخفاء المودال
        if (videoModalInstance) {
            videoModalInstance.hide();
        }
        
        // إخفاء مودال الصور أيضًا إذا كان مفتوح
        const imageModal = bootstrap.Modal.getInstance(document.getElementById('imageModal'));
        if (imageModal) {
            imageModal.hide();
        }
    }
});

// 5. عند تحميل الصفحة - تنظيف أي فيديوهات قديمة
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 الصفحة تم تحميلها - جاري تنظيف الفيديوهات');
    
    // إيقاف جميع الفيديوهات عند التحميل
    document.querySelectorAll('video').forEach(video => {
        video.pause();
        video.currentTime = 0;
        video.muted = true;
    });
});

// 6. عند تغيير تبويب المتصفح
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('👁️ تم تغيير التبويب - إيقاف الفيديو');
        const modalVideo = document.getElementById('modalVideo');
        if (modalVideo) {
            stopVideoCompletely(modalVideo);
        }
    }
});

// 7. عند الخروج من الصفحة
window.addEventListener('beforeunload', function() {
    console.log('👋 مغادرة الصفحة - إيقاف كل الفيديوهات');
    document.querySelectorAll('video').forEach(video => {
        stopVideoCompletely(video);
    });
});

// 8. عند فتح مودال الصور، إيقاف الفيديو
document.getElementById('imageModal').addEventListener('show.bs.modal', function() {
    console.log('🖼️ فتح مودال الصور - إيقاف الفيديو');
    const modalVideo = document.getElementById('modalVideo');
    if (modalVideo) {
        stopVideoCompletely(modalVideo);
    }
});

// ============ تهيئة التلميحات (Tooltips) ============
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// ============ تأثيرات الريبل على الأزرار ============
const rippleButtons = document.querySelectorAll('.btn-whatsapp, .btn-outline, .btn-cta-whatsapp, .btn-cta-call');
rippleButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const x = e.clientX - e.target.getBoundingClientRect().left;
        const y = e.clientY - e.target.getBoundingClientRect().top;
        
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ============ زر العودة للأعلى ============
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
backToTopButton.classList.add('back-to-top');
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 100px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #FFD700, #FFE55C, #B8860B);
    color: #000;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
`;

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopButton.style.display = 'flex';
    } else {
        backToTopButton.style.display = 'none';
    }
});

document.body.appendChild(backToTopButton);

// ============ تأثيرات Hover للبطاقات ============
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============ إضافة CSS لتأثير الريبل ============
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.7);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn-whatsapp, .btn-outline, .btn-cta-whatsapp, .btn-cta-call {
        position: relative;
        overflow: hidden;
    }
    
    .back-to-top {
        position: fixed;
        bottom: 30px;
        left: 100px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #FFD700, #FFE55C, #B8860B);
        color: #000;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
    }
    
    .back-to-top:hover {
        transform: scale(1.1);
        box-shadow: 0 8px 20px rgba(255, 215, 0, 0.5);
    }
`;
document.head.appendChild(rippleStyle);

// ============ تحسين الأداء: التحميل المتأخر للصور ============
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('🚀 Designo Website JavaScript loaded successfully!');
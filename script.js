// Custom JavaScript for Alkhatri Electronics

$(document).ready(function() {
    // Initialize WowSlider
    initializeSlider();
    
    // Initialize Toast notifications
    toastr.options = {
        "closeButton": true,
        "debug": false,
        "newestOnTop": true,
        "progressBar": true,
        "positionClass": "toast-top-right",
        "preventDuplicates": false,
        "onclick": null,
        "showDuration": "300",
        "hideDuration": "1000",
        "timeOut": "5000",
        "extendedTimeOut": "1000",
        "showEasing": "swing",
        "hideEasing": "linear",
        "showMethod": "fadeIn",
        "hideMethod": "fadeOut"
    };
    
    // Add fade-in animation to elements
    $('.category-card, .product-card').addClass('fade-in-up');
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 100
            }, 1000);
        }
    });
    
    // Form validation
    $('.needs-validation').on('submit', function(event) {
        if (!this.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            toastr.error('يرجى ملء جميع الحقول المطلوبة بشكل صحيح');
        }
        $(this).addClass('was-validated');
    });
    
    // Contact form submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Simulate form submission
        var submitBtn = $(this).find('button[type="submit"]');
        var originalText = submitBtn.html();
        
        submitBtn.html('<span class="loading"></span> جاري الإرسال...');
        submitBtn.prop('disabled', true);
        
        setTimeout(function() {
            toastr.success('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
            $('#contactForm')[0].reset();
            submitBtn.html(originalText);
            submitBtn.prop('disabled', false);
        }, 2000);
    });
    
    // Login form submission
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        var email = $('#loginEmail').val();
        var password = $('#loginPassword').val();
        
        if (validateEmail(email) && password.length >= 6) {
            var submitBtn = $(this).find('button[type="submit"]');
            var originalText = submitBtn.html();
            
            submitBtn.html('<span class="loading"></span> جاري تسجيل الدخول...');
            submitBtn.prop('disabled', true);
            
            setTimeout(function() {
                toastr.success('تم تسجيل الدخول بنجاح!');
                window.location.href = 'index.html';
            }, 2000);
        } else {
            toastr.error('يرجى التحقق من البريد الإلكتروني وكلمة المرور');
        }
    });
    
    // Register form submission
    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        
        var name = $('#registerName').val();
        var email = $('#registerEmail').val();
        var password = $('#registerPassword').val();
        var confirmPassword = $('#confirmPassword').val();
        
        if (name.length < 2) {
            toastr.error('يجب أن يكون الاسم أكثر من حرفين');
            return;
        }
        
        if (!validateEmail(email)) {
            toastr.error('يرجى إدخال بريد إلكتروني صحيح');
            return;
        }
        
        if (password.length < 6) {
            toastr.error('يجب أن تكون كلمة المرور 6 أحرف على الأقل');
            return;
        }
        
        if (password !== confirmPassword) {
            toastr.error('كلمة المرور وتأكيد كلمة المرور غير متطابقتين');
            return;
        }
        
        var submitBtn = $(this).find('button[type="submit"]');
        var originalText = submitBtn.html();
        
        submitBtn.html('<span class="loading"></span> جاري إنشاء الحساب...');
        submitBtn.prop('disabled', true);
        
        setTimeout(function() {
            toastr.success('تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول');
            window.location.href = 'login.html';
        }, 2000);
    });
});

// Initialize WowSlider
function initializeSlider() {
    var currentSlide = 0;
    var slides = $('.ws_images li');
    var totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    // Auto-play slider
    setInterval(function() {
        slides.eq(currentSlide).fadeOut(1000);
        currentSlide = (currentSlide + 1) % totalSlides;
        slides.eq(currentSlide).fadeIn(1000);
        
        // Update bullets
        $('.ws_bullets a').removeClass('ws_selbull');
        $('.ws_bullets a').eq(currentSlide).addClass('ws_selbull');
    }, 4000);
    
    // Bullet navigation
    $('.ws_bullets a').on('click', function(e) {
        e.preventDefault();
        var index = $(this).index();
        
        if (index !== currentSlide) {
            slides.eq(currentSlide).fadeOut(500);
            currentSlide = index;
            slides.eq(currentSlide).fadeIn(500);
            
            $('.ws_bullets a').removeClass('ws_selbull');
            $(this).addClass('ws_selbull');
        }
    });
}

// Show product modal with Ajax
function showProductModal(productName) {
    var modal = $('#productModal');
    var modalTitle = $('#productModalTitle');
    var modalBody = $('#productModalBody');
    
    modalTitle.text('تفاصيل ' + productName);
    modalBody.html('<div class="text-center"><span class="loading"></span> جاري تحميل التفاصيل...</div>');
    
    modal.modal('show');
    
    // Simulate Ajax call
    setTimeout(function() {
        var productDetails = getProductDetails(productName);
        modalBody.html(productDetails);
    }, 1500);
}

// Get product details (simulated data)
function getProductDetails(productName) {
    var products = {
        'iPhone 15 Pro': {
            image: 'images/product1.jpg',
            price: '4,999 ريال',
            description: 'أحدث هاتف ذكي من آبل يتميز بمعالج A17 Pro المتطور وكاميرا احترافية بدقة 48 ميجابكسل.',
            features: [
                'شاشة Super Retina XDR بحجم 6.1 بوصة',
                'معالج A17 Pro',
                'كاميرا ثلاثية 48MP',
                'مقاومة للماء IP68',
                'شحن لاسلكي'
            ]
        },
        'MacBook Pro M3': {
            image: 'images/product2.jpg',
            price: '7,999 ريال',
            description: 'جهاز كمبيوتر محمول عالي الأداء مع معالج M3 الجديد من آبل لأقصى درجات الإنتاجية.',
            features: [
                'معالج Apple M3',
                'ذاكرة وصول عشوائي 16GB',
                'تخزين SSD 512GB',
                'شاشة Retina 14 بوصة',
                'بطارية تدوم 18 ساعة'
            ]
        },
        'iPad Air': {
            image: 'images/product3.jpg',
            price: '2,499 ريال',
            description: 'جهاز لوحي متطور يجمع بين القوة والمرونة للإبداع والإنتاجية في أي مكان.',
            features: [
                'شاشة Liquid Retina 10.9 بوصة',
                'معالج M1',
                'كاميرا 12MP',
                'دعم Apple Pencil',
                'متوفر بألوان متعددة'
            ]
        }
    };
    
    var product = products[productName];
    if (!product) {
        return '<p>عذراً، لم يتم العثور على تفاصيل هذا المنتج.</p>';
    }
    
    var featuresHtml = product.features.map(function(feature) {
        return '<li class="list-group-item border-0 px-0"><i class="fas fa-check text-success me-2"></i>' + feature + '</li>';
    }).join('');
    
    return `
        <div class="row">
            <div class="col-md-6">
                <img src="${product.image}" class="img-fluid rounded" alt="${productName}">
            </div>
            <div class="col-md-6">
                <h4 class="text-primary mb-3">${productName}</h4>
                <p class="text-muted">${product.description}</p>
                <h5 class="text-success mb-3">${product.price}</h5>
                <h6 class="fw-bold mb-2">المواصفات:</h6>
                <ul class="list-group list-group-flush">
                    ${featuresHtml}
                </ul>
            </div>
        </div>
    `;
}

// Email validation function
function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add to cart function
function addToCart(productName, price) {
    toastr.success('تم إضافة ' + productName + ' إلى السلة بنجاح!');
}

// Search functionality
function searchProducts() {
    var searchTerm = $('#searchInput').val().toLowerCase();
    
    if (searchTerm.length < 2) {
        toastr.warning('يرجى إدخال كلمة بحث أكثر من حرفين');
        return;
    }
    
    // Simulate search
    toastr.info('جاري البحث عن: ' + searchTerm);
    
    setTimeout(function() {
        toastr.success('تم العثور على ' + Math.floor(Math.random() * 10 + 1) + ' منتج');
    }, 1000);
}

// Newsletter subscription
function subscribeNewsletter() {
    var email = $('#newsletterEmail').val();
    
    if (!validateEmail(email)) {
        toastr.error('يرجى إدخال بريد إلكتروني صحيح');
        return;
    }
    
    toastr.success('تم الاشتراك في النشرة الإخبارية بنجاح!');
    $('#newsletterEmail').val('');
}

// Scroll to top function
function scrollToTop() {
    $('html, body').animate({scrollTop: 0}, 800);
}

// Add scroll to top button
$(window).scroll(function() {
    if ($(this).scrollTop() > 300) {
        if ($('#scrollToTop').length === 0) {
            $('body').append(`
                <button id="scrollToTop" class="btn btn-primary position-fixed" 
                        style="bottom: 20px; left: 20px; z-index: 1000; border-radius: 50%; width: 50px; height: 50px;"
                        onclick="scrollToTop()">
                    <i class="fas fa-arrow-up"></i>
                </button>
            `);
        }
        $('#scrollToTop').fadeIn();
    } else {
        $('#scrollToTop').fadeOut();
    }
});

// Initialize tooltips
$(function () {
    $('[data-bs-toggle="tooltip"]').tooltip();
});

// Initialize popovers
$(function () {
    $('[data-bs-toggle="popover"]').popover();
});


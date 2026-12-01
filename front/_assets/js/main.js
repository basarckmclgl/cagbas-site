$(document).ready(function () {
    $('#link-otomotiv').on('click', function () {
        if ($(this).parent().hasClass('open')) {
            return
        } else {
            $('#accordion-img').fadeOut(500, function () {
                $('#accordion-img').attr("src", "/_assets/images/car-image.png");
            })
            $('#accordion-img').fadeIn(500);
        }


    })
    $('#link-gida').on('click', function () {
        if ($(this).parent().hasClass('open')) {
            return
        } else {
            $('#accordion-img').fadeOut(500, function () {
                $('#accordion-img').attr("src", "/_assets/images/gida.png");
            })
            $('#accordion-img').fadeIn(500);
        }


    })
    $('#link-is-gelistirme').on('click', function () {
        if ($(this).parent().hasClass('open')) {
            return
        } else {
            $('#accordion-img').fadeOut(500, function () {
                $('#accordion-img').attr("src", "/_assets/images/is-gelistirme.png");
            })
            $('#accordion-img').fadeIn(500);
        }


    })
    $('#link-finansal').on('click', function () {
        if ($(this).parent().hasClass('open')) {
            return
        } else {
            $('#accordion-img').fadeOut(500, function () {
                $('#accordion-img').attr("src", "/_assets/images/genel-ticaret.png");
            })
            $('#accordion-img').fadeIn(500);
        }


    })



    $('.link').on('click', function () {
        if ($(this).parent().hasClass('open')) {
            return;
        } else {
            $('.accordion-content-area').slideUp();
            $('.accordion__list').removeClass('open');
        }

    })

    $(function () {
        var Accordion = function (el, multiple) {
            this.el = el || {};
            this.multiple = multiple || true;

            // Variables
            var link = this.el.find('.link');
            // Eventos
            link.on('click', { el: this.el, multiple: this.multiple }, this.dropdown)
        }

        Accordion.prototype.dropdown = function (e) {
            var $el = e.data.el;
            $this = $(this),
                $next = $this.next();

            // Desencadena evento de apertura en los elementos siguientes a la clase link = ul.submenu
            $next.slideToggle();
            // Agregar clase open a elemento padre del elemento con clase link = li
            $this.parent().toggleClass('open');

            //Parametro inicial que permite ver 1 solo submenu abierto 
            if (!e.data.multiple) {
                $el.find('.submenu').not($next).slideUp().parent().removeClass('open');
            }

        }
        // Elegir submenus multiples (true) submenus uno a la vez (false)
        var accordion = new Accordion($('#accordion'), false);
    });


    $(".modal .close, .modal .modal-close").click(function () { $(".modal").hide(); $(".modal iframe").attr("src", "about:blank"); })
    $(".modal").click(function (e) { if ($(e.target).hasClass("modal")) { $(".modal").hide(); $(".modal iframe").attr("src", "about:blank"); } });

});

function _error(message) {
    $(".modal").hide();
    $(".error-modal p").html(message);
    $(".error-modal").show();
}

function _success(message) {
    $(".modal").hide();
    $(".success-modal p").html(message);
    $(".success-modal").show();
}

function _openUrl(url) {
    $(".modal").hide();
    $(".video-modal iframe").attr("src", url);
    $(".video-modal").show();
}

/* ÇAĞBAŞ cookie consent: analytics stays denied unless the user explicitly opts in. */
document.addEventListener('DOMContentLoaded', function () {
    const CONSENT_KEY = 'cagbas_cookie_consent_v2';
    const LEGACY_KEY = 'cagbas_cookie_consent';
    const GA_ID = 'G-MMZZ63EZKJ';
    const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;
    const lang = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };

    window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });

    const copy = {
        tr: {
            title: 'Çerez tercihleri',
            intro: 'Zorunlu çerezler sitenin çalışması için gereklidir. Analitik çerezleri yalnızca izninizle kullanılır.',
            necessary: 'Zorunlu çerezler',
            necessaryDesc: 'Güvenlik ve temel site işlevleri için gereklidir; kapatılamaz.',
            analytics: 'Analitik çerezleri',
            analyticsDesc: 'Ziyaret ve kullanım istatistiklerini Google Analytics ile ölçmemizi sağlar.',
            accept: 'Tümünü kabul et',
            reject: 'Reddet',
            manage: 'Tercihleri yönet',
            save: 'Tercihlerimi kaydet',
            settings: 'Çerez ayarları',
            policy: 'Çerez Politikası',
            close: 'Kapat'
        },
        en: {
            title: 'Cookie preferences',
            intro: 'Essential cookies are required for the website to work. Analytics cookies are used only with your permission.',
            necessary: 'Essential cookies',
            necessaryDesc: 'Required for security and core website functions; they cannot be disabled.',
            analytics: 'Analytics cookies',
            analyticsDesc: 'Allow us to measure visits and usage statistics with Google Analytics.',
            accept: 'Accept all',
            reject: 'Reject',
            manage: 'Manage preferences',
            save: 'Save my preferences',
            settings: 'Cookie settings',
            policy: 'Cookie Policy',
            close: 'Close'
        },
        ar: {
            title: 'تفضيلات ملفات تعريف الارتباط',
            intro: 'ملفات تعريف الارتباط الضرورية مطلوبة لتشغيل الموقع. لا تُستخدم ملفات التحليل إلا بموافقتك.',
            necessary: 'ملفات تعريف الارتباط الضرورية',
            necessaryDesc: 'مطلوبة للأمان والوظائف الأساسية ولا يمكن تعطيلها.',
            analytics: 'ملفات تعريف الارتباط التحليلية',
            analyticsDesc: 'تتيح لنا قياس الزيارات وإحصاءات الاستخدام باستخدام Google Analytics.',
            accept: 'قبول الكل',
            reject: 'رفض',
            manage: 'إدارة التفضيلات',
            save: 'حفظ تفضيلاتي',
            settings: 'إعدادات ملفات تعريف الارتباط',
            policy: 'سياسة ملفات تعريف الارتباط',
            close: 'إغلاق'
        }
    }[lang] || {
        title: 'Cookie preferences',
        intro: 'Essential cookies are required. Analytics cookies are used only with your permission.',
        necessary: 'Essential cookies',
        necessaryDesc: 'Required for core website functions.',
        analytics: 'Analytics cookies',
        analyticsDesc: 'Measure visits and usage with Google Analytics.',
        accept: 'Accept all',
        reject: 'Reject',
        manage: 'Manage preferences',
        save: 'Save preferences',
        settings: 'Cookie settings',
        policy: 'Cookie Policy',
        close: 'Close'
    };

    function readCookie(name) {
        const prefix = encodeURIComponent(name) + '=';
        const item = document.cookie.split('; ').find(function (part) {
            return part.indexOf(prefix) === 0;
        });
        return item ? decodeURIComponent(item.slice(prefix.length)) : null;
    }

    function writeCookieConsent(value) {
        const secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = encodeURIComponent(CONSENT_KEY) + '=' + encodeURIComponent(value) +
            '; Max-Age=' + CONSENT_MAX_AGE + '; Path=/; SameSite=Lax' + secure;
    }

    function normalizeConsent(value) {
        if (!value || typeof value !== 'object') return null;
        return {
            necessary: true,
            analytics: value.analytics === true,
            updatedAt: value.updatedAt || null
        };
    }

    function readConsent() {
        const candidates = [];

        try {
            const saved = localStorage.getItem(CONSENT_KEY);
            if (saved) {
                const parsed = normalizeConsent(JSON.parse(saved));
                if (parsed) candidates.push(parsed);
            }
        } catch (error) {
            console.warn('Cookie consent could not be read from localStorage.', error);
        }

        try {
            const cookieValue = readCookie(CONSENT_KEY);
            if (cookieValue) {
                const parsed = normalizeConsent(JSON.parse(cookieValue));
                if (parsed) candidates.push(parsed);
            }
        } catch (error) {
            console.warn('Cookie consent fallback could not be read.', error);
        }

        if (candidates.length) {
            candidates.sort(function (a, b) {
                return Date.parse(b.updatedAt || 0) - Date.parse(a.updatedAt || 0);
            });
            return candidates[0];
        }

        try {
            const legacy = localStorage.getItem(LEGACY_KEY);
            if (legacy === 'accepted') return { necessary: true, analytics: true };
            if (legacy === 'rejected') return { necessary: true, analytics: false };
        } catch (error) {
            console.warn('Legacy cookie consent could not be read.', error);
        }

        return null;
    }

    function loadAnalytics() {
        window.gtag('consent', 'update', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });

        if (window.cagbasAnalyticsLoaded) return;

        window.cagbasAnalyticsLoaded = true;
        window.gtag('js', new Date());
        window.gtag('config', GA_ID, { anonymize_ip: true, cookie_expires: CONSENT_MAX_AGE });

        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        script.dataset.cagbasAnalytics = 'true';
        document.head.appendChild(script);
    }

    function disableAnalytics() {
        window.gtag('consent', 'update', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });

        const hostParts = location.hostname.split('.');
        const rootDomain = hostParts.length > 1
            ? hostParts.slice(-2).join('.')
            : location.hostname;

        document.cookie.split(';').forEach(function (part) {
            const name = part.split('=')[0].trim();

            if (/^(_ga|_gid|_gat)/.test(name)) {
                document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
                document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax';
                document.cookie = name + '=; Max-Age=0; path=/; domain=.' + location.hostname + '; SameSite=Lax';
                document.cookie = name + '=; Max-Age=0; path=/; domain=' + rootDomain + '; SameSite=Lax';
                document.cookie = name + '=; Max-Age=0; path=/; domain=.' + rootDomain + '; SameSite=Lax';
            }
        });
    }

    function saveConsent(analytics) {
        const choice = {
            necessary: true,
            analytics: analytics === true,
            updatedAt: new Date().toISOString()
        };

        const serialized = JSON.stringify(choice);
        let localStorageSaved = false;

        try {
            localStorage.setItem(CONSENT_KEY, serialized);
            localStorage.removeItem(LEGACY_KEY);
            localStorageSaved = true;
        } catch (error) {
            try {
                localStorage.removeItem(CONSENT_KEY);
            } catch (removeError) {}

            console.warn('Cookie consent saved using the cookie fallback.', error);
        }

        writeCookieConsent(serialized);

        if (choice.analytics) {
            loadAnalytics();
        } else {
            disableAnalytics();
        }

        banner.hidden = true;
        launcher.hidden = false;
        dialog.hidden = true;

        if (!localStorageSaved && !readCookie(CONSENT_KEY)) {
            console.error('The cookie preference could not be persisted in this browser.');
        }
    }

    // Preview'de banner gösterilmez; footer'daki Çerez Ayarları düğmesi tercih penceresini açar.
    const isPreviewDeployment = location.hostname.endsWith('.pages.dev');

    let banner = document.querySelector('.cookie-container');

    if (!banner) {
        banner = document.createElement('div');
        banner.className = 'cookie-container';
        banner.setAttribute('role', 'region');
        document.body.appendChild(banner);
    }

    banner.innerHTML = '<p>' + copy.intro + ' <a href="' +
        (lang === 'ar'
            ? '/ar/legal-information-ar.html#cookies'
            : lang === 'en'
                ? '/en/legal-information-en.html#cookies'
                : '/yasal-bilgilendirme.html#cerezler') +
        '">' + copy.policy + '</a></p><div class="cookie-actions"><button type="button" class="cookie-reject">' +
        copy.reject + '</button><button type="button" class="cookie-preferences">' + copy.manage +
        '</button><button type="button" class="cookie-accept">' + copy.accept + '</button></div>';

    const dialog = document.createElement('section');
    dialog.className = 'cagbas-cookie-dialog';
    dialog.hidden = true;
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'cagbas-cookie-title');

    dialog.innerHTML = '<div class="cagbas-cookie-dialog__panel" role="document"><button type="button" class="cagbas-cookie-dialog__close" aria-label="' +
        copy.close + '">×</button><h2 id="cagbas-cookie-title">' + copy.title + '</h2><p>' + copy.intro +
        '</p><div class="cagbas-cookie-option"><div><strong>' + copy.necessary + '</strong><p>' + copy.necessaryDesc +
        '</p></div><input type="checkbox" checked disabled aria-label="' + copy.necessary +
        '"></div><label class="cagbas-cookie-option"><span><strong>' + copy.analytics + '</strong><small>' +
        copy.analyticsDesc + '</small></span><input type="checkbox" class="cagbas-cookie-analytics"></label>' +
        '<div class="cagbas-cookie-dialog__actions"><button type="button" class="cagbas-cookie-reject">' +
        copy.reject + '</button><button type="button" class="cagbas-cookie-save">' + copy.save +
        '</button><button type="button" class="cagbas-cookie-accept">' + copy.accept + '</button></div></div>';

    document.body.appendChild(dialog);

    const launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.className = 'cagbas-cookie-launcher';
    launcher.textContent = copy.settings;
    launcher.hidden = true;
    document.body.appendChild(launcher);

    const analyticsToggle = dialog.querySelector('.cagbas-cookie-analytics');
    const existing = readConsent();

    if (existing) {
        banner.hidden = true;
        launcher.hidden = false;
        analyticsToggle.checked = existing.analytics === true;

        if (existing.analytics === true) {
            loadAnalytics();
        } else {
            disableAnalytics();
        }
    } else {
        banner.hidden = isPreviewDeployment;
        launcher.hidden = true;
        disableAnalytics();
    }

    function openPreferences() {
        const current = readConsent();
        analyticsToggle.checked = current ? current.analytics === true : false;
        dialog.hidden = false;
        analyticsToggle.focus();
    }

    // Cookie settings controls must open the preference dialog, never navigate to the policy page.
    document.addEventListener('click', function (event) {
        const control = event.target.closest('.cagbas-cookie-launcher, .footer-cookie-settings, [data-cookie-settings]');
        if (!control) return;
        event.preventDefault();
        event.stopPropagation();
        if (/\/bize-ulasin\.html$/.test(window.location.pathname)) {
            // İletişim sayfasında diğer sayfalardaki mevcut üç kategorili paneli doğrudan aç.
            const sharedPanel = document.getElementById('cagbas-cookie-consent');
            if (sharedPanel) {
                const currentPreferences = window.CAGBASCookieConsent &&
                    typeof window.CAGBASCookieConsent.read === 'function'
                    ? window.CAGBASCookieConsent.read() : null;
                const analytics = sharedPanel.querySelector('#cc-analytics');
                const marketing = sharedPanel.querySelector('#cc-marketing');
                if (analytics) analytics.checked = !!(currentPreferences && currentPreferences.analytics);
                if (marketing) marketing.checked = !!(currentPreferences && currentPreferences.marketing);
                sharedPanel.hidden = false;
                sharedPanel.style.display = 'block';
                if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
                return;
            }
            if (window.CAGBASCookieConsent && typeof window.CAGBASCookieConsent.open === 'function') {
                window.CAGBASCookieConsent.open();
                if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
                return;
            }
        }
        if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
        openPreferences();
    }, true);

    launcher.addEventListener('click', function (event) {
        event.preventDefault();
        openPreferences();
    });

    banner.querySelector('.cookie-accept').addEventListener('click', function () {
        saveConsent(true);
    });

    banner.querySelector('.cookie-reject').addEventListener('click', function () {
        saveConsent(false);
    });

    banner.querySelector('.cookie-preferences').addEventListener('click', openPreferences);

    dialog.querySelector('.cagbas-cookie-dialog__close').addEventListener('click', function () {
        dialog.hidden = true;
    });

    dialog.querySelector('.cagbas-cookie-reject').addEventListener('click', function () {
        saveConsent(false);
    });

    dialog.querySelector('.cagbas-cookie-accept').addEventListener('click', function () {
        saveConsent(true);
    });

    dialog.querySelector('.cagbas-cookie-save').addEventListener('click', function () {
        saveConsent(analyticsToggle.checked === true);
    });

    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.hidden = true;
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !dialog.hidden) dialog.hidden = true;
    });
});
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('#newsletterAction').forEach(function (select) {
        const form = select.closest('form');
        if (!form) return;
        const checkboxes = Array.from(form.querySelectorAll('.checkbox-wrapper input[type="checkbox"]'));
        const button = form.querySelector('button[type="submit"], input[type="submit"]');
        function updateMode() {
            const subscribing = select.value !== 'unsubscribe';
            checkboxes.forEach(function (checkbox) {
                const wrapper = checkbox.closest('.checkbox-wrapper');
                if (wrapper) { wrapper.hidden = !subscribing; wrapper.style.display = subscribing ? '' : 'none'; }
                checkbox.required = subscribing;
                if (!subscribing) checkbox.checked = false;
            });
            if (button) { const label = select.options[select.selectedIndex].text; if (button.tagName === 'INPUT') button.value = label; else button.textContent = label; }
        }
        select.addEventListener('change', updateMode);
        updateMode();
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        const emailInput = newsletterForm.querySelector('#newsletterEmail, input[type="email"]');
        const consentInput = newsletterForm.querySelector('#newsletterConsent, input[name="marketingConsent"], input[id^="a_c4ce"]');
        const requiredCheckboxes = Array.from(newsletterForm.querySelectorAll('.checkbox-wrapper input[type="checkbox"]'));
        const actionInput = newsletterForm.querySelector('#newsletterAction');
        const action = actionInput ? actionInput.value : 'subscribe';
        let feedback = newsletterForm.querySelector('#newsletterFeedback, .newsletter-feedback');
        if (!feedback) {
            feedback = document.createElement('p');
            feedback.className = 'newsletter-feedback';
            feedback.setAttribute('role', 'status');
            feedback.setAttribute('aria-live', 'polite');
            newsletterForm.appendChild(feedback);
        }
        const submitButton = newsletterForm.querySelector('button[type="submit"], input[type="submit"]');
        const email = emailInput ? emailInput.value.trim() : '';

        if (!emailInput || !emailInput.checkValidity()) {
            if (emailInput) emailInput.reportValidity();
            return;
        }
        if (action === 'subscribe' && requiredCheckboxes.some(function (checkbox) { return !checkbox.checked; })) {
            if (feedback) feedback.textContent = 'Lütfen KVKK bilgilendirmesini ve e-bülten gönderim onayını işaretleyin.';
            const firstUnchecked = requiredCheckboxes.find(function (checkbox) { return !checkbox.checked; });
            if (firstUnchecked) firstUnchecked.focus();
            return;
        }

        const originalText = submitButton ? (submitButton.tagName === 'INPUT' ? submitButton.value : submitButton.textContent) : '';
        if (submitButton) {
            submitButton.disabled = true;
            if (submitButton.tagName === 'INPUT') submitButton.value = '...';
            else submitButton.textContent = '...';
        }
        if (feedback) feedback.textContent = '';

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, action, marketingConsent: action === 'subscribe' && !!(consentInput && consentInput.checked) })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'Abonelik kaydedilemedi.');
            newsletterForm.reset();
            const resetAction = newsletterForm.querySelector('#newsletterAction');
            if (resetAction) resetAction.dispatchEvent(new Event('change', { bubbles: true }));
            if (feedback) feedback.textContent = result.message || 'Abonelik talebiniz alındı.';
            else if (typeof _success === 'function') _success(result.message || 'Abonelik talebiniz alındı.');
        } catch (error) {
            if (feedback) feedback.textContent = error.message || 'Bir hata oluştu. Lütfen tekrar deneyin.';
            else if (typeof _error === 'function') _error(error.message || 'Bir hata oluştu.');
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                if (submitButton.tagName === 'INPUT') submitButton.value = originalText;
                else submitButton.textContent = originalText;
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        if (window.jQuery && window.jQuery(contactForm).parsley && !window.jQuery(contactForm).parsley().isValid()) return;

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton ? submitButton.textContent : '';
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Gönderiliyor...';
        }

        const payload = {
            fullName: document.getElementById('FullName').value.trim(),
            email: document.getElementById('Email').value.trim(),
            phone: document.getElementById('Phone').value.trim(),
            subject: document.getElementById('Subject').value.trim(),
            message: document.getElementById('Message').value.trim()
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'Mesajınız gönderilemedi.');

            if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { method: 'contact_form' });
            contactForm.reset();
            const successMessage = result.emailNotification === 'sent'
                ? (result.message || 'Mesajınız başarıyla gönderildi.')
                : (result.error || 'Mesajınız alındı ancak e-posta bildirimi gönderilemedi.');
            if (typeof _success === 'function') _success(successMessage);
            else alert(successMessage);
        } catch (error) {
            if (typeof _error === 'function') _error(error.message || 'Bir hata oluştu.');
            else alert(error.message || 'Bir hata oluştu.');
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
    });
});

// document.addEventListener('DOMContentLoaded', function () {
//     const langSelectorLinks = document.querySelectorAll('.langSelectorListItem a');

//     langSelectorLinks.forEach(link => {
//         link.addEventListener('click', function (event) {
//             event.preventDefault();
//             const selectedLang = this.querySelector('.langSelectorListNameLabel').title;
//             translateContentById('ana-sayfa', selectedLang);
//             translateContentById('hakkimizda', selectedLang);
//             translateContentById('hizmetlerimiz', selectedLang);
//             translateContentById('bize-ulasin', selectedLang);

//             translateContentById('ana-sayfa-mobile', selectedLang);
//             translateContentById('hakkimizda-mobile', selectedLang);
//             translateContentById('hizmetlerimiz-mobile', selectedLang);
//             translateContentById('bize-ulasin-mobile', selectedLang);

//             translateContentById('slider-content-wrapper-1', selectedLang);
//             translateContentById('slider-content-wrapper-2', selectedLang);
//             translateContentById('slider-content-wrapper-3', selectedLang);

//             translateContentById('middle-image-text-area-wrapper-title-1', selectedLang);
//             translateContentById('middle-image-text-area-wrapper-content-1', selectedLang);
//             translateContentById('middle-image-text-area-wrapper-title-2', selectedLang);
//             translateContentById('middle-image-text-area-wrapper-content-2', selectedLang);
//             translateContentById('middle-image-text-area-wrapper-title-3', selectedLang);
//             translateContentById('middle-image-text-area-wrapper-content-3', selectedLang);

//             translateContentById('footer-banner-text-wrapper-title', selectedLang);
//             translateContentById('footer-banner-text-wrapper-content', selectedLang);

//             translateContentById('footer-contact-area-item-e-bulten-title-1', selectedLang);
//             translateContentById('footer-contact-area-item-e-bulten-title-2', selectedLang);
//             translateContentById('footer-contact-area-item-e-bulten-content', selectedLang);
//             translateContentById('bize-ulasin-header-area-title', selectedLang);
            
//             translateContentById('contact-form-link', selectedLang);
//             translateContentById('kvkk', selectedLang);
//             translateContentById('onay', selectedLang);
//         });
//     });

//     async function translateContentById(elementId, targetLang) {
//         const element = document.getElementById(elementId);
//         const content = element.innerText;
    
//         if (targetLang === 'tr') {
//             // Refresh the page if targetLang is 'tr'
//             window.location.reload();
//             return; // Exit the function to avoid further execution
//         }
    
//         try {
//             const response = await fetch('http://localhost:3000/translate', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify({
//                     msg: content,
//                     to: targetLang
//                 })
//             });
    
//             const data = await response.json();
//             if (response.ok) {
//                 element.innerText = data.translation;
//             } else {
//                 console.error('Translation error:', data);
//             }
//         } catch (error) {
//             console.error('Fetch error:', error);
//         }
//     }
// });

// document.addEventListener('DOMContentLoaded', () => {
//     const langItems = document.querySelectorAll('.langSelectorListItem');
//     const currentLang = document.getElementById('currentLang');

//     langItems.forEach(item => {
//         item.addEventListener('click', (event) => {
//             event.preventDefault();
            
//             // Remove the currently selected item from the body
//             const currentItem = document.querySelector('.langSelectorListItem.selected');
//             if (currentItem) {
//                 currentItem.classList.remove('selected');
//                 // Re-add it to the body if needed
//                 document.querySelector('.langSelectorList').appendChild(currentItem);
//             }
            
//             // Mark the new selected item
//             item.classList.add('selected');

//             const langCode = item.getAttribute('data-lang');
//             const langLabel = item.querySelector('.langSelectorListNameLabel').innerText;
//             const langFlagSrc = item.querySelector('img').src;

//             // Update the current language display
//             currentLang.querySelector('.langSelectorListNameFlag img').src = langFlagSrc;
//             currentLang.querySelector('.langSelectorListNameLabel').innerText = langLabel;

//             // Move the selected item to the top of the body list
//             item.parentElement.prepend(item);
//         });
//     });
// });

/* Native mobile navigation fallback: works even if the legacy jQuery bundle fails. */
(function () {
  function bindMobileNavigation() {
    var trigger = document.querySelector('.mobile-menu-icon-wrapper');
    var panel = document.querySelector('.mobile-menu-links-wrapper');
    if (!trigger || !panel || trigger.dataset.mobileNavBound === '1') return;
    trigger.dataset.mobileNavBound = '1';
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('aria-label', 'Menüyü aç veya kapat');
    trigger.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
    function toggle() {
      var open = !panel.classList.contains('open');
      panel.classList.toggle('open', open);
      panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('mobile-nav-open', open);
    }
    trigger.addEventListener('click', function (event) { event.preventDefault(); toggle(); });
    trigger.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
    });
    panel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden', 'true');
        trigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('mobile-nav-open');
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden', 'true');
        trigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('mobile-nav-open');
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindMobileNavigation);
  else bindMobileNavigation();
})();


/* ÇAĞBAŞ GA4 conversion: WhatsApp lead intent; fires only after analytics consent. */
document.addEventListener('click', function (event) {
    const whatsappLink = event.target.closest && event.target.closest('a#cagbas-whatsapp-float');
    if (!whatsappLink) return;
    if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', { link_url: whatsappLink.href, link_text: 'WhatsApp' });
    }
});

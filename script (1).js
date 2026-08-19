/* ===== GLOBAL FUNCTIONS (for HTML onclick) ===== */
function changePage(pageId) {
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.sidebar a, .bottom-nav a');

    pages.forEach(page => page.classList.remove('active'));

    const activePage = document.getElementById(pageId);
    if (activePage) activePage.classList.add('active');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPage = link.getAttribute('data-page') || link.getAttribute('href')?.substring(1);
        if (linkPage === pageId) {
            link.classList.add('active');
        }
    });

    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (sidebar && overlay) {
        if (window.innerWidth < 992) {
            sidebar.classList.remove('open');
            overlay.classList.remove('visible');
        }
    }
}

function copyLink() {
    const linkBox = document.getElementById('refLink');
    if (linkBox) {
        navigator.clipboard.writeText(linkBox.textContent).then(() => {
            alert('Referral link copied!');
        }).catch(() => {
            const range = document.createRange();
            range.selectNode(linkBox);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            document.execCommand('copy');
            alert('Referral link copied!');
        });
    }
}

function openWallet(type) {
    const walletPage = document.getElementById('walletPage');
    const actionSection = document.getElementById('actionSection');
    const balanceSection = document.getElementById('balanceSection');
    
    if (walletPage) walletPage.style.display = 'block';
    if (actionSection && balanceSection) {
        if (type === 'actions') {
            actionSection.style.display = 'block';
            balanceSection.style.display = 'none';
        } else {
            actionSection.style.display = 'none';
            balanceSection.style.display = 'block';
        }
    }
}

function closeWallet() {
    const walletPage = document.getElementById('walletPage');
    if (walletPage) walletPage.style.display = 'none';
}

function openWithdraw() {
    const modal = document.getElementById('withdrawModal');
    if (modal) modal.style.display = 'block';
}

function closeWithdraw() {
    const modal = document.getElementById('withdrawModal');
    if (modal) modal.style.display = 'none';
}

function selectMethod(el, name) {
    document.querySelectorAll('#withdrawModal .method-card').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
}

function switchJobTab(element, contentId) {
    document.querySelectorAll('.horizontal-job-tabs .job-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.job-tab-content').forEach(content => content.classList.remove('active'));
    
    if(element) element.classList.add('active');
    const targetContent = document.getElementById(contentId);
    if(targetContent) targetContent.classList.add('active');
}

/* ===== VERIFICATION SYSTEM MODAL FUNCTIONS ===== */
function openVerifyModal() {
    const modal = document.getElementById('verifyModal');
    if (modal) modal.style.display = 'block';
}

function closeVerifyModal() {
    const modal = document.getElementById('verifyModal');
    if (modal) modal.style.display = 'none';
}

function selectVerifyMethod(el, name) {
    document.querySelectorAll('#verifyModal .method-card').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
}

function submitVerifyRequest() {
    alert('আপনার অ্যাকাউন্ট সফলভাবে ভেরিফাইড হয়েছে!');
    closeVerifyModal();
    
    const badge = document.getElementById('header-verify-btn');
    if(badge) {
        badge.className = "verify-badge verified";
        badge.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#22c55e"/>
                <path d="M10 12L11.5 13.5L15.5 9.5" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Verified`;
    }
}

function updateCat(btn, cat) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    currentCategory = cat;
    updateView();
}

function updateTime(btn, time) {
    document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    currentTimeFrame = time;
    updateView();
}

/* ===== NEW FUNCTIONS FOR CREATE JOB POST (Refund Policy) ===== */
function toggleHistory(show) {
    const overlay = document.querySelector('#refund-policy .history-overlay');
    if (overlay) overlay.style.display = show ? 'flex' : 'none';
}

function selectPayment(element, radioId) {
    document.querySelectorAll('#refund-policy .payment-method').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');
    document.getElementById(radioId).checked = true;
}

function formatDoc(command, element) {
    document.execCommand(command, false, null);
    element.classList.toggle('active');
    document.getElementById('editorInput').focus();
}

function submitJobPost() {
    alert('Job submitted successfully!');
}

// ================================================================
// ===== NEW: SOCIAL MEDIA SERVICE DATA & FUNCTIONS =====
// ================================================================
const topupDatabase = {
    // --- Game Service Data ---
    "id code topup": {
        sub: "Game / Top up",
        label: "এখানে আপনার গেমের আইডি কোড লিখুন",
        isGame: true,
        packages: [
            { name: "25 Diamond TopUp", price: 20 },
            { name: "50 Diamond TopUp", price: 35 },
            { name: "100 Diamond TopUp", price: 70 },
            { name: "115 Diamond TopUp", price: 79 },
            { name: "240 Diamond TopUp", price: 158 },
            { name: "355 Diamond TopUp", price: 237 },
            { name: "505 Diamond TopUp", price: 336 },
            { name: "610 Diamond TopUp", price: 400 },
            { name: "850 Diamond TopUp", price: 558 },
            { name: "1090 Diamond TopUp", price: 716 }
        ]
    },
    "weekly/monthly": {
        sub: "Game / Top up",
        label: "এখানে আপনার গেমের আইডি কোড লিখুন",
        isGame: true,
        packages: [
            { name: "Weekly Membership", price: 158 },
            { name: "Monthly Membership", price: 790 },
            { name: "2X Weekly Package", price: 316 },
            { name: "2X Monthly Package", price: 1580 },
            { name: "5X Weekly Package", price: 790 },
            { name: "10X Weekly Package", price: 1580 },
            { name: "1X Weekly + 1X Monthly", price: 948 }
        ]
    },
    "weekly lite": {
        sub: "Game / Top up",
        label: "এখানে আপনার গেমের আইডি কোড লিখুন",
        isGame: true,
        packages: [
            { name: "1X Weekly lite", price: 41 },
            { name: "2X Weekly lite", price: 82 },
            { name: "3X Weekly Lite", price: 122 },
            { name: "5X Weekly Lite", price: 203 }
        ]
    },
    "free fire like": {
        sub: "Game / Top up",
        label: "এখানে প্লেয়ার আইডি কোড দিন",
        isGame: true,
        packages: [
            { name: "200 Likes ⇨ Instant", price: 30 },
            { name: "500 Likes ⇨ Instant", price: 70 },
            { name: "1000 Likes ⇨ Instant", price: 130 }
        ]
    },
    "lavel up pass bd": {
        sub: "Game / Top up",
        label: "এখানে আপনার গেমের আইডি কোড লিখুন",
        isGame: true,
        packages: [
            { name: "Level Up Pass", price: 190 }
        ]
    },

    // --- Facebook Services ---
    "facebook page like/followers": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার ফেসবুক পেজ লিংক (Link) দিন",
        isGame: false,
        packages: [
            { name: "100 Page Like/Follow", price: 40 },
            { name: "300 Page Like/Follow", price: 120 },
            { name: "500 Page Like/Follow", price: 200 },
            { name: "1000 Page Like/Follow", price: 400 },
            { name: "2000 Page Like/Follow", price: 750 },
            { name: "5000 Page Like/Follow", price: 1870 },
            { name: "10,000 Page Like/Follow", price: 3700 },
            { name: "20,000 Page Like/Follow", price: 7400 }
        ]
    },
    "facebook react post/photos": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার ফেসবুক পোস্ট বা ফটো লিংক (Link) দিন",
        isGame: false,
        packages: [
            { name: "100 Mixed React", price: 15 },
            { name: "200 Mixed React", price: 30 },
            { name: "500 Mixed React", price: 75 },
            { name: "1000 Mixed React", price: 140 },
            { name: "500 Love React", price: 80 },
            { name: "1000 Love React", price: 150 },
            { name: "500 Haha React", price: 75 },
            { name: "1000 Haha React", price: 140 },
            { name: "500 Wow React", price: 75 },
            { name: "1000 Wow React", price: 140 }
        ]
    },
    "facebook id followers": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার ফেসবুক প্রোফাইল বা আইডি লিংক (Link) দিন",
        isGame: false,
        packages: [
            { name: "100 FB Profile Follow", price: 30 },
            { name: "300 FB Profile Follow", price: 90 },
            { name: "500 FB Profile Follow", price: 140 },
            { name: "1000 FB Profile Follow", price: 280 },
            { name: "2000 FB Profile Follow", price: 550 },
            { name: "5000 FB Profile Follow", price: 1000 },
            { name: "10,000 FB Profile Follow", price: 1600 },
            { name: "20,000 FB Profile Follow", price: 2800 }
        ]
    },

    // --- YouTube Services ---
    "youtube subscribe": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার ইউটিউব চ্যানেল লিংক (Channel Link) দিন",
        isGame: false,
        packages: [
            { name: "100 YouTube Subscribers", price: 75 },
            { name: "300 YouTube Subscribers", price: 220 },
            { name: "500 YouTube Subscribers", price: 360 },
            { name: "1000 YouTube Subscribers", price: 700 },
            { name: "2000 YouTube Subscribers", price: 1380 },
            { name: "5000 YouTube Subscribers", price: 3400 }
        ]
    },
    "youtube video views": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার ইউটিউব ভিডিও লিংক (Video Link) দিন",
        isGame: false,
        packages: [
            { name: "1000 YouTube Video Views", price: 90 },
            { name: "2000 YouTube Video Views", price: 175 },
            { name: "5000 YouTube Video Views", price: 430 },
            { name: "10,000 YouTube Video Views", price: 850 },
            { name: "20,000 YouTube Video Views", price: 1680 },
            { name: "50,000 YouTube Video Views", price: 4100 }
        ]
    },
    "youtube video likes": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার ইউটিউব ভিডিও লিংক (Video Link) দিন",
        isGame: false,
        packages: [
            { name: "100 YouTube Video Likes", price: 25 },
            { name: "300 YouTube Video Likes", price: 70 },
            { name: "500 YouTube Video Likes", price: 115 },
            { name: "1000 YouTube Video Likes", price: 220 },
            { name: "2000 YouTube Video Likes", price: 430 },
            { name: "5000 YouTube Video Likes", price: 1050 }
        ]
    },

    // --- TikTok Services ---
    "tiktok account followers": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার টিকটক প্রোফাইল লিংক বা ইউজারনেম দিন",
        isGame: false,
        packages: [
            { name: "100 TikTok Followers", price: 35 },
            { name: "300 TikTok Followers", price: 100 },
            { name: "500 TikTok Followers", price: 160 },
            { name: "1000 TikTok Followers", price: 310 },
            { name: "2000 TikTok Followers", price: 600 },
            { name: "5000 TikTok Followers", price: 1450 },
            { name: "10,000 TikTok Followers", price: 2850 }
        ]
    },
    "tiktok video views": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার টিকটক ভিডিও লিংক (Video Link) দিন",
        isGame: false,
        packages: [
            { name: "1000 TikTok Video Views", price: 15 },
            { name: "5000 TikTok Video Views", price: 65 },
            { name: "10,000 TikTok Video Views", price: 120 },
            { name: "25,000 TikTok Video Views", price: 280 },
            { name: "50,000 TikTok Video Views", price: 540 },
            { name: "100,000 TikTok Video Views", price: 1000 }
        ]
    },
    "tiktok video likes": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার টিকটক ভিডিও লিংক (Video Link) দিন",
        isGame: false,
        packages: [
            { name: "100 TikTok Video Likes", price: 20 },
            { name: "300 TikTok Video Likes", price: 55 },
            { name: "500 TikTok Video Likes", price: 90 },
            { name: "1000 TikTok Video Likes", price: 175 },
            { name: "2000 TikTok Video Likes", price: 340 },
            { name: "5000 TikTok Video Likes", price: 820 }
        ]
    },

    // --- Telegram Services ---
    "telegram subscribe": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার টেলিগ্রাম চ্যানেল বা গ্রুপ লিংক দিন",
        isGame: false,
        packages: [
            { name: "100 Telegram Channel Members", price: 40 },
            { name: "300 Telegram Channel Members", price: 115 },
            { name: "500 Telegram Channel Members", price: 180 },
            { name: "1000 Telegram Channel Members", price: 350 },
            { name: "2000 Telegram Channel Members", price: 680 },
            { name: "5000 Telegram Channel Members", price: 1650 },
            { name: "10,000 Telegram Channel Members", price: 3200 }
        ]
    },
    "telegram post views": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার টেলিগ্রাম পোস্ট লিংক (Post Link) দিন",
        isGame: false,
        packages: [
            { name: "500 Telegram Post Views", price: 20 },
            { name: "1000 Telegram Post Views", price: 35 },
            { name: "2000 Telegram Post Views", price: 65 },
            { name: "5000 Telegram Post Views", price: 150 },
            { name: "10,000 Telegram Post Views", price: 280 },
            { name: "20,000 Telegram Post Views", price: 520 }
        ]
    },
    "telegram post likes": {
        sub: "Social Media / Promotion",
        label: "এখানে আপনার টেলিগ্রাম পোস্ট লিংক (Post Link) দিন",
        isGame: false,
        packages: [
            { name: "100 Post Reactions/Likes", price: 25 },
            { name: "300 Post Reactions/Likes", price: 70 },
            { name: "500 Post Reactions/Likes", price: 110 },
            { name: "1000 Post Reactions/Likes", price: 210 },
            { name: "2000 Post Reactions/Likes", price: 400 },
            { name: "5000 Post Reactions/Likes", price: 950 }
        ]
    }
};

// ================================================================
// ===== DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', () => {
    // ===== Existing Sidebar & Toggles =====
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    if (menuToggle && sidebar && overlay) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('visible');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('visible');
        });
    }

    const settingsToggle = document.getElementById("settings-toggle");
    const settingsDropdown = document.getElementById("settings-dropdown");

    if (settingsToggle && settingsDropdown) {
        settingsToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            settingsDropdown.classList.toggle("show");
        });

        document.addEventListener("click", (e) => {
            if (!settingsDropdown.contains(e.target) && !settingsToggle.contains(e.target)) {
                settingsDropdown.classList.remove("show");
            }
        });
    }

    document.querySelectorAll('.sidebar a, .bottom-nav a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page') || link.getAttribute('href')?.substring(1);
            if (pageId) changePage(pageId);
        });
    });

    function setupVerification(buttonId, codeGroupId, numberId) {
        const button = document.getElementById(buttonId);
        const codeGroup = document.getElementById(codeGroupId);

        if (button && codeGroup) {
            button.addEventListener('click', () => {
                button.disabled = true;
                button.textContent = 'Please Wait... (5s)';
                
                if (button._timeout) clearTimeout(button._timeout);
                
                button._timeout = setTimeout(() => {
                    codeGroup.style.display = 'block';
                    button.textContent = 'Verify Code';
                    button.disabled = false;
                }, 5000);
            });
        }
    }

    setupVerification('whatsapp-verify-btn', 'whatsapp-code-group', 'whatsapp-number');
    setupVerification('telegram-verify-btn', 'telegram-code-group', 'telegram-number');

    function setupAutoSlider(sliderId, dotContainerId) {
        const slider = document.getElementById(sliderId);
        const dotBox = document.getElementById(dotContainerId);
        if (!slider || !dotBox) return;

        const slides = slider.querySelectorAll('.slide');
        dotBox.innerHTML = ''; 
        
        slides.forEach((_, i) => {
            const d = document.createElement('div');
            d.className = 'dot' + (i === 0 ? ' active' : '');
            dotBox.appendChild(d);
        });

        const dots = dotBox.querySelectorAll('.dot');
        slider.addEventListener('scroll', () => {
            const index = Math.round(slider.scrollLeft / slider.offsetWidth);
            dots.forEach(d => d.classList.remove('active'));
            if (dots[index]) dots[index].classList.add('active');
        });

        let currentSlideIndex = 0;
        setInterval(() => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            slider.scrollTo({
                left: slider.offsetWidth * currentSlideIndex,
                behavior: 'smooth'
            });
        }, 3000);
    }

    setupAutoSlider('slider', 'dotContainer');
    setupAutoSlider('learnEarnSlider', 'learnEarnDotContainer');

    window.currentCategory = 'Logins';
    window.currentTimeFrame = 'Day';

    const dateRangeData = {
        Day: "2026-02-18 - 2026-02-18",
        Week: "2026-02-12 - 2026-02-18",
        Month: "2026-01-18 - 2026-02-18"
    };

    const dataValues = {
        Logins: { Day: "1", Week: "10", Month: "45", label: "Logins:" },
        Jobs: { Day: "3", Week: "21", Month: "85", label: "Jobs:" },
        Income: { Day: "20", Week: "140", Month: "600", label: "Income:" },
        Balance: { Day: "450", Week: "450", Month: "500", label: "Balance:" },
        Withdrawal: { Day: "0", Week: "200", Month: "1500", label: "Withdrawal:" },
        "Add Money": { Day: "100", Week: "500", Month: "2000", label: "Money:" },
        Referrers: { Day: "0", Week: "2", Month: "8", label: "Referrers:" }
    };

    window.updateView = function() {
        const titleEl = document.getElementById('mainTitle');
        const dateEl = document.getElementById('mainDate');
        const valDisplay = document.getElementById('valDisplay');

        if (titleEl) titleEl.textContent = currentCategory;
        if (dateEl) dateEl.textContent = dateRangeData[currentTimeFrame];

        const data = dataValues[currentCategory];
        if (data && valDisplay) {
            const val = data[currentTimeFrame];
            const label = data.label;
            valDisplay.innerHTML = `
                <div class="split-box">
                    <div class="box-left">${label}</div>
                    <div class="box-right">${val}</div>
                </div>
            `;
        }
    };

    if (typeof updateView === 'function') updateView();

    // ===== Microjob Tabs Functionality (existing) =====
    const microContainer = document.querySelector('.microjob-tabs-container');
    if (microContainer) {
        const microTabs = microContainer.querySelectorAll(".tab-btn");
        const microTabContents = microContainer.querySelectorAll(".tab-content");
        const microSubmissionView = microContainer.querySelector("#micro-submission-view");
        const microSubTaskTitle = microContainer.querySelector("#micro-sub-task-title");
        const microSubTaskPrice = microContainer.querySelector("#micro-sub-task-price");
        const microMainView = microContainer.querySelector(".content-wrapper");

        microTabs.forEach(tab => {
            tab.addEventListener("click", function() {
                microTabs.forEach(btn => {
                    btn.classList.remove("active");
                    btn.classList.add("inactive");
                    const label = btn.querySelector(".tab-label");
                    if (label) label.classList.remove("font-bold");
                });

                this.classList.remove("inactive");
                this.classList.add("active");
                const activeLabel = this.querySelector(".tab-label");
                if (activeLabel) activeLabel.classList.add("font-bold");

                microTabContents.forEach(content => content.classList.remove("active-content"));
                const targetId = this.getAttribute("data-target");
                const targetContent = microContainer.querySelector("#" + targetId);
                if (targetContent) targetContent.classList.add("active-content");
            });
        });

        window.microOpenSubmission = function(taskName, taskPrice) {
            microSubTaskTitle.innerText = taskName;
            microSubTaskPrice.innerText = taskPrice;
            microMainView.style.display = "none";
            microSubmissionView.style.display = "flex";
            document.body.style.overflow = "hidden";
        };

        window.microCloseSubmission = function() {
            microSubmissionView.style.display = "none";
            microMainView.style.display = "flex";
            document.body.style.overflow = "auto";
        };

        const microUploadTrigger = microContainer.querySelector("#micro-upload-trigger");
        const microFileInput = microContainer.querySelector("#micro-screenshot-upload");
        const microFileNameDisplay = microContainer.querySelector("#micro-file-name-display");

        if (microUploadTrigger && microFileInput && microFileNameDisplay) {
            microUploadTrigger.addEventListener("click", function() {
                microFileInput.click();
            });

            microFileInput.addEventListener("change", function() {
                if (this.files && this.files.length > 0) {
                    microFileNameDisplay.innerText = "Selected: " + this.files[0].name;
                    microFileNameDisplay.style.color = "#16a34a";
                    microFileNameDisplay.style.fontWeight = "600";
                } else {
                    microFileNameDisplay.innerText = "Click here to upload your screenshot";
                    microFileNameDisplay.style.color = "#6b7280";
                    microFileNameDisplay.style.fontWeight = "500";
                }
            });
        }
    }

    // ===== Create Job Post (Refund Policy) Script =====
    const jobContainer = document.querySelector('#refund-policy.create-job-wrapper');
    if (jobContainer) {
        const limitInput = jobContainer.querySelector('#workLimit');
        const costInput = jobContainer.querySelector('#workCost');
        const totalChargeEl = jobContainer.querySelector('#totalCharge');

        function calculateTotal() {
            const limit = parseFloat(limitInput.value) || 0;
            const cost = parseFloat(costInput.value) || 0;
            
            if(limit > 0 && cost > 0) {
                const subTotal = limit * cost;
                const totalWithFee = subTotal + (subTotal * 0.10);
                totalChargeEl.innerText = totalWithFee.toFixed(2) + ' ৳';
            } else {
                totalChargeEl.innerText = '00.00 ৳';
            }
        }

        limitInput.addEventListener('input', calculateTotal);
        costInput.addEventListener('input', calculateTotal);

        const mainFileInput = jobContainer.querySelector('#mainFileInput');
        const mainImagePreview = jobContainer.querySelector('#mainImagePreview');
        const mainUploadPlaceholder = jobContainer.querySelector('#mainUploadPlaceholder');

        mainFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    mainImagePreview.src = event.target.result;
                    mainImagePreview.style.display = 'block';
                    mainUploadPlaceholder.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });

        const editorFileInput = jobContainer.querySelector('#editorFileInput');
        const editorInput = jobContainer.querySelector('#editorInput');

        editorFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const imgHtml = `<img src="${event.target.result}" style="max-width:100%; border-radius:8px; margin-top:5px;" /><br>`;
                    editorInput.focus();
                    document.execCommand('insertHTML', false, imgHtml);
                };
                reader.readAsDataURL(file);
            }
        });

        const historyBtn = jobContainer.querySelector('#historyBtn');
        if (historyBtn) {
            historyBtn.addEventListener('click', function() {
                toggleHistory(true);
            });
        }
    }

    // ================================================================
    // ===== NEW: SOCIAL MEDIA SERVICE SLIDER & MODAL =====
    // ================================================================

    const serviceSliderContainer = document.getElementById('service-slider-container');
    if (serviceSliderContainer) {
        // Service Slider Logic
        const wrapper = serviceSliderContainer.querySelector('.slider-wrapper');
        const dots = serviceSliderContainer.querySelectorAll('.slider-dots span');
        let currentIndex = 0;
        const totalSlides = dots.length;
        let autoSlideInterval;

        function updateSlider() {
            const slideWidth = wrapper.clientWidth;
            wrapper.scrollTo({
                left: slideWidth * currentIndex,
                behavior: 'smooth'
            });
            updateDots();
        }

        function updateDots() {
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % totalSlides;
                updateSlider();
            }, 3000);
        }

        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }

        wrapper.addEventListener('scroll', () => {
            const slideWidth = wrapper.clientWidth;
            if (slideWidth > 0) {
                const newIndex = Math.round(wrapper.scrollLeft / slideWidth);
                if (newIndex !== currentIndex && newIndex < totalSlides) {
                    currentIndex = newIndex;
                    updateDots();
                }
            }
        });

        wrapper.addEventListener('touchstart', stopAutoSlide);
        wrapper.addEventListener('touchend', () => {
            stopAutoSlide();
            startAutoSlide();
        });

        startAutoSlide();
        window.addEventListener('resize', updateSlider);

        // ----- Modal Logic for Service Cards -----
        const modalEl = document.getElementById('topupModal');
        const closeBtnEl = modalEl ? modalEl.querySelector('.close-modal-btn') : null;
        const allServiceCards = document.querySelectorAll('#social-media .card');

        const headerImgEl = document.getElementById('modalHeaderImg');
        const headerTitleEl = document.getElementById('modalHeaderTitle');
        const headerSubEl = document.getElementById('modalHeaderSub');
        const packageGridEl = document.getElementById('packageGridArea');
        const inputLabelEl = document.getElementById('inputFieldLabel');
        const gameIdInputEl = document.getElementById('gameIdInput');
        const checkIdBtnEl = document.getElementById('checkIdBtn');
        const requiredPriceEl = document.getElementById('lblRequiredPrice');

        if (modalEl && allServiceCards.length > 0) {
            allServiceCards.forEach(card => {
                card.addEventListener('click', () => {
                    const titleText = card.querySelector('.card-title').innerText.replace(/\n/g, ' ').trim();
                    const key = titleText.toLowerCase();
                    const currentImgSrc = card.querySelector('.card-img-wrapper img').src;
                    
                    headerImgEl.src = currentImgSrc;
                    headerTitleEl.innerText = titleText;
                    
                    const targetData = topupDatabase[key] || {
                        sub: "Social Media / Service",
                        label: "এখানে আপনার লিংক বা আইডি দিন",
                        isGame: false,
                        packages: [
                            { name: "100 Premium Package", price: 50 },
                            { name: "500 Premium Package", price: 220 }
                        ]
                    };

                    headerSubEl.innerText = targetData.sub;
                    inputLabelEl.innerText = targetData.label;
                    gameIdInputEl.placeholder = targetData.label;
                    gameIdInputEl.value = ""; 

                    if(targetData.isGame) {
                        checkIdBtnEl.style.display = "block";
                        checkIdBtnEl.innerText = "আপনার গেম আইডির নাম চেক করুন";
                    } else {
                        checkIdBtnEl.style.display = "block";
                        checkIdBtnEl.innerText = "লিংক সঠিক আছে কিনা যাচাই করুন";
                    }

                    packageGridEl.innerHTML = "";
                    targetData.packages.forEach((pkg, index) => {
                        const pkgCard = document.createElement('div');
                        pkgCard.className = `pkg-item-card ${index === 0 ? 'selected-pkg' : ''}`;
                        pkgCard.innerHTML = `
                            <div class="pkg-item-title">${pkg.name}</div>
                            <div class="pkg-item-price">BDT ${pkg.price}</div>
                        `;
                        
                        if(index === 0) {
                            requiredPriceEl.innerText = pkg.price;
                        }

                        pkgCard.addEventListener('click', () => {
                            document.querySelectorAll('.pkg-item-card').forEach(p => p.classList.remove('selected-pkg'));
                            pkgCard.classList.add('selected-pkg');
                            requiredPriceEl.innerText = pkg.price;
                        });

                        packageGridEl.appendChild(pkgCard);
                    });

                    modalEl.style.display = 'block';
                });
            });

            // Close modal
            if (closeBtnEl) {
                closeBtnEl.addEventListener('click', () => { modalEl.style.display = 'none'; });
            }
            window.addEventListener('click', (e) => {
                if (e.target === modalEl) modalEl.style.display = 'none';
            });

            // Payment method switch
            const walletMethod = document.getElementById('methodWallet');
            const instantMethod = document.getElementById('methodInstant');

            if (walletMethod && instantMethod) {
                function selectMethod(activeNode, inactiveNode) {
                    inactiveNode.classList.remove('active-method');
                    const oldRibbon = inactiveNode.querySelector('.method-ribbon');
                    if(oldRibbon) oldRibbon.remove();

                    activeNode.classList.add('active-method');
                    if(!activeNode.querySelector('.method-ribbon')) {
                        const ribbon = document.createElement('div');
                        ribbon.className = 'method-ribbon';
                        ribbon.innerText = '✓';
                        activeNode.appendChild(ribbon);
                    }
                }

                walletMethod.addEventListener('click', () => selectMethod(walletMethod, instantMethod));
                instantMethod.addEventListener('click', () => selectMethod(instantMethod, walletMethod));
            }
        }
    }
});

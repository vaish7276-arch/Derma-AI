const questions = [
    {
        id: 'skin-type',
        question: "Describe your skin's midday texture.",
        options: [
            { label: "Oily or Greasy overall", value: "oily" },
            { label: "Dry with visible flaking", value: "dry" },
            { label: "Combination: Oily T-zone, Dry cheeks", value: "combination" },
            { label: "Sensitive & Redness-prone", value: "sensitive" },
            { label: "Balanced and Healthy", value: "normal" }
        ]
    },
    {
        id: 'concern',
        question: "What is your primary clinical concern?",
        options: [
            { label: "Acne Control and Blemishes", value: "acne" },
            { label: "Anti-Aging/Fine Lines", value: "aging" },
            { label: "Hyperpigmentation/Spots", value: "pigmentation" },
            { label: "Dullness & Lack of Glow", value: "dullness" },
            { label: "Intensive Barrier Hydration", value: "hydration" }
        ]
    },
    {
        id: 'sun',
        question: "How long are you exposed to UV daily?",
        options: [
            { label: "Minimal (Indoors/Office)", value: "low" },
            { label: "Moderate (Outdoor Commuter)", value: "med" },
            { label: "High (Outdoor Exposure)", value: "high" }
        ]
    },
    {
        id: 'budget',
        question: "Choose your preferred product category.",
        options: [
            { label: "Accessible Market Favorites ($)", value: "budget" },
            { label: "Clinical/Luxury Brands ($$$)", value: "luxury" }
        ]
    }
];

const productDatabase = {
    oily: {
         budget: {
            cleanser: { brand: "CeraVe", name: "Foaming Facial Cleanser", image: "cleanser.png", info: "A gentle foam that removes oil without disrupting the barrier." },
            treatment: { brand: "The Ordinary", name: "Niacinamide 10% + Zinc 1%", image: "serum.png", info: "High-strength vitamin and mineral blemish formula." },
            moisturizer: { brand: "Neutrogena", name: "Hydro Boost Water Gel", image: "moisturizer.png", info: "Oil-free gel that quenches dry skin and keeps it looking smooth." },
            spf: { brand: "La Roche-Posay", name: "Anthelios Clear Skin", image: "spf.png", info: "Dry touch sunscreen with SPF 60 that doesn't cause breakouts." }
        },
        luxury: {
            cleanser: { brand: "Tatcha", name: "The Rice Wash", image: "cleanser.png", info: "A pH-neutral daily cream cleanser that gently washes away impurities." },
            treatment: { brand: "SkinCeuticals", name: "Phyto Corrective Gel", image: "serum.png", info: "A cooling, hydrating gel with botanical ingredients to calm skin." },
            moisturizer: { brand: "Youth To The People", name: "Superfood Air-Whip Cream", image: "moisturizer.png", info: "Lightweight cream formulated with antioxidant-rich superfoods." },
            spf: { brand: "Paula's Choice", name: "Resist Super-Light Wrinkle Defense SPF 30", image: "spf.png", info: "Sheer, matte-finish mineral sunscreen that prevents signs of aging." }
        }
    },
    dry: {
        budget: {
            cleanser: { brand: "Cetaphil", name: "Gentle Skin Cleanser", image: "cleanser.png", info: "Creamy, non-foaming formula that cleanses while hydrating." },
            treatment: { brand: "The Ordinary", name: "Hyaluronic Acid 2% + B5", image: "serum.png", info: "A hydration support formula with ultra-pure, vegan hyaluronic acid." },
            moisturizer: { brand: "CeraVe", name: "Skin Renewing Night Cream", image: "moisturizer.png", info: "Designed to help restore the protective skin barrier overnight." },
            spf: { brand: "EltaMD", name: "UV Daily SPF 40", image: "spf.png", info: "Broad-spectrum sunscreen for dry and post-procedure skin." }
        },
        luxury: {
            cleanser: { brand: "La Mer", name: "The Cleansing Foam", image: "cleanser.png", info: "Delicate foam that draws out impurities for a bright, fresh look." },
            treatment: { brand: "Drunk Elephant", name: "B-Hydra Intensive Hydration Serum", image: "serum.png", info: "A cool glass of water for your thirsty skin, improving texture and tone." },
            moisturizer: { brand: "Augustinus Bader", name: "The Rich Cream", image: "moisturizer.png", info: "Award-winning daily moisturizer that intensely hydrates and renews." },
            spf: { brand: "Sisley-Paris", name: "Super Soin Solaire SPF 50+", image: "spf.png", info: "High-performance sun protection with youth-protecting actions." }
        }
    },
    combination: {
        budget: {
            cleanser: { brand: "Garnier", name: "SkinActive Micellar Jelly Cleanser", image: "cleanser.png", info: "All-in-one cleanser that is surprisingly powerful yet gentle to skin." },
            treatment: { brand: "The Inkey List", name: "Salicylic Acid Cleanser", image: "serum.png", info: "Non-drying, exfoliating cleanser that removes makeup and dirt." },
            moisturizer: { brand: "Kiehl's", name: "Ultra Facial Cream", image: "moisturizer.png", info: "Uniquely lightweight texture and 24-hour lasting hydration." },
            spf: { brand: "Aveeno", name: "Protect + Hydrate SPF 60", image: "spf.png", info: "Hydrating sunscreen that's as good for your skin as it is for the planet." }
        },
        luxury: {
            cleanser: { brand: "Dior", name: "La Mousse OFF/ON", image: "cleanser.png", info: "Foaming cleanser that combines effectiveness with a soothing action." },
            treatment: { brand: "Sisley-Paris", name: "Ecological Compound", image: "serum.png", info: "Balances and revitalizes the skin while protecting it from external stress." },
            moisturizer: { brand: "Tatcha", name: "The Water Cream", image: "moisturizer.png", info: "Oil-free anti-aging moisturizer that releases a burst of skin-improving nutrients." },
            spf: { brand: "Chanel", name: "UV Essentiel SPF 50", image: "spf.png", info: "Comprehensive high-protection sun care that shields against pollution." }
        }
    },
    sensitive: {
         budget: {
            cleanser: { brand: "La Roche-Posay", name: "Toleriane Hydrating Gentle Cleanser", image: "cleanser.png", info: "Gently cleanses while helping restore skin comfort and moisture." },
            treatment: { brand: "First Aid Beauty", name: "Ultra Repair Serum", image: "serum.png", info: "Lightweight gel serum that provides daily hydration for sensitive skins." },
            moisturizer: { brand: "Aveeno", name: "Calm + Restore Oat Gel", image: "moisturizer.png", info: "Instantly soothes sensitive skin and fortifies its moisture barrier." },
            spf: { brand: "Blue Lizard", name: "Sensitive Mineral Sunscreen", image: "spf.png", info: "Paraben-free and fragrance-free mineral sunscreen for ultimate protection." }
        },
        luxury: {
            cleanser: { brand: "Aesop", name: "Parsley Seed Facial Cleanser", image: "cleanser.png", info: "A clarifying gel cleanser that provides gentle yet thorough cleansing." },
            treatment: { brand: "SkinCeuticals", name: "Redness Neutralizer", image: "serum.png", info: "Combats environmental triggers to alleviate skin blotchiness and discomfort." },
            moisturizer: { brand: "Dr. Barbara Sturm", name: "Calming Serum", image: "moisturizer.png", info: "Rebalances stressed skin and reduces redness and irritation." },
            spf: { brand: "Drunk Elephant", name: "Umbra Tinte Physical Daily Defense SPF 30", image: "spf.png", info: "A tinted physical sunscreen that delivers powerful UV protection." }
        }
    },
    normal: {
        budget: {
            cleanser: { brand: "Glossier", name: "Milky Jelly Cleanser", image: "cleanser.png", info: "The ultimate daily face wash: bouncy, conditioning, and effective." },
            treatment: { brand: "COSRX", name: "Advanced Snail 96 Mucin", image: "serum.png", info: "Lightweight essence which absorbs into the skin fast for a natural glow." },
            moisturizer: { brand: "The Ordinary", name: "Natural Moisturizing Factors + HA", image: "moisturizer.png", info: "Non-greasy hydration that keeps the outer layer of the skin protected." },
            spf: { brand: "Neutrogena", name: "Invisible Daily Defense", image: "spf.png", info: "Antioxidant-rich sunscreen that protects against UV and pollution." }
        },
        luxury: {
            cleanser: { brand: "Sunday Riley", name: "Ceramic Slip Cleanser", image: "cleanser.png", info: "Plant-based cleansers to pull out impurities while pulling in hydration." },
            treatment: { brand: "SK-II", name: "Facial Treatment Essence", image: "serum.png", info: "Miracle water that significantly improves skin's texture and radiance." },
            moisturizer: { brand: "La Prairie", name: "Skin Caviar Luxe Cream", image: "moisturizer.png", info: "Indulgent lifting and firming cream that defies expectations." },
            spf: { brand: "Clé de Peau", name: "Protective Fortifying Emulsion", image: "spf.png", info: "A morning moisturizer that protects skin from environmental stressors." }
        }
    }
};

let currentPath = 0;
let userProfile = JSON.parse(localStorage.getItem('userProfile')) || {};

function renderStep() {
    const q = questions[currentPath];
    const container = document.getElementById('question-container');
    const indicator = document.getElementById('step-indicator');
    
    if (!container) return; // Exit if not on quiz page

    // Manage step dots
    indicator.innerHTML = questions.map((_, i) => `<div class="step-dot ${i === currentPath ? 'active' : ''}"></div>`).join('');
    
    container.innerHTML = `
        <h3 class="fadeIn">${q.question}</h3>
        <div class="options-grid">
            ${q.options.map((opt) => `
                <div class="option-box ${userProfile[q.id] === opt.value ? 'active' : ''}" onclick="selectOption('${q.id}', '${opt.value}', this)">
                    ${opt.label}
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('prev-btn').disabled = currentPath === 0;
    document.getElementById('next-btn').innerText = currentPath === questions.length - 1 ? "Curate Routine" : "Next Step";
}

function selectOption(key, value, element) {
    userProfile[key] = value;
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    const options = document.querySelectorAll('.option-box');
    options.forEach(o => o.classList.remove('active'));
    element.classList.add('active');
}

function nextQuestion() {
    if (!userProfile[questions[currentPath].id]) {
        alert("Clinical diagnosis requires all parameters. Please select an option.");
        return;
    }

    if (currentPath < questions.length - 1) {
        currentPath++;
        renderStep();
    } else {
        window.location.href = 'results.html';
    }
}

function prevQuestion() {
    if (currentPath > 0) {
        currentPath--;
        renderStep();
    }
}

function showResults() {
    const skinType = userProfile['skin-type'] || 'normal';
    const budgetCategory = userProfile['budget'] || 'budget';
    const concern = userProfile['concern'];
    const exposure = userProfile['sun'];
    
    const data = productDatabase[skinType][budgetCategory];
    const summary = document.getElementById('user-profile-summary');
    if (summary) summary.innerText = `Profile: ${skinType.toUpperCase()} | Tier: ${budgetCategory.toUpperCase()} | Focus: ${concern.toUpperCase()}`;

    const routineGrid = document.getElementById('routine-grid');
    if (!routineGrid) return; // Exit if not on results page

    routineGrid.innerHTML = `
        <div class="routine-step">
            <div class="step-meta">
                <h4>01 / Purify</h4>
                <p>The Baseline</p>
                <div class="product-image-container">
                    <img src="${data.cleanser.image}" alt="${data.cleanser.name}" class="product-img">
                </div>
            </div>
            <div class="step-desc">
                <p>Clear environmental pollutants and excess sebum without disrupting your natural pH balance.</p>
                <div class="product-info-card">
                    <span class="brand-tag">${data.cleanser.brand}</span>
                    <h5 class="product-name">${data.cleanser.name}</h5>
                    <p class="product-detail">${data.cleanser.info}</p>
                </div>
            </div>
        </div>

        <div class="routine-step">
            <div class="step-meta">
                <h4>02 / Correct</h4>
                <p>Molecular Focus</p>
                <div class="product-image-container">
                    <img src="${data.treatment.image}" alt="${data.treatment.name}" class="product-img">
                </div>
            </div>
            <div class="step-desc">
                <p>Targeting ${concern.toUpperCase()} with medical-grade actives designed for your skin physiology.</p>
                <div class="product-info-card">
                    <span class="brand-tag">${data.treatment.brand}</span>
                    <h5 class="product-name">${data.treatment.name}</h5>
                    <p class="product-detail">${data.treatment.info}</p>
                </div>
            </div>
        </div>

        <div class="routine-step">
            <div class="step-meta">
                <h4>03 / Seal</h4>
                <p>Barrier Health</p>
                <div class="product-image-container">
                    <img src="${data.moisturizer.image}" alt="${data.moisturizer.name}" class="product-img">
                </div>
            </div>
            <div class="step-desc">
                <p>Locks in active ingredients and provides cellular-level repair through the night and day.</p>
                <div class="product-info-card">
                    <span class="brand-tag">${data.moisturizer.brand}</span>
                    <h5 class="product-name">${data.moisturizer.name}</h5>
                    <p class="product-detail">${data.moisturizer.info}</p>
                </div>
            </div>
        </div>

        <div class="routine-step">
            <div class="step-meta">
                <h4>04 / Shield</h4>
                <p>UV Resilience</p>
                <div class="product-image-container">
                    <img src="${data.spf.image}" alt="${data.spf.name}" class="product-img">
                </div>
            </div>
            <div class="step-desc">
                <p>Essential for your ${exposure} sun exposure profile. Prevents UV-induced melanogenesis.</p>
                <div class="product-info-card">
                    <span class="brand-tag">${data.spf.brand}</span>
                    <h5 class="product-name">${data.spf.name}</h5>
                    <p class="product-detail">${data.spf.info}</p>
                </div>
            </div>
        </div>
    `;
}

function resetQuiz() {
    localStorage.clear();
    window.location.href = 'index.html';
}

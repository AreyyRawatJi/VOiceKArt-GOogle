/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- GROCERY CATALOG ---
const GROCERY_CATALOG = [
    // Grains & Flour
    { id: "atta_1", name: "Aashirvaad Shudh Chakki Atta", aliases: ["atta", "flour", "gehun", "kanika", "wheat"], unit: "kg", price: 320 },
    { id: "atta_2", name: "Fortune Chakki Fresh Atta", aliases: ["atta", "flour", "gehun", "kanika"], unit: "kg", price: 310 },
    { id: "rice_1", name: "Daawat Rozana Basmati Rice", aliases: ["rice", "chawal", "arisi", "tandul"], unit: "kg", price: 150 },
    { id: "rice_2", name: "India Gate Basmati Rice", aliases: ["rice", "chawal", "basmati"], unit: "kg", price: 210 },
    { id: "dal_1", name: "Tata Sampann Toor Dal", aliases: ["dal", "tuvar", "pappu", "paruppu"], unit: "kg", price: 180 },
    { id: "dal_2", name: "Moong Dal", aliases: ["moong dal", "pesara pappu", "moong"], unit: "kg", price: 140 },
    { id: "sugar_1", name: "Madhur Sugar", aliases: ["sugar", "chini", "sakhar"], unit: "kg", price: 50 },

    // Dairy & Eggs
    { id: "milk_1", name: "Amul Gold Milk (Full Cream)", aliases: ["milk", "doodh", "paal", "palu", "dudh"], unit: "litre", price: 66 },
    { id: "milk_2", name: "Mother Dairy Full Cream Milk", aliases: ["milk", "doodh", "dudh"], unit: "litre", price: 64 },
    { id: "paneer_1", name: "Amul Fresh Paneer", aliases: ["paneer", "cottage cheese"], unit: "gm", price: 90 },
    { id: "curd_1", name: "Amul Masti Curd", aliases: ["curd", "dahi", "thayir", "perugu"], unit: "gm", price: 35 },
    { id: "butter_1", name: "Amul Butter", aliases: ["butter", "makkhan", "vennai"], unit: "gm", price: 56 },
    { id: "eggs_1", name: "Farm Fresh Eggs", aliases: ["eggs", "anda", "muttai", "guddu"], unit: "pc", price: 6 },

    // Vegetables
    { id: "potato_1", name: "Potato (Aloo)", aliases: ["potato", "aloo", "batata", "urulaikizhangu"], unit: "kg", price: 40 },
    { id: "onion_1", name: "Onion", aliases: ["onion", "pyaaz", "vengayam", "ullipayalu"], unit: "kg", price: 50 },
    { id: "tomato_1", name: "Tomato", aliases: ["tomato", "tamatar", "thakkali"], unit: "kg", price: 30 },
    { id: "ginger_1", name: "Ginger", aliases: ["ginger", "adrak", "inchi"], unit: "gm", price: 20 },
    { id: "garlic_1", name: "Garlic", aliases: ["garlic", "lehsun", "poondu"], unit: "gm", price: 25 },
    { id: "chilli_1", name: "Green Chilli", aliases: ["chilli", "mirch", "mirchi", "milagai"], unit: "gm", price: 15 },
    { id: "lemon_1", name: "Lemon", aliases: ["lemon", "nimbu", "ezhumichai"], unit: "pc", price: 5 },

    // Fruits
    { id: "banana_1", name: "Banana (Robust)", aliases: ["banana", "kela", "vazhaipazham"], unit: "dozen", price: 60 },
    { id: "apple_1", name: "Washington Apple", aliases: ["apple", "seb"], unit: "kg", price: 280 },
    { id: "orange_1", name: "Nagpur Orange", aliases: ["orange", "santara"], unit: "kg", price: 120 },
    { id: "mango_1", name: "Alphonso Mango", aliases: ["mango", "aam", "maampazham"], unit: "kg", price: 500 },

    // Snacks & Beverages
    { id: "maggi_1", name: "Maggi 2-Minute Noodles", aliases: ["maggi", "noodles"], unit: "pc", price: 14 },
    { id: "chips_1", name: "Lay's Classic Salted", aliases: ["chips", "lays", "wafer"], unit: "pc", price: 20 },
    { id: "tea_1", name: "Taj Mahal Tea", aliases: ["tea", "chai", "chaay"], unit: "gm", price: 200 },
    { id: "coffee_1", name: "Nescafe Classic", aliases: ["coffee", "kaapi"], unit: "gm", price: 160 },
    { id: "coke_1", name: "Coca-Cola (750ml)", aliases: ["coke", "coca cola", "cold drink", "soft drink"], unit: "pc", price: 45 },

    // Household
    { id: "soap_1", name: "Vim Bar", aliases: ["soap", "sabun", "bartan sabun"], unit: "pc", price: 20 },
    { id: "detergent_1", name: "Surf Excel Matic", aliases: ["detergent", "surf", "washing powder"], unit: "kg", price: 180 },
    { id: "shampoo_1", name: "Dove intense Repair", aliases: ["shampoo", "dove"], unit: "pc", price: 350 },

    // Medicines
    { id: "med_1", name: "Dolo 650", aliases: ["dolo", "paracetamol", "fever", "bukhar"], unit: "strip", price: 30 },
    { id: "med_2", name: "Vicks Vaporub", aliases: ["vicks", "cold", "sardi"], unit: "pc", price: 55 },
    { id: "med_3", name: "Digene Tablet", aliases: ["digene", "acidity", "gas"], unit: "strip", price: 25 }
];

const UNITS = ["kg", "gram", "gm", "litre", "liter", "ml", "packet", "pc", "dozen", "strip"];

// --- STATE ---
let cart = [];
let customerProfile = JSON.parse(localStorage.getItem('vk_profile')) || null;
const db = (typeof firebase !== 'undefined') ? firebase.database() : null;

// --- UTILS ---
function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
}

// --- PROFILE LOGIC ---
const profileDrawer = document.getElementById('profileDrawer');
const profileToggle = document.getElementById('profileToggle');
const closeProfile = document.getElementById('closeProfile');
const saveProfileBtn = document.getElementById('saveProfileBtn');

if (profileToggle) {
    profileToggle.addEventListener('click', () => {
        if (customerProfile) {
            document.getElementById('custName').value = customerProfile.name;
            document.getElementById('custPhone').value = customerProfile.phone;
            document.getElementById('custAddress').value = customerProfile.address;
        }
        profileDrawer.classList.add('open');
        overlay.classList.add('show');
    });

    closeProfile.addEventListener('click', () => {
        profileDrawer.classList.remove('open');
        overlay.classList.remove('show');
    });

    saveProfileBtn.addEventListener('click', () => {
        const profile = {
            name: document.getElementById('custName').value,
            phone: document.getElementById('custPhone').value,
            address: document.getElementById('custAddress').value
        };

        if (!profile.name || !profile.phone || !profile.address) {
            alert("Please fill all details");
            return;
        }

        localStorage.setItem('vk_profile', JSON.stringify(profile));
        customerProfile = profile;
        profileDrawer.classList.remove('open');
        overlay.classList.remove('show');
        showToast("Profile Saved!");
    });
}

// --- VOICE RECOGNITION ---
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-IN';
}

function parseVoice(text) {
    const lowercase = text.toLowerCase();
    const words = lowercase.split(' ');
    let quantity = 1;
    let unit = "pc";
    let itemQuery = "";

    const firstWordNum = parseInt(words[0]);
    if (!isNaN(firstWordNum)) {
        quantity = firstWordNum;
        words.shift();
    }

    if (words.length > 0) {
        const potentialUnit = words[0];
        if (UNITS.includes(potentialUnit) || potentialUnit === "kilo") {
            unit = potentialUnit === "kilo" ? "kg" : potentialUnit;
            words.shift();
        }
    }

    itemQuery = words.join(' ').trim();
    if (!itemQuery) return null;

    const found = GROCERY_CATALOG.find(p => 
        p.name.toLowerCase().includes(itemQuery) || 
        p.aliases.some(a => itemQuery.includes(a.toLowerCase()))
    );

    // Format the name exactly as the user said it (Capitalized)
    const formattedName = itemQuery.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    return {
        id: Math.random().toString(36).substr(2, 9),
        item: formattedName, // Use user's exact phrase instead of catalog full name
        quantity,
        unit: (found && unit === "pc") ? found.unit : unit,
        price: found ? found.price : null,
        catalogId: found ? found.id : null
    };
}

// --- CUSTOMER LOGIC ---
const micBtn = document.getElementById('micBtn');
const statusText = document.getElementById('statusText');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsContainer = document.getElementById('cartItems');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');

if (micBtn) {
    micBtn.addEventListener('click', () => {
        if (!recognition) return alert("Speech recognition not supported");
        
        recognition.start();
        micBtn.classList.add('listening');
        statusText.innerText = "Listening...";
        
        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            statusText.innerText = `"${text}"`;
            micBtn.classList.remove('listening');
            
            const parsed = parseVoice(text);
            if (parsed) {
                cart.push(parsed);
                updateCartUI();
                showToast(`${parsed.quantity} ${parsed.unit} ${parsed.item} added`);
                speak(`${parsed.quantity} ${parsed.unit} ${parsed.item} added`);
            }
        };

        recognition.onerror = () => {
            micBtn.classList.remove('listening');
            statusText.innerText = "Error occurred. Try again.";
        };
    });
}

function updateCartUI() {
    if (!cartItemsContainer) return;
    cartCount.innerText = cart.length;
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#555; padding:40px;">Cart is empty</p>';
        document.getElementById('cartFooter').style.display = 'none';
    } else {
        document.getElementById('cartFooter').style.display = 'block';
        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="item-info">
                    <p>${item.item}</p>
                    <p>${item.quantity} ${item.unit}</p>
                </div>
                <button class="remove-btn" onclick="removeItem('${item.id}')">
                    <i data-lucide="trash-2"></i>
                </button>
            `;
            cartItemsContainer.appendChild(div);
        });
        lucide.createIcons();
    }
}

window.removeItem = (id) => {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
};

function showToast(msg) {
    toast.innerText = msg;
    toast.style.display = 'block';
    setTimeout(() => toast.style.display = 'none', 3000);
}

// Drawer Toggle
if (document.getElementById('cartToggle')) {
    document.getElementById('cartToggle').addEventListener('click', () => {
        cartDrawer.classList.add('open');
        overlay.classList.add('show');
    });
    document.getElementById('closeCart').addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('show');
    });
    overlay.addEventListener('click', () => {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('show');
    });
}

// Upload Logic
if (document.getElementById('uploadBtn')) {
    document.getElementById('uploadBtn').addEventListener('click', () => {
        if (cart.length === 0) return;
        
        if (!customerProfile) {
            alert("Please complete your profile first.");
            profileToggle.click();
            return;
        }

        const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
        const orderData = {
            id: orderId,
            items: cart,
            customer: customerProfile,
            status: "preparing",
            timestamp: Date.now()
        };

        if (db) {
            db.ref('orders/' + orderId).set(orderData)
                .then(() => {
                    cart = [];
                    updateCartUI();
                    cartDrawer.classList.remove('open');
                    overlay.classList.remove('show');
                    speak("Order uploaded successfully");
                    alert("Order Placed Successfully! ID: " + orderId);
                })
                .catch(err => alert("Sync Error: Check Firebase Config"));
        } else {
            alert("Firebase not initialized. Check firebase-config.js");
        }
    });
}

// --- SHOPKEEPER LOGIC ---
function initShopkeeper() {
    if (!db) return;
    const orderGrid = document.getElementById('orderGrid');
    const orderCount = document.getElementById('orderCount');

    db.ref('orders').on('value', (snapshot) => {
        const orders = snapshot.val();
        orderGrid.innerHTML = '';
        if (!orders) {
            orderGrid.innerHTML = '<p style="color:#555; text-align:center; padding:40px;">No orders yet.</p>';
            orderCount.innerText = '0 orders pending';
            return;
        }

        const orderList = Object.values(orders).sort((a, b) => b.timestamp - a.timestamp);
        orderCount.innerText = `${orderList.length} orders pending`;

        orderList.forEach(order => {
            const card = document.createElement('div');
            card.className = 'order-card';
            card.innerHTML = `
                <div class="order-header">
                    <div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <p style="font-weight:bold; font-size:18px;">${order.customer.name}</p>
                            <button onclick="deleteOrder('${order.id}')" style="background:none; border:none; color:#e11d48; cursor:pointer; opacity:0.5; hover:opacity:1;">
                                <i data-lucide="trash-2" size="16"></i>
                            </button>
                        </div>
                        <p style="font-size:12px; color:#666;">${order.id} • ${order.customer.phone}</p>
                        <p style="font-size:10px; color:#444; margin-top:4px;">${order.customer.address}</p>
                    </div>
                    <span class="status-badge ${order.status}">${order.status}</span>
                </div>
                <div class="item-list">
                    ${order.items.map(i => `
                        <div class="item-row">
                            <span>${i.item}</span>
                            <span>${i.quantity} ${i.unit}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="action-row">
                    <button class="status-btn prep ${order.status === 'preparing' ? 'active prep' : ''}" onclick="updateOrderStatus('${order.id}', 'preparing')">PREP</button>
                    <button class="status-btn ready ${order.status === 'ready' ? 'active ready' : ''}" onclick="updateOrderStatus('${order.id}', 'ready')">READY</button>
                    <button class="status-btn del ${order.status === 'delivered' ? 'active del' : ''}" onclick="updateOrderStatus('${order.id}', 'delivered')">DONE</button>
                </div>
            `;
            orderGrid.appendChild(card);
        });
        lucide.createIcons();
    });
}

window.deleteOrder = (id) => {
    if (confirm("Delete this order?")) {
        db.ref('orders/' + id).remove();
    }
};

window.updateOrderStatus = (id, status) => {
    if (db) {
        db.ref('orders/' + id).update({ status });
    }
};

// Initial Clear
if (document.getElementById('clearBtn')) {
    document.getElementById('clearBtn').addEventListener('click', () => {
        cart = [];
        updateCartUI();
    });
}

// Data Promo
        const promoData = [
            {
                id: 1,
                title: "Flash Sale 50%",
                description: "Diskon 50% untuk semua menu Mie!",
                code: "FLASH50",
                discount: 50,
                validUntil: "31 Desember 2025",
                minOrder: 25000,
                type: "percentage"
            },
            {
                id: 2,
                title: "Free Delivery",
                description: "Gratis ongkir untuk pembelian min 50rb",
                code: "FREEDEL",
                discount: 15000,
                validUntil: "30 Desember 2025", 
                minOrder: 50000,
                type: "delivery"
            },
            {
                id: 3,
                title: "Cashback 20%",
                description: "Cashback 20% max 25rb untuk member Gold",
                code: "GOLD20",
                discount: 20,
                validUntil: "25 Desember 2025",
                minOrder: 75000,
                type: "cashback"
            }
        ];

        // Level sistem loyalty
        const loyaltyLevels = {
            Bronze: { min: 0, max: 99, cashback: 2, benefits: ["💰 Cashback 2%", "🎁 Bonus poin di ulang tahun"] },
            Silver: { min: 100, max: 499, cashback: 5, benefits: ["💰 Cashback 5%", "🎁 Bonus poin double", "🚚 Gratis ongkir 1x/bulan"] },
            Gold: { min: 500, max: 999, cashback: 8, benefits: ["💰 Cashback 8%", "🎁 Bonus poin triple", "🚚 Gratis ongkir unlimited", "⭐ Akses menu eksklusif"] },
            Diamond: { min: 1000, max: 9999, cashback: 12, benefits: ["💰 Cashback 12%", "🎁 Bonus poin 5x", "🚚 Gratis ongkir + prioritas", "⭐ Menu eksklusif", "👑 VIP customer service"] }
        };

// Data Menu
        const menuItems = [
            { id: 1, name: "Mie Suit", price: 10000, category: "noodle", image: "images/mie-suit.jpg", popular: false },
            { id: 2, name: "Mie Hompimpa Lvl 1", price: 10000, category: "noodle", image: "images/mie-hompimpa.jpg", popular: true },
            { id: 3, name: "Mie Hompimpa Lvl 2", price: 10000, category: "noodle", image: "images/mie-hompimpa.jpg", popular: true },
            { id: 4, name: "Mie Hompimpa Lvl 3", price: 10000, category: "noodle", image: "images/mie-hompimpa.jpg", popular: true },
            { id: 5, name: "Mie Hompimpa Lvl 4", price: 10000, category: "noodle", image: "images/mie-hompimpa.jpg", popular: false },
            { id: 6, name: "Mie Hompimpa Lvl 6", price: 10900, category: "noodle", image: "images/mie-hompimpa.jpg", popular: false },
            { id: 7, name: "Mie Hompimpa Lvl 7", price: 10900, category: "noodle", image: "images/mie-hompimpa.jpg", popular: false },
            { id: 8, name: "Mie Hompimpa Lvl 8", price: 10900, category: "noodle", image: "images/mie-hompimpa.jpg", popular: false },
            { id: 9, name: "Siomay", price: 9100, category: "dimsum", image: "images/siomay.jpg", popular: true },
            { id: 10, name: "Udang Rambutan", price: 9100, category: "dimsum", image: "images/udang-rambutan.jpg", popular: true },
            { id: 11, name: "Udang Keju", price: 9100, category: "dimsum", image: "images/udang-keju.jpg", popular: true },
            { id: 12, name: "Lumpia Udang", price: 9100, category: "dimsum", image: "images/lumpia-udang.jpg", popular: false },
            { id: 13, name: "Pangsit Goreng", price: 10000, category: "dimsum", image: "images/pangsit-goreng.jpg", popular: false },
            { id: 14, name: "Es Gobak Sodor", price: 9100, category: "beverage", image: "images/es-gobak-sodor.jpg", popular: true },
            { id: 15, name: "Es Teklek", price: 6400, category: "beverage", image: "images/es-teklek.jpg", popular: false },
            { id: 16, name: "Es Sluku Bathok", price: 6400, category: "beverage", image: "images/es-sluku-bathok.jpg", popular: false },
            { id: 17, name: "Es Petak Umpet", price: 9100, category: "beverage", image: "images/es-petak-umpet.jpg", popular: false },
            { id: 18, name: "Air Mineral", price: 4500, category: "beverage", image: "images/air-mineral.jpg", popular: true },
            { id: 19, name: "Lemon Tea", price: 6400, category: "beverage", image: "images/lemon-tea.jpg", popular: false },
            { id: 20, name: "Chocoan", price: 8200, category: "beverage", image: "images/chocoan.jpg", popular: false },
            { id: 21, name: "Orange", price: 5500, category: "beverage", image: "images/orange.jpg", popular: true },
            { id: 22, name: "Teh", price: 4500, category: "beverage", image: "images/teh.jpg", popular: true },
            { id: 23, name: "Teh Tarik", price: 6800, category: "beverage", image: "images/teh-tarik.jpg", popular: false },
            { id: 24, name: "Vanilla Latte", price: 8200, category: "beverage", image: "images/vanilla-latte.jpg", popular: false },
            { id: 25, name: "Thai Tea", price: 8200, category: "beverage", image: "images/thai-tea.jpg", popular: false },
            { id: 26, name: "Green Thai Tea", price: 8200, category: "beverage", image: "images/green-thai-tea.jpg", popular: false },
            { id: 27, name: "Mie Gacoan Lvl 0", price: 10000, category: "noodle", image: "images/mie-gacoan.jpg", popular: false },
            { id: 28, name: "Mie Gacoan Lvl 1", price: 10000, category: "noodle", image: "images/mie-gacoan.jpg", popular: true },
            { id: 29, name: "Mie Gacoan Lvl 2", price: 10000, category: "noodle", image: "images/mie-gacoan.jpg", popular: true },
            { id: 30, name: "Mie Gacoan Lvl 3", price: 10000, category: "noodle", image: "images/mie-gacoan.jpg", popular: false },
            { id: 31, name: "Mie Gacoan Lvl 4", price: 10000, category: "noodle", image: "images/mie-gacoan.jpg", popular: false },
            { id: 32, name: "Mie Gacoan Lvl 6", price: 10900, category: "noodle", image: "images/mie-gacoan.jpg", popular: false },
            { id: 33, name: "Mie Gacoan Lvl 7", price: 10900, category: "noodle", image: "images/mie-gacoan.jpg", popular: false },
            { id: 34, name: "Mie Gacoan Lvl 8", price: 10900, category: "noodle", image: "images/mie-gacoan.jpg", popular: false }
        ];

        // Data Testimoni
        const testimonials = [
            { name: "Dea Chantica", text: "Dulu tempat ini bagus untuk makan bersama keluarga atau teman, tapi saya punya pengalaman buruk di sini karena kasirnya tiba-tiba mengatakan 'Shibal'. Saya tidak tahu dia mengatakannya kepada siapa. Tapi saya pikir itu sikap yang buruk sebagai seorang staf.", rating: 5 },
            { name: "Avona Febrary", text: "Setiap hari, dimana-mana, setiap waktu, aku ingin Gacoan.", rating: 5 },
            { name: "Diana Retno Saputri", text: "Bisakah kita memiliki tempat terpisah untuk area meroko? Saya sedikit tidak nyaman dengan asap rokok dan itu membuat saya kehilangan nafsu makan.", rating: 3 },
            { name: "Teguh Wahyu Pamungkas", text: "Tempat yang bagus untuk nongkrong. Makanan enak 👍 Tempat ini cocok untuk yang suka mie pedas.", rating: 4 },
            { name: "Putri Melani", text: "Enak, seperti biasa makanan yang membuatku nyaman.", rating: 5 },
            { name: "firdha wafa", text: "enaakk, recommended", rating: 5 },
            { name: "Raphael D", text: "Ini hampir* sama seperti Mie Gacoan di kota-kota lain tempat saya pernah mencobanya. Cocok untuk penggemar mie pedas. <br><br> Saya katakan hampir, karena tidak seperti tempat lain kami makan Mie Gacoan, yang ini cukup banyak kecap manis. Terlalu banyak untuk selera kami. Tetap saja makanan murah yang enak. pelayanannya bagus tetapi sering ramai, jadi ada sedikit antrean.", rating: 4 },
            { name: "Melly Nurmawati", text: "Harganya terjangkau. Area parkirnya cukup luas.", rating: 5 }
        ];

        // State Aplikasi
        let currentUser = null;
        let cart = [];
        let transactionHistory = [];
        let currentPage = 'login';
        let userPoints = 0;
        let memberLevel = 'Bronze';
        let menuRatings = {};
        let promoList = [];
        let chatMessages = [];

        // DOM Elements
        const pages = {
            login: document.getElementById('login-page'),
            register: document.getElementById('register-page'),
            dashboard: document.getElementById('dashboard-page'),
            menu: document.getElementById('menu-page'),
            checkout: document.getElementById('checkout-page'),
            history: document.getElementById('history-page'),
            contact: document.getElementById('contact-page')
        };

        const navLinks = {
            dashboard: document.getElementById('nav-dashboard'),
            menu: document.getElementById('nav-menu'),
            cart: document.getElementById('nav-cart'),
            history: document.getElementById('nav-history'),
            contact: document.getElementById('nav-contact'),
            logout: document.getElementById('nav-logout')
        };

        const footerLinks = {
            dashboard: document.getElementById('footer-dashboard'),
            menu: document.getElementById('footer-menu'),
            history: document.getElementById('footer-history'),
            contact: document.getElementById('footer-contact')
        };

        const authSwitchLinks = {
            toRegister: document.getElementById('switch-to-register'),
            toLogin: document.getElementById('switch-to-login')
        };

        const forms = {
            login: document.getElementById('login-form'),
            register: document.getElementById('register-form'),
            checkout: document.getElementById('checkout-form'),
            complaint: document.getElementById('complaint-form'),
            survey: document.getElementById('survey-form')
        };

        const cartElements = {
            sidebar: document.getElementById('cart-sidebar'),
            items: document.getElementById('cart-items'),
            total: document.getElementById('cart-total'),
            count: document.getElementById('cart-count'),
            close: document.getElementById('close-cart'),
            checkout: document.getElementById('checkout-btn')
        };

        // Fungsi untuk menampilkan halaman
        function showPage(pageName) {
            // Sembunyikan semua halaman
            Object.values(pages).forEach(page => {
                page.classList.add('hidden');
            });
            
            // Tampilkan halaman yang dipilih
            pages[pageName].classList.remove('hidden');
            currentPage = pageName;
            
            // Jika halaman dashboard atau menu, render konten
            if (pageName === 'dashboard') {
                renderPopularMenu();
                displayPersonalizedRecommendations();
                renderTestimonials();
            } else if (pageName === 'menu') {
                renderFullMenu();
            } else if (pageName === 'checkout') {
                updateCheckoutForm();
            }
        }

        // Fungsi untuk render menu populer di dashboard
        function renderPopularMenu() {
            const popularMenuContainer = document.getElementById('popular-menu');
            popularMenuContainer.innerHTML = '';
            
            const popularItems = menuItems.filter(item => item.popular);
            
            popularItems.forEach(item => {
                const avgRating = getAverageRating(item.id);
                const ratingCount = menuRatings[item.id] ? menuRatings[item.id].ratings.length : 0;
                
                const menuCard = document.createElement('div');
                menuCard.className = 'menu-card';
                menuCard.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="menu-card-content">
                        <h3>${item.name}</h3>
                        <div class="menu-rating">
                            <span class="rating-stars">${'★'.repeat(Math.floor(avgRating))}${'☆'.repeat(5-Math.floor(avgRating))}</span>
                            <span class="rating-count">${avgRating > 0 ? `${avgRating} (${ratingCount})` : 'Belum ada rating'}</span>
                        </div>
                        <div class="price">Rp ${item.price.toLocaleString()}</div>
                        <button class="btn-small add-to-cart" data-id="${item.id}">Tambah ke Keranjang</button>
                        <button class="btn-small btn-rate" onclick="showRatingModal(${item.id}, '${item.name}')">Beri Rating</button>
                        <div class="share-buttons">
                            <button class="btn-share" onclick="shareToSocialMedia('whatsapp', '${item.name}', ${item.price})" title="Share ke WhatsApp">📱</button>
                            <button class="btn-share" onclick="shareToSocialMedia('facebook', '${item.name}', ${item.price})" title="Share ke Facebook">📘</button>
                            <button class="btn-share" onclick="shareToSocialMedia('twitter', '${item.name}', ${item.price})" title="Share ke Twitter">🐦</button>
                        </div>
                    </div>
                `;
                popularMenuContainer.appendChild(menuCard);
            });
            
            // Tambahkan event listener untuk tombol tambah ke keranjang
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
        }

        // Fungsi untuk render testimoni
        function renderTestimonials() {
            const testimonialsContainer = document.getElementById('testimonials');
            testimonialsContainer.innerHTML = '';
            
            testimonials.forEach(testimonial => {
                const testimonialCard = document.createElement('div');
                testimonialCard.className = 'testimonial-card';
                testimonialCard.innerHTML = `
                    <div class="testimonial-card-content">
                        <h3>${testimonial.name}</h3>
                        <div class="rating">
                            ${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}
                        </div>
                        <p>"${testimonial.text}"</p>
                    </div>
                `;
                testimonialsContainer.appendChild(testimonialCard);
            });
        }

        // Fungsi untuk render menu lengkap
        function renderFullMenu() {
            const fullMenuContainer = document.getElementById('full-menu');
            fullMenuContainer.innerHTML = '';
            
            menuItems.forEach(item => {
                const avgRating = getAverageRating(item.id);
                const ratingCount = menuRatings[item.id] ? menuRatings[item.id].ratings.length : 0;
                
                const menuCard = document.createElement('div');
                menuCard.className = `menu-card ${item.category}`;
                menuCard.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="menu-card-content">
                        <h3>${item.name}</h3>
                        <div class="menu-rating">
                            <span class="rating-stars">${'★'.repeat(Math.floor(avgRating))}${'☆'.repeat(5-Math.floor(avgRating))}</span>
                            <span class="rating-count">${avgRating > 0 ? `${avgRating} (${ratingCount})` : 'Belum ada rating'}</span>
                        </div>
                        <div class="price">Rp ${item.price.toLocaleString()}</div>
                        <button class="btn-small add-to-cart" data-id="${item.id}">Tambah ke Keranjang</button>
                        <button class="btn-small btn-rate" onclick="showRatingModal(${item.id}, '${item.name}')">Beri Rating</button>
                        <div class="share-buttons">
                            <button class="btn-share" onclick="shareToSocialMedia('whatsapp', '${item.name}', ${item.price})" title="Share ke WhatsApp">📱</button>
                            <button class="btn-share" onclick="shareToSocialMedia('facebook', '${item.name}', ${item.price})" title="Share ke Facebook">📘</button>
                            <button class="btn-share" onclick="shareToSocialMedia('twitter', '${item.name}', ${item.price})" title="Share ke Twitter">🐦</button>
                        </div>
                    </div>
                `;
                fullMenuContainer.appendChild(menuCard);
            });
            
            // Tambahkan event listener untuk tombol tambah ke keranjang
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
            
            // Filter menu berdasarkan kategori
            document.querySelectorAll('.filter-btn').forEach(button => {
                button.addEventListener('click', function() {
                    // Hapus class active dari semua tombol filter
                    document.querySelectorAll('.filter-btn').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    
                    // Tambahkan class active ke tombol yang diklik
                    this.classList.add('active');
                    
                    const filter = this.getAttribute('data-filter');
                    
                    // Tampilkan/sembunyikan item menu berdasarkan filter
                    document.querySelectorAll('.menu-card').forEach(card => {
                        if (filter === 'all' || card.classList.contains(filter)) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        }

        // Fungsi untuk menambah item ke keranjang
        function addToCart(itemId) {
            const item = menuItems.find(i => i.id === itemId);
            const existingItem = cart.find(i => i.id === itemId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 1
                });
            }
            
            updateCartDisplay();
            showNotification(`${item.name} ditambahkan ke keranjang`);
        }

        // Fungsi untuk memperbarui tampilan keranjang
        function updateCartDisplay() {
            // Perbarui jumlah item di keranjang
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartElements.count.textContent = totalItems;
            
            // Perbarui daftar item di sidebar keranjang
            cartElements.items.innerHTML = '';
            
            if (cart.length === 0) {
                cartElements.items.innerHTML = '<p>Keranjang kosong</p>';
                cartElements.total.textContent = 'Total: Rp 0';
                cartElements.checkout.disabled = true;
            } else {
                let totalPrice = 0;
                
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    totalPrice += itemTotal;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-info">
                            <div><strong>${item.name}</strong></div>
                            <div>Rp ${item.price.toLocaleString()} x ${item.quantity}</div>
                            <div><strong>Rp ${itemTotal.toLocaleString()}</strong></div>
                        </div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase" data-id="${item.id}">+</button>
                            <button class="remove-item" data-id="${item.id}">Hapus</button>
                        </div>
                    `;
                    cartElements.items.appendChild(cartItem);
                });
                
                cartElements.total.textContent = `Total: Rp ${totalPrice.toLocaleString()}`;
                cartElements.checkout.disabled = false;
                
                // Tambahkan event listener untuk tombol di keranjang
                document.querySelectorAll('.increase').forEach(button => {
                    button.addEventListener('click', function() {
                        const itemId = parseInt(this.getAttribute('data-id'));
                        const item = cart.find(i => i.id === itemId);
                        if (item) {
                            item.quantity += 1;
                            updateCartDisplay();
                        }
                    });
                });
                
                document.querySelectorAll('.decrease').forEach(button => {
                    button.addEventListener('click', function() {
                        const itemId = parseInt(this.getAttribute('data-id'));
                        const item = cart.find(i => i.id === itemId);
                        if (item && item.quantity > 1) {
                            item.quantity -= 1;
                            updateCartDisplay();
                        }
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const itemId = parseInt(this.getAttribute('data-id'));
                        cart = cart.filter(i => i.id !== itemId);
                        updateCartDisplay();
                    });
                });
            }
        }

        // Fungsi untuk memperbarui form checkout
        function updateCheckoutForm() {
            const originalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            const finalPrice = calculateDiscountedTotal();
            
            const paymentAmountText = appliedVoucher ? 
                `Rp ${finalPrice.toLocaleString()} (setelah diskon dari Rp ${originalPrice.toLocaleString()})` :
                `Rp ${originalPrice.toLocaleString()}`;
                
            document.getElementById('payment-amount').value = paymentAmountText;
            
            // Update transfer amount juga
            const transferAmountInput = document.getElementById('transfer-amount');
            if (transferAmountInput) {
                transferAmountInput.value = paymentAmountText;
            }
        }

        // Fungsi untuk menambah transaksi ke riwayat
        function addTransaction(orderData) {
            const transaction = {
                id: 'TXN' + Date.now(),
                date: new Date().toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                items: [...orderData.items],
                total: orderData.total,
                paymentMethod: orderData.paymentMethod,
                status: 'pending',
                customerInfo: {
                    name: orderData.name,
                    phone: orderData.phone,
                    address: orderData.address
                },
                bankInfo: orderData.bankInfo || null
            };
            
            transactionHistory.unshift(transaction);
            localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
            
            // Tambahkan poin loyalty (1 poin per 1000 rupiah)
            const pointsEarned = Math.floor(orderData.total / 1000);
            addPoints(pointsEarned);
            
            // Simulasi perubahan status pesanan
            simulateOrderStatusUpdate(transaction.id);
        }

        // Fungsi untuk memuat riwayat transaksi
        function loadTransactionHistory() {
            const saved = localStorage.getItem('transactionHistory');
            if (saved) {
                transactionHistory = JSON.parse(saved);
            }
            displayTransactionHistory();
        }

        // Fungsi untuk menampilkan riwayat transaksi
        function displayTransactionHistory(filter = 'all') {
            const transactionList = document.getElementById('transaction-list');
            
            if (transactionHistory.length === 0) {
                transactionList.innerHTML = `
                    <div class="empty-history">
                        <div class="empty-icon">📝</div>
                        <h3>Belum Ada Transaksi</h3>
                        <p>Anda belum memiliki riwayat transaksi. Mulai berbelanja sekarang!</p>
                        <button class="btn" id="start-shopping">Mulai Belanja</button>
                    </div>
                `;
                
                document.getElementById('start-shopping').addEventListener('click', function() {
                    showPage('menu');
                });
                return;
            }

            let filteredTransactions = transactionHistory;
            if (filter !== 'all') {
                filteredTransactions = transactionHistory.filter(t => t.status === filter);
            }

            transactionList.innerHTML = filteredTransactions.map(transaction => {
                const statusClass = `status-${transaction.status}`;
                const statusText = {
                    'pending': 'Menunggu',
                    'completed': 'Selesai',
                    'cancelled': 'Dibatalkan'
                }[transaction.status];

                const itemsHtml = transaction.items.map(item => `
                    <div class="transaction-item">
                        <div class="item-info">
                            <img src="${item.image}" alt="${item.name}" class="item-image">
                            <div class="item-details">
                                <h4>${item.name}</h4>
                                <p>${item.quantity}x</p>
                            </div>
                        </div>
                        <div class="item-price">Rp ${(item.price * item.quantity).toLocaleString()}</div>
                    </div>
                `).join('');

                const paymentInfo = transaction.paymentMethod === 'transfer' && transaction.bankInfo 
                    ? `Transfer - ${transaction.bankInfo.bank}` 
                    : transaction.paymentMethod === 'cod' ? 'COD (Bayar di Tempat)' : 'Transfer Bank';

                return `
                    <div class="transaction-card">
                        <div class="transaction-header">
                            <div>
                                <div class="transaction-id">${transaction.id}</div>
                                <div class="transaction-date">${transaction.date}</div>
                            </div>
                            <div class="transaction-status ${statusClass}">${statusText}</div>
                        </div>
                        <div class="transaction-body">
                            <div class="transaction-items">
                                ${itemsHtml}
                            </div>
                        </div>
                        <div class="transaction-footer">
                            <div class="transaction-payment">
                                <span>💳</span>
                                <span>${paymentInfo}</span>
                            </div>
                            <div class="transaction-actions">
                                <button class="btn-small" onclick="reorderTransaction('${transaction.id}')">🔄 Pesan Lagi</button>
                                <div class="transaction-total">
                                    Total: Rp ${transaction.total.toLocaleString()}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Sistem Voucher
        let appliedVoucher = null;

        function initVoucherSystem() {
            document.getElementById('apply-voucher').addEventListener('click', applyVoucher);
        }

        function applyVoucher() {
            const voucherCode = document.getElementById('voucher-code').value.trim().toUpperCase();
            const voucherInfo = document.getElementById('voucher-info');
            const voucherDetails = document.getElementById('voucher-details');
            
            if (!voucherCode) {
                showNotification('Error', 'Masukkan kode voucher terlebih dahulu', 'error');
                return;
            }
            
            const promo = promoData.find(p => p.code === voucherCode);
            if (!promo) {
                showNotification('Error', 'Kode voucher tidak valid', 'error');
                voucherInfo.classList.add('hidden');
                appliedVoucher = null;
                return;
            }
            
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            if (totalPrice < promo.minOrder) {
                showNotification('Error', `Minimum pembelian Rp ${promo.minOrder.toLocaleString()} untuk menggunakan voucher ini`, 'error');
                return;
            }
            
            appliedVoucher = promo;
            voucherInfo.classList.remove('hidden');
            
            let discount = 0;
            if (promo.type === 'percentage') {
                discount = totalPrice * (promo.discount / 100);
            } else if (promo.type === 'delivery') {
                discount = promo.discount;
            } else if (promo.type === 'cashback') {
                discount = Math.min(totalPrice * (promo.discount / 100), 25000);
            }
            
            voucherDetails.innerHTML = `
                <div>Diskon: ${promo.title}</div>
                <div>Potongan: Rp ${discount.toLocaleString()}</div>
                <div>Total setelah diskon: Rp ${(totalPrice - discount).toLocaleString()}</div>
            `;
            
            showNotification('Berhasil', 'Voucher berhasil diterapkan!', 'success');
            updateCheckoutForm(); // Update total harga
        }

        function calculateDiscountedTotal() {
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            if (!appliedVoucher) return totalPrice;
            
            let discount = 0;
            if (appliedVoucher.type === 'percentage') {
                discount = totalPrice * (appliedVoucher.discount / 100);
            } else if (appliedVoucher.type === 'delivery') {
                discount = appliedVoucher.discount;
            } else if (appliedVoucher.type === 'cashback') {
                discount = Math.min(totalPrice * (appliedVoucher.discount / 100), 25000);
            }
            
            return totalPrice - discount;
        }

        // Simulasi Order Status Update
        function simulateOrderStatusUpdate(transactionId) {
            const statusSequence = [
                { status: 'confirmed', time: 30000, message: 'Pesanan Anda telah dikonfirmasi!' },
                { status: 'preparing', time: 300000, message: 'Pesanan Anda sedang diproses!' },
                { status: 'ready', time: 600000, message: 'Pesanan Anda sudah siap!' },
                { status: 'completed', time: 900000, message: 'Pesanan Anda telah selesai!' }
            ];
            
            statusSequence.forEach((update, index) => {
                setTimeout(() => {
                    updateTransactionStatus(transactionId, update.status);
                    showNotification('Update Pesanan', update.message, 'info');
                }, update.time);
            });
        }

        function updateTransactionStatus(transactionId, newStatus) {
            const transaction = transactionHistory.find(t => t.id === transactionId);
            if (transaction) {
                transaction.status = newStatus;
                localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
                
                // Update display jika halaman history sedang terbuka
                if (currentPage === 'history') {
                    displayTransactionHistory();
                }
            }
        }

        // Fungsi Re-order
        function reorderTransaction(transactionId) {
            const transaction = transactionHistory.find(t => t.id === transactionId);
            if (!transaction) return;
            
            // Clear current cart
            cart = [];
            
            // Add all items from transaction to cart
            transaction.items.forEach(item => {
                for (let i = 0; i < item.quantity; i++) {
                    addToCart(item.id);
                }
            });
            
            showNotification('Berhasil', 'Item telah ditambahkan ke keranjang!', 'success');
            showPage('menu');
        }

        // Sistem Social Sharing
        function shareToSocialMedia(platform, itemName, itemPrice) {
            const text = `Aku baru saja melihat ${itemName} seharga Rp ${itemPrice.toLocaleString()} di Mie Gacoan Purwokerto! 🍜`;
            const url = window.location.href;
            
            let shareUrl = '';
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
                    break;
                case 'whatsapp':
                    shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
                    break;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        }

        // Analytics & Tracking
        function trackEvent(eventName, properties = {}) {
            // Simulasi tracking analytics
            console.log('Analytics Event:', eventName, properties);
            
            // Dalam implementasi nyata, bisa integrasi dengan Google Analytics, Mixpanel, dll
            if (typeof gtag !== 'undefined') {
                gtag('event', eventName, properties);
            }
        }

        // Display Personalized Recommendations
        function displayPersonalizedRecommendations() {
            const recommendationsContainer = document.getElementById('recommendations');
            const recommendations = getPersonalizedRecommendations();
            
            recommendationsContainer.innerHTML = '';
            
            recommendations.forEach(item => {
                const avgRating = getAverageRating(item.id);
                const ratingCount = menuRatings[item.id] ? menuRatings[item.id].ratings.length : 0;
                
                const menuCard = document.createElement('div');
                menuCard.className = 'menu-card';
                menuCard.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="menu-card-content">
                        <h3>${item.name} <span class="rec-badge">🎯</span></h3>
                        <div class="menu-rating">
                            <span class="rating-stars">${'★'.repeat(Math.floor(avgRating))}${'☆'.repeat(5-Math.floor(avgRating))}</span>
                            <span class="rating-count">${avgRating > 0 ? `${avgRating} (${ratingCount})` : 'Belum ada rating'}</span>
                        </div>
                        <div class="price">Rp ${item.price.toLocaleString()}</div>
                        <button class="btn-small add-to-cart" data-id="${item.id}">Tambah ke Keranjang</button>
                        <button class="btn-small btn-rate" onclick="showRatingModal(${item.id}, '${item.name}')">Beri Rating</button>
                        <div class="share-buttons">
                            <button class="btn-share" onclick="shareToSocialMedia('whatsapp', '${item.name}', ${item.price})" title="Share ke WhatsApp">📱</button>
                            <button class="btn-share" onclick="shareToSocialMedia('facebook', '${item.name}', ${item.price})" title="Share ke Facebook">📘</button>
                            <button class="btn-share" onclick="shareToSocialMedia('twitter', '${item.name}', ${item.price})" title="Share ke Twitter">🐦</button>
                        </div>
                    </div>
                `;
                recommendationsContainer.appendChild(menuCard);
            });
            
            // Re-attach event listeners
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    const itemId = parseInt(this.getAttribute('data-id'));
                    addToCart(itemId);
                    trackEvent('add_to_cart', { item_id: itemId, source: 'recommendations' });
                });
            });
        }

        // Personalized Recommendations
        function getPersonalizedRecommendations() {
            if (transactionHistory.length === 0) {
                return menuItems.filter(item => item.popular).slice(0, 3);
            }
            
            // Analisis item yang sering dibeli
            const itemCounts = {};
            transactionHistory.forEach(transaction => {
                transaction.items.forEach(item => {
                    itemCounts[item.id] = (itemCounts[item.id] || 0) + item.quantity;
                });
            });
            
            // Cari item yang sering dibeli bersamaan
            const frequentItems = Object.keys(itemCounts)
                .sort((a, b) => itemCounts[b] - itemCounts[a])
                .slice(0, 3)
                .map(id => menuItems.find(item => item.id === parseInt(id)))
                .filter(item => item);
                
            return frequentItems.length > 0 ? frequentItems : menuItems.filter(item => item.popular).slice(0, 3);
        }

        // Sistem Notifikasi Baru
        function showNotification(title, message, type = 'info') {
            const container = document.getElementById('notification-container');
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            
            notification.innerHTML = `
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
                <button class="notification-close">×</button>
            `;
            
            container.appendChild(notification);
            
            // Show animation
            setTimeout(() => notification.classList.add('show'), 100);
            
            // Close button
            notification.querySelector('.notification-close').addEventListener('click', () => {
                removeNotification(notification);
            });
            
            // Auto remove after 5 seconds
            setTimeout(() => removeNotification(notification), 5000);
        }

        function removeNotification(notification) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }

        // Sistem Rating & Review
        function initRatingSystem() {
            // Load saved ratings
            const savedRatings = localStorage.getItem('menuRatings');
            if (savedRatings) {
                menuRatings = JSON.parse(savedRatings);
            }
        }

        function showRatingModal(itemId, itemName) {
            const modal = document.getElementById('rating-modal');
            const itemNameEl = document.getElementById('rating-item-name');
            const userRating = document.getElementById('user-rating');
            const userReview = document.getElementById('user-review');
            
            itemNameEl.textContent = `Rating & Review - ${itemName}`;
            modal.classList.remove('hidden');
            
            // Reset rating stars
            userRating.querySelectorAll('.star').forEach(star => {
                star.classList.remove('active');
                star.addEventListener('click', function() {
                    const rating = parseInt(this.dataset.rating);
                    userRating.querySelectorAll('.star').forEach((s, index) => {
                        s.classList.toggle('active', index < rating);
                    });
                });
            });
            
            // Submit rating
            document.getElementById('submit-rating').onclick = function() {
                const rating = userRating.querySelectorAll('.star.active').length;
                const review = userReview.value;
                
                if (rating === 0) {
                    showNotification('Error', 'Silakan berikan rating terlebih dahulu', 'error');
                    return;
                }
                
                saveRating(itemId, rating, review);
                modal.classList.add('hidden');
                userReview.value = '';
                showNotification('Berhasil', 'Rating dan review Anda telah disimpan!', 'success');
            };
        }

        function saveRating(itemId, rating, review) {
            if (!menuRatings[itemId]) {
                menuRatings[itemId] = { ratings: [], reviews: [] };
            }
            
            menuRatings[itemId].ratings.push(rating);
            if (review.trim()) {
                menuRatings[itemId].reviews.push({
                    rating: rating,
                    review: review,
                    date: new Date().toLocaleDateString(),
                    user: currentUser?.name || 'Anonymous'
                });
            }
            
            localStorage.setItem('menuRatings', JSON.stringify(menuRatings));
        }

        function getAverageRating(itemId) {
            if (!menuRatings[itemId] || menuRatings[itemId].ratings.length === 0) {
                return 0;
            }
            const sum = menuRatings[itemId].ratings.reduce((a, b) => a + b, 0);
            return (sum / menuRatings[itemId].ratings.length).toFixed(1);
        }

        // Sistem Loyalty
        function initLoyaltySystem() {
            const savedPoints = localStorage.getItem('userPoints');
            const savedLevel = localStorage.getItem('memberLevel');
            
            if (savedPoints) userPoints = parseInt(savedPoints);
            if (savedLevel) memberLevel = savedLevel;
            
            updateLoyaltyDisplay();
        }

        function addPoints(amount) {
            userPoints += amount;
            updateMemberLevel();
            localStorage.setItem('userPoints', userPoints.toString());
            localStorage.setItem('memberLevel', memberLevel);
            
            showNotification('Poin Ditambahkan!', `+${amount} poin dari pembelian`, 'success');
            updateLoyaltyDisplay();
        }

        function updateMemberLevel() {
            for (const [level, data] of Object.entries(loyaltyLevels)) {
                if (userPoints >= data.min && userPoints <= data.max) {
                    memberLevel = level;
                    break;
                }
            }
        }

        function updateLoyaltyDisplay() {
            document.getElementById('current-points').textContent = userPoints;
            document.getElementById('member-level').textContent = memberLevel;
            
            const currentLevelData = loyaltyLevels[memberLevel];
            const nextLevel = getNextLevel();
            
            if (nextLevel) {
                const nextLevelData = loyaltyLevels[nextLevel];
                const pointsNeeded = nextLevelData.min - userPoints;
                const progress = ((userPoints - currentLevelData.min) / (nextLevelData.min - currentLevelData.min)) * 100;
                
                document.getElementById('next-level-text').textContent = `${pointsNeeded} poin lagi ke ${nextLevel}`;
                document.getElementById('progress-fill').style.width = `${Math.max(0, Math.min(100, progress))}%`;
            } else {
                document.getElementById('next-level-text').textContent = 'Level maksimum tercapai!';
                document.getElementById('progress-fill').style.width = '100%';
            }
            
            // Update benefits
            const benefitsList = document.getElementById('member-benefits');
            benefitsList.innerHTML = currentLevelData.benefits.map(benefit => `<li>${benefit}</li>`).join('');
        }

        function getNextLevel() {
            const levels = Object.keys(loyaltyLevels);
            const currentIndex = levels.indexOf(memberLevel);
            return currentIndex < levels.length - 1 ? levels[currentIndex + 1] : null;
        }

        // Sistem Promo
        function displayPromos() {
            const promoGrid = document.getElementById('promo-grid');
            promoGrid.innerHTML = promoData.map(promo => `
                <div class="promo-card">
                    <div class="promo-title">${promo.title}</div>
                    <div class="promo-description">${promo.description}</div>
                    <div class="promo-code">Kode: ${promo.code}</div>
                    <div class="promo-validity">Berlaku sampai ${promo.validUntil}</div>
                    <button class="btn" onclick="copyPromoCode('${promo.code}')">Salin Kode</button>
                </div>
            `).join('');
        }

        function copyPromoCode(code) {
            navigator.clipboard.writeText(code).then(() => {
                showNotification('Berhasil', `Kode promo ${code} telah disalin!`, 'success');
            });
        }

        // Live Chat System
        function initChatSystem() {
            const chatToggle = document.getElementById('chat-toggle');
            const chatWidget = document.getElementById('chat-widget');
            const chatMinimize = document.getElementById('chat-minimize');
            const chatSend = document.getElementById('chat-send');
            const chatInput = document.getElementById('chat-input');
            
            chatToggle.addEventListener('click', () => {
                chatWidget.classList.add('active');
                chatToggle.style.display = 'none';
            });
            
            chatMinimize.addEventListener('click', () => {
                chatWidget.classList.remove('active');
                chatToggle.style.display = 'flex';
            });
            
            chatSend.addEventListener('click', sendChatMessage);
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendChatMessage();
            });
        }

        function sendChatMessage() {
            const input = document.getElementById('chat-input');
            const message = input.value.trim();
            
            if (!message) return;
            
            addChatMessage(message, 'user');
            input.value = '';
            
            // Simulate bot response
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addChatMessage(botResponse, 'bot');
            }, 1000);
        }

        function addChatMessage(message, sender) {
            const messagesContainer = document.getElementById('chat-messages');
            const messageEl = document.createElement('div');
            messageEl.className = `chat-message ${sender}`;
            messageEl.innerHTML = `<div class="message-content">${message}</div>`;
            
            messagesContainer.appendChild(messageEl);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        function getBotResponse(message) {
            const lowerMessage = message.toLowerCase();
            
            if (lowerMessage.includes('menu') || lowerMessage.includes('makanan')) {
                return 'Kami memiliki berbagai menu mie pedas yang lezat! Silakan cek menu lengkap di halaman Menu. Ada yang ingin Anda tanyakan tentang menu tertentu?';
            } else if (lowerMessage.includes('pesan') || lowerMessage.includes('order')) {
                return 'Untuk melakukan pemesanan, silakan pilih menu yang diinginkan dan tambahkan ke keranjang. Lalu lanjutkan ke checkout untuk menyelesaikan pesanan.';
            } else if (lowerMessage.includes('harga') || lowerMessage.includes('price')) {
                return 'Harga menu kami mulai dari Rp 4.500 untuk minuman hingga Rp 22.700 untuk paket lengkap. Cek detail harga di halaman Menu ya!';
            } else if (lowerMessage.includes('promo') || lowerMessage.includes('diskon')) {
                return 'Saat ini ada beberapa promo menarik! Cek bagian Promo di dashboard untuk melihat semua penawaran terbaru.';
            } else {
                return 'Terima kasih atas pertanyaan Anda! Tim customer service kami akan segera membantu. Sementara itu, Anda bisa mengecek FAQ atau menu kami. Ada yang bisa saya bantu lainnya?';
            }
        }

        // Event Listeners
        document.addEventListener('DOMContentLoaded', function() {
            // Tampilkan halaman login pertama kali
            showPage('login');
            
            // Event listener untuk navigasi
            navLinks.dashboard.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('dashboard');
                }
            });
            
            navLinks.menu.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('menu');
                }
            });
            
            navLinks.cart.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    cartElements.sidebar.classList.add('active');
                }
            });
            
            navLinks.history.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('history');
                    loadTransactionHistory();
                }
            });
            
            navLinks.contact.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('contact');
                }
            });
            
            navLinks.logout.addEventListener('click', function(e) {
                e.preventDefault();
                currentUser = null;
                cart = [];
                updateCartDisplay();
                showPage('login');
            });
            
            // Event listener untuk footer links
            footerLinks.dashboard.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('dashboard');
                }
            });
            
            footerLinks.menu.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('menu');
                }
            });
            
            footerLinks.history.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('history');
                    loadTransactionHistory();
                }
            });
            
            footerLinks.contact.addEventListener('click', function(e) {
                e.preventDefault();
                if (currentUser) {
                    showPage('contact');
                }
            });
            
            // Event listener untuk auth switch
            authSwitchLinks.toRegister.addEventListener('click', function(e) {
                e.preventDefault();
                showPage('register');
            });
            
            authSwitchLinks.toLogin.addEventListener('click', function(e) {
                e.preventDefault();
                showPage('login');
            });
            
            // Event listener untuk form login
            forms.login.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;
                
                // Simulasi login (dalam aplikasi nyata, ini akan berkomunikasi dengan backend)
                if (email && password) {
                    currentUser = {
                        email: email,
                        name: 'Pengguna Gacoan'
                    };
                    showPage('dashboard');
                    showNotification('Login berhasil!');
                } else {
                    alert('Email dan password harus diisi');
                }
            });
            
            // Event listener untuk form register
            forms.register.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('register-name').value;
                const email = document.getElementById('register-email').value;
                const phone = document.getElementById('register-phone').value;
                const password = document.getElementById('register-password').value;
                const confirm = document.getElementById('register-confirm').value;
                
                if (password !== confirm) {
                    alert('Password dan konfirmasi password tidak cocok');
                    return;
                }
                
                // Simulasi registrasi (dalam aplikasi nyata, ini akan berkomunikasi dengan backend)
                if (name && email && phone && password) {
                    currentUser = {
                        name: name,
                        email: email,
                        phone: phone
                    };
                    showPage('dashboard');
                    showNotification('Registrasi berhasil!');
                } else {
                    alert('Semua field harus diisi');
                }
            });
            
            // Event listener untuk keranjang
            cartElements.close.addEventListener('click', function() {
                cartElements.sidebar.classList.remove('active');
            });
            
            cartElements.checkout.addEventListener('click', function() {
                if (cart.length > 0) {
                    cartElements.sidebar.classList.remove('active');
                    showPage('checkout');
                }
            });
            
            // Event listener untuk form checkout
            forms.checkout.addEventListener('submit', function(e) {
                e.preventDefault();
                const fullName = document.getElementById('full-name').value;
                const phone = document.getElementById('phone').value;
                const address = document.getElementById('address').value;
                const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
                
                let isValid = fullName && phone && address;
                let alertMessage = '';
                
                if (paymentMethod === 'transfer') {
                    const bankSelect = document.getElementById('bank-select').value;
                    const accountNumber = document.getElementById('account-number').value;
                    const accountHolder = document.getElementById('account-holder').value;
                    
                    if (!bankSelect || !accountNumber || !accountHolder) {
                        isValid = false;
                        alertMessage = 'Harap lengkapi semua informasi transfer bank';
                    }
                }
                
                if (isValid) {
                    // Buat data transaksi
                    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                    const orderData = {
                        items: cart.map(item => ({...item})),
                        total: totalPrice,
                        paymentMethod: paymentMethod,
                        name: fullName,
                        phone: phone,
                        address: address
                    };

                    // Tambahkan info bank jika transfer
                    if (paymentMethod === 'transfer') {
                        orderData.bankInfo = {
                            bank: document.getElementById('bank-select').options[document.getElementById('bank-select').selectedIndex].text,
                            accountNumber: document.getElementById('account-number').value,
                            accountHolder: document.getElementById('account-holder').value
                        };
                    }

                    // Simpan ke riwayat transaksi
                    addTransaction(orderData);

                    // Simulasi proses checkout
                    if (paymentMethod === 'transfer') {
                        const bankName = document.getElementById('bank-select').options[document.getElementById('bank-select').selectedIndex].text;
                        alert(`Pesanan berhasil dikonfirmasi!\n\nSilakan transfer ke:\nBank: ${bankName}\nRekening: ${document.getElementById('account-number').value}\nNama: ${document.getElementById('account-holder').value}\nJumlah: ${document.getElementById('transfer-amount').value}\n\nTerima kasih telah berbelanja di Gacoan Purwokerto.`);
                    } else {
                        alert('Pesanan berhasil dikonfirmasi! Terima kasih telah berbelanja di Gacoan Purwokerto.');
                    }
                    cart = [];
                    updateCartDisplay();
                    showPage('dashboard');
                } else {
                    alert(alertMessage || 'Harap lengkapi semua informasi pengiriman');
                }
            });
            
            // Event listener untuk metode pembayaran
            document.querySelectorAll('input[name="payment"]').forEach(radio => {
                radio.addEventListener('change', function() {
                    const codForm = document.getElementById('cod-form');
                    const transferForm = document.getElementById('transfer-form');
                    
                    if (this.value === 'cod') {
                        codForm.classList.add('active');
                        transferForm.classList.remove('active');
                    } else if (this.value === 'transfer') {
                        codForm.classList.remove('active');
                        transferForm.classList.add('active');
                        // Update jumlah transfer saat form ditampilkan
                        updateTransferAmount();
                    }
                });
            });

            // Fungsi untuk update jumlah transfer
            function updateTransferAmount() {
                const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const transferAmountInput = document.getElementById('transfer-amount');
                if (transferAmountInput) {
                    transferAmountInput.value = `Rp ${totalPrice.toLocaleString()}`;
                }
            }
            
            // Event listener untuk form keluhan
            forms.complaint.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('complaint-name').value;
                const email = document.getElementById('complaint-email').value;
                const subject = document.getElementById('complaint-subject').value;
                const message = document.getElementById('complaint-message').value;
                
                if (name && email && subject && message) {
                    alert('Keluhan/komplain Anda telah terkirim. Terima kasih atas masukan Anda.');
                    forms.complaint.reset();
                } else {
                    alert('Harap lengkapi semua field');
                }
            });
            
            // Event listener untuk form survey
            forms.survey.addEventListener('submit', function(e) {
                e.preventDefault();
                const serviceRating = document.querySelector('input[name="service"]:checked');
                const foodRating = document.querySelector('input[name="food"]:checked');
                
                if (!serviceRating || !foodRating) {
                    alert('Harap berikan rating untuk pelayanan dan kualitas makanan');
                    return;
                }
                
                alert('Terima kasih telah mengisi survey evaluasi. Masukan Anda sangat berharga bagi kami.');
                forms.survey.reset();
            });
            
            // Event listeners untuk filter riwayat transaksi
            document.getElementById('filter-all').addEventListener('click', function() {
                document.querySelectorAll('.history-filter .filter-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                displayTransactionHistory('all');
            });

            document.getElementById('filter-pending').addEventListener('click', function() {
                document.querySelectorAll('.history-filter .filter-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                displayTransactionHistory('pending');
            });

            document.getElementById('filter-completed').addEventListener('click', function() {
                document.querySelectorAll('.history-filter .filter-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                displayTransactionHistory('completed');
            });

            document.getElementById('filter-cancelled').addEventListener('click', function() {
                document.querySelectorAll('.history-filter .filter-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                displayTransactionHistory('cancelled');
            });

            // Tutup keranjang ketika klik di luar
            document.addEventListener('click', function(e) {
                if (!cartElements.sidebar.contains(e.target) && 
                    !navLinks.cart.contains(e.target) && 
                    cartElements.sidebar.classList.contains('active')) {
                    cartElements.sidebar.classList.remove('active');
                }
            });

            // Load riwayat transaksi saat aplikasi dimuat
            loadTransactionHistory();
            
            // Inisialisasi semua sistem baru
            initRatingSystem();
            initLoyaltySystem();
            initChatSystem();
            displayPromos();
            initVoucherSystem();
            
            // Event listeners untuk modal rating
            document.getElementById('rating-modal-close').addEventListener('click', () => {
                document.getElementById('rating-modal').classList.add('hidden');
            });
        });
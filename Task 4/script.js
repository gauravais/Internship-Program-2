        // Global variables
        const products = [
            { id: 1, name: "Cotton T-Shirt", brand: "Nike", category: "clothing", price: 799, originalPrice: 1299, rating: 4.2, discount: 38, icon: "👕", wishlisted: false },
            { id: 2, name: "Running Shoes", brand: "Adidas", category: "shoes", price: 2499, originalPrice: 3999, rating: 4.5, discount: 38, icon: "👟", wishlisted: false },
            { id: 3, name: "Leather Bag", brand: "Zara", category: "accessories", price: 1999, originalPrice: 2999, rating: 4.1, discount: 33, icon: "👜", wishlisted: false },
            { id: 4, name: "Sports Jacket", brand: "Nike", category: "clothing", price: 3299, originalPrice: 4999, rating: 4.0, discount: 34, icon: "🧥", wishlisted: false },
            { id: 5, name: "Casual Sneakers", brand: "Adidas", category: "shoes", price: 1799, originalPrice: 2799, rating: 4.6, discount: 36, icon: "👟", wishlisted: false },
            { id: 6, name: "Smart Watch", brand: "Zara", category: "accessories", price: 4999, originalPrice: 7999, rating: 4.4, discount: 38, icon: "⌚", wishlisted: false },
            { id: 7, name: "Denim Jeans", brand: "Nike", category: "clothing", price: 2199, originalPrice: 3499, rating: 4.3, discount: 37, icon: "👖", wishlisted: false },
            { id: 8, name: "Formal Shoes", brand: "Adidas", category: "shoes", price: 2799, originalPrice: 4299, rating: 4.2, discount: 35, icon: "👞", wishlisted: false }
        ];
        
        let filteredProducts = [...products];
        let notes = [];
        
        // Navigation
        function showSection(sectionId) {
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
            
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            if (sectionId === 'products') renderProducts();
            if (sectionId === 'contact') loadNotes();
        }
        
        // Products functionality
        function renderProducts() {
            const grid = document.getElementById('productsGrid');
            const count = document.getElementById('productCount');
            
            count.textContent = `Showing ${filteredProducts.length} Products`;
            
            grid.innerHTML = filteredProducts.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <span>${product.icon}</span>
                        <div class="discount-tag">${product.discount}% OFF</div>
                        <button class="wishlist-heart ${product.wishlisted ? 'liked' : ''}" onclick="toggleWishlist(${product.id})">
                            ${product.wishlisted ? '♥' : '♡'}
                        </button>
                    </div>
                    <div class="product-info">
                        <div class="product-brand">${product.brand}</div>
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">
                            <span class="current-price">₹${product.price}</span>
                            <span class="original-price">₹${product.originalPrice}</span>
                            <span class="discount-percent">(${product.discount}% OFF)</span>
                        </div>
                        <div class="product-rating">
                            <span class="rating-stars">${product.rating} ⭐</span>
                            <span class="rating-count">(${Math.floor(Math.random() * 1000) + 100})</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        function applyFilters() {
            const categoryFilters = Array.from(document.querySelectorAll('input[value="clothing"]:checked, input[value="shoes"]:checked, input[value="accessories"]:checked')).map(cb => cb.value);
            const brandFilters = Array.from(document.querySelectorAll('input[value="Nike"]:checked, input[value="Adidas"]:checked, input[value="Zara"]:checked')).map(cb => cb.value);
            const priceFilters = Array.from(document.querySelectorAll('input[value="low"]:checked, input[value="mid"]:checked, input[value="high"]:checked')).map(cb => cb.value);
            
            filteredProducts = products.filter(product => {
                if (categoryFilters.length > 0 && !categoryFilters.includes(product.category)) return false;
                if (brandFilters.length > 0 && !brandFilters.includes(product.brand)) return false;
                
                if (priceFilters.length > 0) {
                    const matchesPrice = priceFilters.some(filter => {
                        if (filter === 'low') return product.price < 1000;
                        if (filter === 'mid') return product.price >= 1000 && product.price <= 3000;
                        if (filter === 'high') return product.price > 3000;
                        return false;
                    });
                    if (!matchesPrice) return false;
                }
                
                return true;
            });
            
            renderProducts();
        }
        
        function sortProducts(criteria) {
            filteredProducts.sort((a, b) => {
                switch(criteria) {
                    case 'price-low': return a.price - b.price;
                    case 'price-high': return b.price - a.price;
                    case 'rating': return b.rating - a.rating;
                    case 'name': return a.name.localeCompare(b.name);
                    default: return 0;
                }
            });
            renderProducts();
        }
        
        function toggleWishlist(id) {
            const product = products.find(p => p.id === id);
            if (product) {
                product.wishlisted = !product.wishlisted;
                renderProducts();
                showMessage(product.wishlisted ? 'Added to wishlist ♥' : 'Removed from wishlist', 'success');
            }
        }
        
        function clearFilters() {
            document.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
            filteredProducts = [...products];
            renderProducts();
        }
        
        // Notes functionality
        function loadNotes() {
            try {
                const saved = localStorage.getItem('portfolioNotes');
                notes = saved ? JSON.parse(saved) : [];
            } catch (error) {
                console.error('Error loading notes:', error);
                notes = [];
            }
            renderNotes();
        }
        
        function saveNotes() {
            try {
                localStorage.setItem('portfolioNotes', JSON.stringify(notes));
                return true;
            } catch (error) {
                console.error('Error saving notes:', error);
                showMessage('Failed to save notes', 'error');
                return false;
            }
        }
        
        function renderNotes() {
            const container = document.getElementById('notesList');
            const count = document.getElementById('noteCount');
            
            count.textContent = notes.length;
            
            if (notes.length === 0) {
                container.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: #757575;">
                        <div style="font-size: 3rem; margin-bottom: 15px;">📝</div>
                        <p>No notes yet. Add your first note above!</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = notes.map((note, index) => `
                <div class="note-item">
                    <div class="note-content">
                        <div class="note-text">${escapeHtml(note.text)}</div>
                        <div class="note-date">${formatDate(note.date)}</div>
                    </div>
                    <div class="note-actions">
                        <button class="note-btn edit-btn" onclick="editNote(${index})">Edit</button>
                        <button class="note-btn delete-btn" onclick="deleteNote(${index})">Delete</button>
                    </div>
                </div>
            `).join('');
        }
        
        function addNote() {
            const input = document.getElementById('noteInput');
            const text = input.value.trim();
            
            if (!text) {
                showMessage('Please enter some text', 'error');
                return;
            }
            
            const newNote = {
                text: text,
                date: new Date().toISOString(),
                id: Date.now()
            };
            
            notes.unshift(newNote);
            
            if (saveNotes()) {
                input.value = '';
                renderNotes();
                showMessage('Note added successfully!', 'success');
            }
        }
        
        function editNote(index) {
            const newText = prompt('Edit note:', notes[index].text);
            if (newText && newText.trim()) {
                notes[index].text = newText.trim();
                notes[index].date = new Date().toISOString();
                
                if (saveNotes()) {
                    renderNotes();
                    showMessage('Note updated!', 'success');
                }
            }
        }
        
        function deleteNote(index) {
            if (confirm('Are you sure you want to delete this note?')) {
                notes.splice(index, 1);
                
                if (saveNotes()) {
                    renderNotes();
                    showMessage('Note deleted!', 'success');
                }
            }
        }
        
        function clearAllNotes() {
            if (notes.length === 0) {
                showMessage('No notes to clear', 'error');
                return;
            }
            
            if (confirm(`Delete all ${notes.length} notes? This cannot be undone.`)) {
                notes = [];
                
                if (saveNotes()) {
                    renderNotes();
                    showMessage('All notes cleared!', 'success');
                }
            }
        }
        
        // Contact form
        function submitForm(event) {
            event.preventDefault();
            
            showMessage('Thank you! Message sent successfully.', 'success', 'formMessages');
            event.target.reset();
        }
        
        // Utility functions
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
        
        function formatDate(dateString) {
            const date = new Date(dateString);
            const now = new Date();
            const diff = now - date;
            const minutes = Math.floor(diff / 60000);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);
            
            if (minutes < 1) return 'Just now';
            if (minutes < 60) return `${minutes}m ago`;
            if (hours < 24) return `${hours}h ago`;
            if (days < 7) return `${days}d ago`;
            return date.toLocaleDateString();
        }
        
        function showMessage(text, type, containerId = null) {
            const message = document.createElement('div');
            message.className = `message ${type}`;
            message.textContent = text;
            
            const container = containerId ? 
                document.getElementById(containerId) : 
                document.querySelector('.section.active');
                
            container.appendChild(message);
            
            setTimeout(() => message.remove(), 3000);
        }
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Add enter key support for notes
            const noteInput = document.getElementById('noteInput');
            if (noteInput) {
                noteInput.addEventListener('keypress', function(event) {
                    if (event.key === 'Enter') {
                        addNote();
                    }
                });
            }
            
            // Initialize data
            renderProducts();
            loadNotes();
            
            // Add some sample notes if none exist
            setTimeout(() => {
                if (notes.length === 0) {
                    notes = [
                        { text: "Complete Task 4 portfolio", date: new Date(Date.now() - 86400000).toISOString(), id: 1 },
                        { text: "Prepare for viva presentation", date: new Date(Date.now() - 3600000).toISOString(), id: 2 },
                        { text: "Review web development concepts", date: new Date().toISOString(), id: 3 }
                    ];
                    saveNotes();
                    renderNotes();
                }
            }, 1000);
        });
// --- Products ---
const products = [
    // Electronics
    {id:1,title:"Oneplus Phone",category:"electronics",price:45000,description:"Latest smartphone with high-resolution camera, long battery life, and fast performance.",img:"images/Electronics/Smartphone.jpg"},
    {id:2,title:"Laptop",category:"electronics",price:48000,description:"High performance laptop suitable for gaming, work, and programming.",img:"images/Electronics/Laptop.jpg"},
    {id:3,title:"Headphones",category:"electronics",price:999,description:"Noise-cancelling headphones for immersive audio experience.",img:"images/Electronics/Headphones.jpg"},
    {id:17,title:"Digital Camera",category:"cameras",price:35000,description:"Professional digital camera for high-quality photos.",img:"images/Electronics/Camera & Accessories/camera-1.jpg"},
    {id:18,title:"USB-C Adapter",category:"accessories",price:500,description:"Multi-port USB-C adapter for all your devices.",img:"images/Electronics/usb c adapter.jpg"},
    {id:19,title:"Portable Powerbank",category:"powerbank",price:1500,description:"High-capacity power bank to charge your devices on the go.",img:"images/electronics/Power-banks/powerbank-1.jpg"},
    {id:20,title:"External SSD",category:"storage",price:8000,description:"Fast and reliable external SSD for all your data.",img:"images/Electronics/Storage/storage-1.jpg"},
    
    // Fashion (Men's Wear - category: mens-wear)
    {id:23,title:"T-Shirt (Men's Basic)",category:"mens-wear",price:1500,description:"Comfortable cotton t-shirt available in multiple colors.",img:"images/Fashion/mens-wear/shirt with Hoddy.jpg"},
    {id:6,title:"Winter Jacket (Men's)",category:"mens-wear",price:3999,description:"Warm winter jacket made from premium materials.",img:"images/Fashion/Jacket.jpg"}, 
    {id:21,title:"Men's Casual Shirt",category:"mens-wear",price:1800,description:"A stylish and comfortable casual shirt for men.",img:"images/Fashion/mens-wear/men's casual shirt.jpg"},
    {id:38,title:"Casual Polo Shirt",category:"mens-wear",price:850,description:"Classic polo shirt for a smart-casual look.",img:"images/Fashion/mens-wear/casual polo shirt.jpg"},
    {id:39,title:"Slim Fit Chinos",category:"mens-wear",price:2200,description:"Comfortable and stylish slim-fit chino pants.",img:"images/Fashion/mens-wear/Slim Fit Chinos.jpg"},
    {id:40,title:"Leather Biker Jacket",category:"mens-wear",price:7500,description:"A durable and fashionable leather jacket perfect for all seasons.",img:"images/Fashion/mens-wear/Leather Biker Jacket.jpg"},
    {id:41,title:"Hoodie",category:"mens-wear",price:1900,description:"Soft and warm hoodie for a comfortable feel.",img:"images/Fashion/mens-wear/shirt with Hoddy.jpg"}, 
    
    // Fashion (Women's Wear - category: womens-wear)
    {id:4,title:"Casual T-Shirt (Women's)",category:"womens-wear",price:1500,description:"Comfortable cotton t-shirt available in multiple colors.",img:"images/Fashion/T-Shirt.jpg"}, 
    {id:5,title:"Denim Jeans (Women's)",category:"womens-wear",price:1299,description:"Stylish denim jeans with perfect fit.",img:"images/Fashion/Jeans.jpg"}, 
    {id:22,title:"Women's Summer Dress",category:"womens-wear",price:1500,description:"Lightweight summer dress perfect for any occasion.",img:"images/Fashion/Womens-wear/dress-1.jpg"},
    {id:56,title:"Classic Black Heels",category:"womens-wear",price:2900,description:"Elegant black stilettos perfect for evening wear.",img:"images/Fashion/Womens-wear/Classic-Black-Heels.jpg"},
    {id:57,title:"Crossbody Handbag",category:"womens-wear",price:1950,description:"Stylish leather crossbody bag with adjustable strap.",img:"images/Fashion/Womens-wear/Crossbody-Handbag.jpg"},
    {id:42,title:"Floral Sundress",category:"womens-wear",price:1800,description:"A light and airy floral dress perfect for summer days.",img:"images/Fashion/Womens-wear/dress-2.jpg"},
    {id:43,title:"High-Waste Jeans",category:"womens-wear",price:2500,description:"Trendy high-waist jeans with a flattering fit.",img:"images/Fashion/Womens-wear/dress-3.jpg"},
    {id:44,title:"Knitted Sweater",category:"womens-wear",price:2100,description:"Cozy knitted sweater for a warm and stylish look.",img:"images/Fashion/Womens-wear/dress-4.jpg"},
    {id:45,title:"Elegant Evening Gown",category:"womens-wear",price:9000,description:"Stunning evening gown for formal events and special occasions.",img:"images/Fashion/Womens-wear/dress-5.jpg"}, 
    
    // Mobile
    {id:7,title:"iPhone",category:"mobile",price:110000,description:"Latest Apple iPhone with advanced features.",img:"images/Electronics/iPhone.jpg"},
    {id:8,title:"Samsung Galaxy",category:"mobile",price:22000,description:"Latest Samsung phone with AMOLED display.",img:"images/Electronics/Samsung-Galaxy.jpg"},
    
    // Beauty
    {id:9,title:"Face Cream",category:"beauty",price:450,description:"Nourishing face cream suitable for all skin types.",img:"images/Beauty/Face-cream.jpg"},
    {id:10,title:"Lipstick",category:"beauty",price:300,description:"Matte lipstick with long-lasting color.",img:"images/Beauty/Lip-stick.jpg"},
    
    // Grocery
    {id:11,title:"Apple",category:"grocery",price:100,description:"Fresh red apples, juicy and healthy.",img:"images/grocery/apple.jpg"},
    {id:12,title:"Milk",category:"grocery",price:85,description:"Organic milk 1L for daily nutrition.",img:"images/grocery/milk.jpg"},
    {id:13,title:"Bread",category:"grocery",price:45,description:"Whole wheat bread, freshly baked.",img:"images/grocery/bread.jpg"},
    // NEW Grocery Products
    {id:46,title:"Organic Eggs (12-pack)",category:"grocery",price:180,description:"Fresh, cage-free organic eggs for your breakfast.",img:"images/grocery/eggs.jpg"},
    {id:47,title:"Whole Grain Pasta",category:"grocery",price:90,description:"Healthy whole grain pasta, perfect for a quick meal.",img:"images/grocery/pasta.jpg"},
    {id:48,title:"Cheddar Cheese Block",category:"grocery",price:250,description:"Aged cheddar cheese, great for sandwiches and recipes.",img:"images/grocery/cheese.jpg"},
    {id:49,title:"Ground Coffee",category:"grocery",price:320,description:"Rich and aromatic ground coffee for a perfect brew.",img:"images/grocery/coffee.jpg"},
    {id:50,title:"Bottled Water (1L)",category:"grocery",price:30,description:"Purified drinking water in a convenient 1-liter bottle.",img:"images/grocery/water-bottle.jpg"},

    // Furniture
    {id:14,title:"Sofa",category:"furniture",price:8500,description:"Comfortable 3-seater sofa with durable fabric.",img:"images/Furniture/Sofa.jpg"},
    {id:15,title:"Dining Table",category:"furniture",price:8500,description:"Wooden dining table that seats six people.",img:"images/Furniture/Dining-Table.jpg"},
    {id:16,title:"Chair",category:"furniture",price:1200,description:"Comfortable chair with ergonomic design.",img:"images/Furniture/Chair.jpg"},
    // NEW Furniture Products
    {id:51,title:"Coffee Table",category:"furniture",price:4500,description:"Modern coffee table with a sleek design and storage.",img:"images/Furniture/coffee-table.jpg"},
    {id:52,title:"Queen Size Bed",category:"furniture",price:18000,description:"Sturdy queen size bed frame with a minimalist style.",img:"images/Furniture/bed.jpg"},
    {id:53,title:"Bookshelf",category:"furniture",price:3000,description:"Multi-tiered bookshelf for organizing your books and decor.",img:"images/Furniture/bookshelf.jpg"},
    {id:54,title:"Office Desk",category:"furniture",price:6000,description:"Spacious and functional office desk with drawers.",img:"images/Furniture/office-desk.jpg"},
    {id:55,title:"Armchair",category:"furniture",price:5500,description:"Plush armchair with a classic design for ultimate comfort.",img:"images/Furniture/armchair.jpg"},

    // New Cameras & Accessories Products
    {id:24,title:"Canon EOS Rebel T7 DSLR Camera",category:"cameras",price:55000,description:"Entry-level DSLR camera with a high-quality lens for stunning photos and videos.",img:"images/Electronics/Camera & Accessories/camera-2.jpg"},
    {id:25,title:"GoPro HERO10 Action Camera",category:"cameras",price:40000,description:"Waterproof action camera with high-resolution video and image stabilization.",img:"images/Electronics/Camera & Accessories/Go pro.jpg"},
    {id:26,title:"Joby Gorillapod Tripod",category:"cameras",price:2500,description:"Flexible and lightweight tripod for versatile camera positioning.",img:"images/Electronics/Camera & Accessories/Tripod.jpg"},
    {id:27,title:"SanDisk Extreme Pro Memory Card",category:"cameras",price:3000,description:"High-speed memory card for capturing and storing 4K UHD videos and high-resolution photos.",img:"images/Electronics/Camera & Accessories/Sd Card.jpg"},

    // New Powerbank Products
    {id:28,title:"Anker PowerCore 20000mAh",category:"powerbank",price:3500,description:"Ultra-high capacity portable charger for multiple device charges.",img:"images/electronics/Power-banks/powerbank-2.jpg"},
    {id:29,title:"Mi Power Bank 3i 10000mAh",category:"powerbank",price:1200,description:"Fast charging power bank with dual input and output ports.",img:"images/electronics/Power-banks/powerbank-3.jpg"},
    {id:30,title:"Realme 20000mAh Power Bank",category:"powerbank",price:2000,description:"Quick charge power bank with 18W fast charging support.",img:"images/electronics/Power-banks/powerbank-4.jpg"},
    {id:31,title:"Portronics Power Bank",category:"powerbank",price:900,description:"Compact and stylish power bank with 10000mAh capacity.",img:"images/electronics/Power-banks/powerbank-5.jpg"},
    {id:32,title:"Stuffcool Powerbank 20000mAh",category:"powerbank",price:2800,description:"Durable and reliable power bank with a sleek design.",img:"images/electronics/Power-banks/powerbank-6.jpg"},
    {id:33,title:"Spigen Powerarc",category:"powerbank",price:2500,description:"Durable and reliable power bank with a sleek design.",img:"images/electronics/Power-banks/powerbank-7.jpg"},

    // New Storage Products
    {id:34,title:"Western Digital 1TB HDD",category:"storage",price:4500,description:"Reliable 1TB external hard drive for storing documents and media.",img:"images/Electronics/Storage/storage-2.jpg"},
    {id:35,title:"Seagate Portable 2TB Drive",category:"storage",price:6000,description:"High-capacity portable drive for backups and large files.",img:"images/Electronics/Storage/storage-3.jpg"},
    {id:36,title:"Samsung T7 Portable SSD",category:"storage",price:10000,description:"Blazing fast portable SSD with password protection for security.",img:"images/Electronics/Storage/storage-4.jpg"},
    {id:37,title:"Crucial X8 Portable SSD",category:"storage",price:9500,description:"Durable and high-speed portable SSD for on-the-go data transfers.",img:"images/Electronics/Storage/storage-5.jpg"},
];

let users = JSON.parse(localStorage.getItem('users')) || [];
let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// --- Carousel Globals ---
let topProductsInterval;
let topDealsInterval;

// --- DOM Elements ---
const homePage = document.getElementById("homePage");
const home1Page = document.getElementById("home1Page");
const aboutUsPage = document.getElementById("aboutUsPage");
const contactUsPage = document.getElementById("contactUsPage");
const profilePage = document.getElementById("profilePage");
const checkoutPage = document.getElementById("checkoutPage"); 
const orderConfirmationPage = document.getElementById("orderConfirmationPage"); 

const homeLink = document.getElementById("homeLink");
const categoriesLink = document.getElementById("categoriesLink");
const aboutUsLink = document.getElementById("aboutUsLink");
const contactUsLink = document.getElementById("contactUsLink");
const backToHomeBtn = document.getElementById("backToHomeBtn");

const productGallery = document.getElementById("productGallery");
const topProductsGallery = document.getElementById("topProductsGallery");
const topDealsGallery = document.getElementById("topDealsGallery");
const categoryIcons = document.querySelectorAll(".category-icon");
const subcategoryIcons = document.querySelectorAll(".subcategory-icon");
const searchInput = document.getElementById("searchInput");
const loginBtn = document.getElementById("loginBtn");
const cartBtn = document.getElementById("cartBtn");
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const productModal = document.getElementById("productModal");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const contactForm = document.getElementById("contactForm");

// Profile section DOM elements
const menuProfileName = document.getElementById("menuProfileName");
const profileEditBtn = document.getElementById("profileEditBtn");
const profileSections = document.querySelectorAll('.profile-section');
const menuItems = document.querySelectorAll('.menu-item');
const profileView = document.getElementById("profileView");
const profileEdit = document.getElementById("profileEdit");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileMobile = document.getElementById("profileMobile");
const editNameInput = document.getElementById("editName");
const editEmailInput = document.getElementById("editEmail");
const editMobileInput = document.getElementById("editMobile");
const addressFullName = document.getElementById("addressFullName");
const addressMobile = document.getElementById("addressMobile");
const addressDetails = document.getElementById("addressDetails");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const logoutBtn = document.getElementById("logoutBtn");
const profileAvatar = document.getElementById("profileAvatar");
const profileAvatarLarge = document.getElementById("profileAvatarLarge");
const profilePhotoInput = document.getElementById("profilePhotoInput");
const ordersSection = document.getElementById("ordersSection"); 

// --- ADDRESS MANAGEMENT DOM ELEMENTS ---
const addressesSection = document.getElementById("addressesSection");
const addressContainer = document.getElementById("addressContainer");
const addAddressBtn = document.getElementById("addAddressBtn");
const addressModal = document.getElementById("addressModal");
const closeAddressBtn = document.getElementById("closeAddress");
const addressModalTitle = document.getElementById("addressModalTitle");
const addressForm = document.getElementById("addressForm");
const addressIndexInput = document.getElementById("addressIndex");
const addressEditNameInput = document.getElementById("addressEditName");
const addressEditMobileInput = document.getElementById("addressEditMobile");
const addressEditPincodeInput = document.getElementById("addressEditPincode");
const addressEditAddressInput = document.getElementById("addressEditAddress");
const addressEditCityInput = document.getElementById("addressEditCity");
const addressEditStateInput = document.getElementById("addressEditState");
const isDefaultAddressInput = document.getElementById("isDefaultAddress");
// ---------------------------------------------

// --- CARD MANAGEMENT DOM ELEMENTS ---
const savedCardsSection = document.getElementById("savedCardsSection");
const cardContainer = document.getElementById("cardContainer");
const addCardBtn = document.getElementById("addCardBtn");
const cardModal = document.getElementById("cardModal");
const closeCardBtn = document.getElementById("closeCard");
const cardModalTitle = document.getElementById("cardModalTitle");
const cardForm = document.getElementById("cardForm");
const cardNumberInput = document.getElementById("cardNumber");
const cardNameInput = document.getElementById("cardName");
const cardExpiryInput = document.getElementById("cardExpiry");
const cardCVVInput = document.getElementById("cardCVV");
const isDefaultCardInput = document.getElementById("isDefaultCard");
// ---------------------------------------------

// --- NEW: WISHLIST DOM ELEMENTS ---
const wishlistContainer = document.getElementById("wishlistContainer");
// ---------------------------------------------

// --- NEW: REVIEWS DOM ELEMENTS ---
const reviewsSection = document.getElementById("reviewsSection");
const reviewsContainer = document.getElementById("reviewsContainer");
const reviewModal = document.getElementById("reviewModal");
const reviewProductName = document.getElementById("reviewProductName");
const reviewForm = document.getElementById("reviewForm");
const reviewProductIdInput = document.getElementById("reviewProductId");
const reviewOrderIdInput = document.getElementById("reviewOrderId");
const reviewRatingStars = document.getElementById("reviewRatingStars");
const selectedRatingText = document.getElementById("selectedRatingText");
const reviewTextarea = document.getElementById("reviewText");
document.getElementById("closeReviewModal").onclick = ()=> reviewModal.style.display="none";
let currentRating = 0; // Global for the rating selected in the modal
// ---------------------------------------------

// --- CHECKOUT/ORDER CONFIRMATION DOM ELEMENTS ---
const selectedAddressDiv = document.getElementById("selectedAddress");
const checkoutItemCountSpan = document.getElementById("checkoutItemCount");
const checkoutItemsContainer = document.getElementById("checkoutItemsContainer");
const priceSubtotalSpan = document.getElementById("priceSubtotal");
const priceShippingSpan = document.getElementById("priceShipping");
const priceDiscountSpan = document.getElementById("priceDiscount");
const priceTotalSpan = document.getElementById("priceTotal");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const confirmationOrderSummary = document.getElementById("confirmationOrderSummary");
const confirmationTotalSpan = document.getElementById("confirmationTotal");
const confirmationDeliveryAddressDiv = document.getElementById("confirmationDeliveryAddress");
const orderIdDisplay = document.getElementById("orderIdDisplay");
const changeAddressLink = document.getElementById("changeAddressLink");
const addressLinkFromCheckout = document.getElementById("addressLinkFromCheckout");
// ---------------------------------------------

const addToCartBtn = document.getElementById("addToCartBtn");
const buyNowBtn = document.getElementById("buyNowBtn"); // NEW
const addToWishlistBtn = document.getElementById("addToWishlistBtn"); // NEW
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
let selectedProduct = null;
const aboutUsLinkFooter = document.getElementById("aboutUsLinkFooter");
const contactUsLinkFooter = document.getElementById("contactUsLinkFooter");


// --- Close Buttons ---
document.getElementById("closeLogin").onclick = ()=> loginModal.style.display="none";
document.getElementById("closeSignup").onclick = ()=> signupModal.style.display="none";
document.getElementById("closeProduct").onclick = ()=> productModal.style.display="none";
document.getElementById("closeCart").onclick = ()=> cartModal.style.display="none";
document.getElementById("closeAddress").onclick = ()=> addressModal.style.display="none"; 
document.getElementById("closeCard").onclick = ()=> cardModal.style.display="none"; 

document.getElementById("showSignup").onclick = ()=>{ 
    loginModal.style.display="none"; 
    signupModal.style.display="block"; 
};
document.getElementById("showLogin").onclick = ()=>{ 
    signupModal.style.display="none"; 
    loginModal.style.display="block"; 
};

// --- Navigation ---
function showPage(pageToShow) {
    homePage.style.display = "none";
    home1Page.style.display = "none";
    aboutUsPage.style.display = "none";
    contactUsPage.style.display = "none";
    profilePage.style.display = "none";
    checkoutPage.style.display = "none";
    orderConfirmationPage.style.display = "none";


    // Stop existing carousels before switching pages
    clearInterval(topProductsInterval);
    clearInterval(topDealsInterval);

    pageToShow.style.display = "flex";

    if (pageToShow.id === "home1Page") {
        document.querySelector('.sidebar').style.display = 'none';
        document.querySelector('.main-container').style.flexDirection = 'column';
        renderHome1Products(); // Re-render to restart the carousel
    } else if (pageToShow.id === "homePage") {
        document.querySelector('.sidebar').style.display = 'block';
        document.querySelector('.main-container').style.flexDirection = 'row';
        renderProducts("all");
        hideAllSubcategories();
    } else if (pageToShow.id === "checkoutPage") {
        document.querySelector('.sidebar').style.display = 'none';
        document.querySelector('.main-container').style.flexDirection = 'column';
        renderCheckoutPage();
    }
}

homeLink.onclick = (e) => {
    e.preventDefault();
    showPage(home1Page);
};

categoriesLink.onclick = (e) => {
    e.preventDefault();
    showPage(homePage); 
};

aboutUsLink.onclick = (e) => {
    e.preventDefault();
    showPage(aboutUsPage);
};

contactUsLink.onclick = (e) => {
    e.preventDefault();
    showPage(contactUsPage);
};

aboutUsLinkFooter.onclick = (e) => {
    e.preventDefault();
    showPage(aboutUsPage);
};

contactUsLinkFooter.onclick = (e) => {
    e.preventDefault();
    showPage(contactUsPage);
};

backToHomeBtn.onclick = (e) => {
    e.preventDefault();
    showPage(home1Page);
};

// --- Local Storage Functions ---
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

function saveLoggedInUser() {
    localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// --- User Management ---
loginBtn.onclick = () => {
    if (loggedInUser) {
        // Already logged in, go to profile page
        showPage(profilePage);
        showProfileSection('myProfile');
    } else {
        // Not logged in, show login modal
        loginModal.style.display = "block";
    }
};

loginForm.onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    
    if (loginUser(email, password)) {
        loginModal.style.display = "none";
        // New: Check for address after successful login
        handlePostLoginFlow();
    }
};

signupForm.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    
    if (users.find(u => u.email === email)) {
        alert("Email already registered.");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password,
        mobile: '',
        photo: 'https://placehold.co/150x150/ff6b6b/ffffff?text=U',
        cart: [],
        addresses: [], // Initialize addresses
        cards: [], // Initialize cards
        orders: [], // Initialize orders
        wishlist: [], // NEW: Initialize wishlist
        reviews: [] // NEW: Initialize reviews
    };
    users.push(newUser);
    saveUsers();
    
    // Auto-login the new user
    loggedInUser = newUser;
    saveLoggedInUser();

    signupModal.style.display = "none";
    updateLoginButton();
    alert("Account created successfully! You are now logged in.");
    // New: Handle post sign-up flow
    handlePostLoginFlow();
};

function loginUser(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        loggedInUser = user;
        // Ensure arrays exist and initialize any new ones
        if (!loggedInUser.addresses) {
            loggedInUser.addresses = []; 
        }
        if (!loggedInUser.cards) { 
            loggedInUser.cards = []; 
        }
        if (!loggedInUser.orders) { 
            loggedInUser.orders = [];
        }
        if (!loggedInUser.wishlist) { // NEW
            loggedInUser.wishlist = [];
        }
        if (!loggedInUser.reviews) { // NEW
            loggedInUser.reviews = [];
        }

        saveLoggedInUser();
        updateLoginButton();
        alert("Login successful!");
        return true;
    } else {
        alert("Invalid email or password.");
        return false;
    }
}

// Handles the navigation flow after login/signup
function handlePostLoginFlow() {
    /* ORIGINAL LOGIC:
    if (loggedInUser.addresses.length === 0) {
        // User has no addresses, show the address modal immediately
        showPage(home1Page);
        openAddressModal(-1);
    } else {
        // User has addresses, go straight to the homepage
        showPage(home1Page);
    }
    */
    // MODIFIED LOGIC: Always go to home page
    showPage(home1Page);
}

// --- Profile Page Functions ---
menuItems.forEach(item => {
    item.onclick = function() {
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        showProfileSection(this.dataset.section);
    };
});

function showProfileSection(sectionId) {
    profileSections.forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(sectionId + 'Section').style.display = 'block';

    // Additional logic for specific sections
    if (sectionId === 'myProfile') {
        updateProfileInfo();
        profileView.style.display = 'block';
        profileEdit.style.display = 'none';
    } else if (sectionId === 'addresses') {
        renderAddresses(); 
    } else if (sectionId === 'savedCards') { 
        renderCards();
    } else if (sectionId === 'orders') { 
        renderOrders();
    } else if (sectionId === 'wishlist') { // NEW
        renderWishlist();
    } else if (sectionId === 'reviews') { // NEW
        renderReviews();
    }
}

function updateProfileInfo() {
    if (!loggedInUser) return;
    
    menuProfileName.innerText = loggedInUser.name.split(' ')[0];
    profileName.innerText = loggedInUser.name;
    profileEmail.innerText = loggedInUser.email;
    profileMobile.innerText = loggedInUser.mobile || 'Add Mobile Number';
    
    profileAvatar.src = loggedInUser.photo || 'https://placehold.co/60x60/ff6b6b/ffffff?text=U';
    profileAvatarLarge.src = loggedInUser.photo || 'https://placehold.co/150x150/ff6b6b/ffffff?text=U';
    
    // Set edit form values
    editNameInput.value = loggedInUser.name;
    editEmailInput.value = loggedInUser.email;
    editMobileInput.value = loggedInUser.mobile;
}

profileEditBtn.onclick = () => {
    if (profileView.style.display !== 'none') {
        // Switch to edit mode
        profileView.style.display = 'none';
        profileEdit.style.display = 'block';
        profileEditBtn.innerText = "CANCEL";
    } else {
        // Switch back to view mode
        profileView.style.display = 'block';
        profileEdit.style.display = 'none';
        profileEditBtn.innerText = "EDIT";
    }
};

// Save edited profile
saveProfileBtn.onclick = () => {
    loggedInUser.name = editNameInput.value;
    loggedInUser.mobile = editMobileInput.value;
    
    // Update the address in the user's data object (Assuming only first address if exists)
    if (loggedInUser.addresses && loggedInUser.addresses.length > 0) {
        // We shouldn't assume the first address, but rather the default one
        const defaultAddress = loggedInUser.addresses.find(addr => addr.isDefault);
        if (defaultAddress) {
            defaultAddress.fullName = loggedInUser.name;
            defaultAddress.mobile = loggedInUser.mobile;
        }
    }
    
    saveUsers();
    saveLoggedInUser();
    // Switch back to view mode and show updated details
    showProfileSection('myProfile');
    profileEditBtn.innerText = "EDIT";
    alert("Profile updated successfully!");
};

// Event listener for profile photo upload
profilePhotoInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            // Update photo in the user's data and on the page
            loggedInUser.photo = e.target.result;
            saveUsers();
            saveLoggedInUser();
            updateProfileInfo();
            alert("Profile photo updated!");
        };
        reader.readAsDataURL(file);
    }
});

// Logout
logoutBtn.onclick = ()=> {
    loggedInUser = null;
    localStorage.removeItem('loggedInUser');
    showPage(home1Page);
    updateLoginButton();
    alert("Logged out");
}

// Update login button text
function updateLoginButton() {
    if (loggedInUser) {
        loginBtn.innerText = "Profile";
        loginBtn.classList.add('profile-active');
    } else {
        loginBtn.innerText = "Login";
        loginBtn.classList.remove('profile-active');
    }
}

// --- ORDER HISTORY FUNCTIONS ---

function renderOrders() {
    if (!loggedInUser || !ordersSection) return;

    // Target the area *below* the header for dynamic content
    let ordersContainer = ordersSection.querySelector('.orders-list-container');
    if (!ordersContainer) {
        ordersContainer = document.createElement('div');
        ordersContainer.className = 'orders-list-container';
        ordersSection.appendChild(ordersContainer);
    }
    ordersContainer.innerHTML = '';
    
    const placeholder = ordersSection.querySelector('.section-placeholder');
    if (placeholder) {
        placeholder.style.display = 'none';
    }


    if (!loggedInUser.orders || loggedInUser.orders.length === 0) {
        if (placeholder) {
            placeholder.style.display = 'block';
        } else {
            ordersContainer.innerHTML = `
                <div class="section-placeholder">
                    <i class="fas fa-box-open"></i>
                    <p>You have not placed any orders yet.</p>
                </div>
            `;
        }
        return;
    }
    
    if (placeholder) placeholder.remove(); // Remove placeholder if orders exist

    // Sort orders by date/time, newest first (assuming 'date' is a timestamp or comparable string)
    const sortedOrders = [...loggedInUser.orders].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedOrders.forEach((order) => {
        const orderDate = new Date(order.date).toLocaleDateString();
        const firstItemTitle = order.items[0].title;
        const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);

        const orderCard = document.createElement('div');
        orderCard.className = 'checkout-card'; 
        orderCard.style.marginBottom = '20px';
        
        const itemsListHTML = order.items.map(item => {
            const product = products.find(p => p.id === item.id);
            const isReviewed = loggedInUser.reviews.some(r => r.orderId === order.orderId && r.productId === item.id);
            const buttonText = isReviewed ? 'Reviewed' : 'Rate & Review';
            const buttonClass = isReviewed ? 'review-rating-btn reviewed' : 'review-rating-btn';
            
            return `
                <div class="order-card-item-details">
                    <img src="${product ? product.img : 'https://placehold.co/40x40'}" alt="${item.title}">
                    <span style="flex-grow:1;">${item.title} (x${item.quantity})</span>
                    <button class="${buttonClass}" 
                        data-product-id="${item.id}" 
                        data-order-id="${order.orderId}">
                        ${buttonText}
                    </button>
                </div>
            `;
        }).join('');

        orderCard.innerHTML = `
            <div class="checkout-header">
                <h3 style="margin-bottom:0;"><i class="fas fa-shopping-bag"></i> Order ID: ${order.orderId}</h3>
                <span style="font-size:0.9rem; color:#888;">Placed on: ${orderDate}</span>
            </div>
            
            <p style="margin-bottom:5px;"><strong>Status: Delivered</strong> (Est. Delivery: 2-5 Days)</p>
            <p style="margin-bottom:5px;">Total Amount: <strong style="color:#ff6b6b;">${order.finalTotal}</strong></p>
            <p style="margin-bottom:5px;">Items: ${totalItems} (${firstItemTitle} and ${totalItems - 1} more...)</p>

            <div class="order-items-list">
                ${itemsListHTML}
            </div>
        `;
        ordersContainer.appendChild(orderCard);
    });

    document.querySelectorAll('.review-rating-btn:not(.reviewed)').forEach(button => {
        button.onclick = (e) => {
            const productId = parseInt(e.target.dataset.productId);
            const orderId = e.target.dataset.orderId;
            openReviewModal(productId, orderId);
        };
    });
}

// --- REVIEWS & RATINGS FUNCTIONS ---
function openReviewModal(productId, orderId) {
    if (!loggedInUser) return;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentRating = 0; // Reset rating
    reviewForm.reset(); // Clear form
    reviewProductName.innerText = product.title;
    reviewProductIdInput.value = productId;
    reviewOrderIdInput.value = orderId;
    selectedRatingText.innerText = '0/5 Stars';
    
    // Reset stars
    reviewRatingStars.querySelectorAll('i').forEach(star => {
        star.classList.remove('fas', 'rated');
        star.classList.add('far');
    });

    reviewModal.style.display = 'block';
}

reviewRatingStars.querySelectorAll('i').forEach(star => {
    star.addEventListener('click', (e) => {
        currentRating = parseInt(e.target.dataset.rating);
        selectedRatingText.innerText = `${currentRating}/5 Stars`;
        
        // Update star visuals
        reviewRatingStars.querySelectorAll('i').forEach(s => {
            const ratingValue = parseInt(s.dataset.rating);
            if (ratingValue <= currentRating) {
                s.classList.add('fas', 'rated');
                s.classList.remove('far');
            } else {
                s.classList.add('far');
                s.classList.remove('fas', 'rated');
            }
        });
    });
});

reviewForm.onsubmit = (e) => {
    e.preventDefault();
    if (currentRating === 0) {
        alert("Please select a rating (1-5 stars) before submitting.");
        return;
    }

    const productId = parseInt(reviewProductIdInput.value);
    const orderId = reviewOrderIdInput.value;
    const reviewText = reviewTextarea.value;
    const product = products.find(p => p.id === productId);

    const newReview = {
        productId: productId,
        orderId: orderId,
        productTitle: product.title,
        rating: currentRating,
        reviewText: reviewText,
        date: new Date().toISOString()
    };

    loggedInUser.reviews.push(newReview);
    saveUsers();
    saveLoggedInUser();

    reviewModal.style.display = 'none';
    alert("Review submitted successfully! Thank you for your feedback.");
    
    // Re-render orders/reviews section
    if (ordersSection.style.display !== 'none') {
        renderOrders();
    }
    if (reviewsSection.style.display !== 'none') {
        renderReviews();
    }
};

function renderReviews() {
    if (!loggedInUser || !reviewsContainer) return;

    reviewsContainer.innerHTML = ''; 
    const placeholder = reviewsSection.querySelector('.section-placeholder');
    if (placeholder) placeholder.style.display = 'none';


    if (!loggedInUser.reviews || loggedInUser.reviews.length === 0) {
        if (placeholder) {
            placeholder.style.display = 'block';
        } else {
            reviewsContainer.innerHTML = `
                <div class="section-placeholder">
                    <i class="fas fa-star"></i>
                    <p>You have not reviewed any products yet.</p>
                </div>
            `;
        }
        return;
    }
    
    if (placeholder) placeholder.remove(); // Remove placeholder if reviews exist

    const sortedReviews = [...loggedInUser.reviews].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedReviews.forEach(review => {
        const product = products.find(p => p.id === review.productId);
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
        const stars = Array(5).fill(0).map((_, i) => 
            `<i class="${i < review.rating ? 'fas' : 'far'} fa-star"></i>`
        ).join('');

        reviewCard.innerHTML = `
            <p class="product-title">${review.productTitle}</p>
            <div class="rating-display">${stars}</div>
            <p>"${review.reviewText}"</p>
            <p class="review-date">Reviewed on: ${new Date(review.date).toLocaleDateString()} (Order: ${review.orderId})</p>
        `;
        reviewsContainer.appendChild(reviewCard);
    });
}

// --- WISHLIST FUNCTIONS ---
function renderWishlist() {
    if (!loggedInUser || !wishlistContainer) return;
    
    wishlistContainer.innerHTML = '';
    const placeholder = wishlistSection.querySelector('.section-placeholder');
    if (placeholder) placeholder.style.display = 'none';

    if (loggedInUser.wishlist.length === 0) {
        if (placeholder) {
            placeholder.style.display = 'block';
        } else {
            wishlistContainer.innerHTML = `
                <div class="section-placeholder">
                    <i class="fas fa-heart"></i>
                    <p>Your wishlist is currently empty.</p>
                </div>
            `;
        }
        return;
    }
    
    if (placeholder) placeholder.remove(); // Remove placeholder if items exist

    loggedInUser.wishlist.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (product) {
            renderProductCard(product, wishlistContainer);
        }
    });
}

function toggleWishlist(productId) {
    if (!loggedInUser) {
        alert("Please log in to add items to your wishlist.");
        loginModal.style.display = "block";
        return;
    }
    
    const id = parseInt(productId);
    const index = loggedInUser.wishlist.indexOf(id);
    const button = document.getElementById("addToWishlistBtn");

    if (index === -1) {
        loggedInUser.wishlist.push(id);
        button.innerHTML = '<i class="fas fa-heart"></i> Added to Wishlist';
        alert("Product added to wishlist!");
    } else {
        loggedInUser.wishlist.splice(index, 1);
        button.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
        alert("Product removed from wishlist!");
    }
    
    saveUsers();
    saveLoggedInUser();
    
    // Update the heart icon on the product modal
    updateWishlistButtonState(id);
    
    // Re-render wishlist section if visible
    if (wishlistSection.style.display !== 'none') {
        renderWishlist();
    }
    
    // Re-render product galleries to update heart icons
    renderProducts(document.querySelector('.product-card')?.parentElement?.id === 'productGallery' ? 'all' : undefined);
    renderHome1Products();
}

function updateWishlistButtonState(productId) {
    const button = document.getElementById("addToWishlistBtn");
    const isWished = loggedInUser && loggedInUser.wishlist.includes(productId);
    
    if (button) {
        if (isWished) {
            button.innerHTML = '<i class="fas fa-heart"></i> Added to Wishlist';
            button.classList.add('active');
        } else {
            button.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
            button.classList.remove('active');
        }
    }
}
// ---------------------------------------------


// --- ADDRESS MANAGEMENT FUNCTIONS ---

function getFormattedAddress(address) {
    if (!address) return null;
    return `
        <p><strong>${address.fullName}</strong> (${address.mobile})</p>
        <p>${address.address},</p>
        <p>${address.city}, ${address.state} - ${address.pincode}</p>
    `;
}

function getDefaultAddress() {
    return loggedInUser && loggedInUser.addresses ? loggedInUser.addresses.find(addr => addr.isDefault) : null;
}

function renderAddresses() {
    if (!loggedInUser || !addressContainer) return;

    addressContainer.innerHTML = ''; // Clear previous addresses

    const placeholder = addressesSection.querySelector('.section-placeholder');
    if (placeholder) placeholder.style.display = 'none';

    if (loggedInUser.addresses.length === 0) {
        if (placeholder) {
            placeholder.style.display = 'block';
        } else {
             addressContainer.innerHTML = `
                <div class="section-placeholder">
                    <i class="fas fa-map-marker-alt"></i>
                    <p>You haven't added any addresses yet.</p>
                </div>
            `;
        }
        return;
    }
    
    if (placeholder) placeholder.remove(); // Remove placeholder if addresses exist


    loggedInUser.addresses.forEach((address, index) => {
        const addressCard = document.createElement('div');
        addressCard.className = 'address-card';
        addressCard.innerHTML = `
            <p class="address-card-name">${address.fullName} ${address.isDefault ? '<span class="default-tag">(Default)</span>' : ''}</p>
            <p>${address.address}, ${address.city}, ${address.state} - ${address.pincode}</p>
            <p>Mobile: ${address.mobile}</p>
            <div class="address-actions">
                <button class="edit-address-btn action-btn" data-index="${index}">EDIT</button>
                <button class="delete-address-btn secondary-btn" data-index="${index}">DELETE</button>
                ${!address.isDefault ? `<button class="action-btn set-default-btn" data-index="${index}">SET DEFAULT</button>` : ''}
            </div>
        `;
        addressContainer.appendChild(addressCard);
    });

    // Attach event listeners for EDIT, DELETE, and SET DEFAULT (New button)
    document.querySelectorAll('.edit-address-btn').forEach(button => {
        button.onclick = (e) => openAddressModal(parseInt(e.target.dataset.index));
    });
    document.querySelectorAll('.delete-address-btn').forEach(button => {
        button.onclick = (e) => deleteAddress(parseInt(e.target.dataset.index));
    });
    // New: Set Default logic for the profile page
    document.querySelectorAll('.set-default-btn').forEach(button => {
        button.onclick = (e) => setDefaultAddress(parseInt(e.target.dataset.index));
    });
}

function setDefaultAddress(index) {
    if (!loggedInUser || index === undefined || index < 0) return;

    loggedInUser.addresses.forEach((addr, i) => {
        addr.isDefault = (i === index);
    });
    
    saveUsers();
    saveLoggedInUser();
    renderAddresses();
    alert("Default address updated!");
}


function openAddressModal(index = -1) {
    if (!loggedInUser) return;

    addressForm.reset(); // Clear form
    isDefaultAddressInput.disabled = false; // Enable by default

    if (index === -1) {
        // Add new address
        addressModalTitle.innerText = "Add New Address";
        addressIndexInput.value = -1;
        // If it's the first address, it must be the default
        isDefaultAddressInput.checked = loggedInUser.addresses.length === 0; 
        if (loggedInUser.addresses.length === 0) {
            isDefaultAddressInput.disabled = true; // Cannot uncheck the first address
        }
    } else {
        // Edit existing address
        addressModalTitle.innerText = "Edit Address";
        const address = loggedInUser.addresses[index];
        addressIndexInput.value = index;
        addressEditNameInput.value = address.fullName;
        addressEditMobileInput.value = address.mobile;
        addressEditPincodeInput.value = address.pincode;
        addressEditAddressInput.value = address.address;
        addressEditCityInput.value = address.city;
        addressEditStateInput.value = address.state;
        isDefaultAddressInput.checked = address.isDefault;
        if (address.isDefault) {
            isDefaultAddressInput.disabled = true; // Cannot uncheck the current default address
        }
    }
    
    addressModal.style.display = 'block';
}

function deleteAddress(index) {
    if (!loggedInUser || index === undefined || index < 0) return;
    
    if (confirm("Are you sure you want to delete this address?")) {
        const wasDefault = loggedInUser.addresses[index].isDefault;
        loggedInUser.addresses.splice(index, 1);
        
        // If the deleted address was the default one, set a new default
        if (wasDefault && loggedInUser.addresses.length > 0) {
            loggedInUser.addresses[0].isDefault = true;
        }

        saveUsers();
        saveLoggedInUser();
        renderAddresses();
        alert("Address deleted successfully!");
    }
}

// Event listener for 'ADD NEW ADDRESS' button
if (addAddressBtn) {
    addAddressBtn.onclick = () => openAddressModal(-1);
}


// Event listener for address form submission
addressForm.onsubmit = (e) => {
    e.preventDefault();

    const index = parseInt(addressIndexInput.value);
    let newAddress = {
        fullName: addressEditNameInput.value,
        mobile: addressEditMobileInput.value,
        pincode: addressEditPincodeInput.value,
        address: addressEditAddressInput.value,
        city: addressEditCityInput.value,
        state: addressEditStateInput.value,
        isDefault: isDefaultAddressInput.checked
    };

    // If the address was the only one, ensure it's set to default regardless of checkbox state
    if (loggedInUser.addresses.length === 0 || (index !== -1 && loggedInUser.addresses.length === 1 && newAddress.isDefault)) {
        newAddress.isDefault = true;
    } 
    // Handle default setting logic: if new address is default, uncheck others
    else if (newAddress.isDefault) {
        loggedInUser.addresses.forEach(addr => addr.isDefault = false);
    }
    // If the address being edited/added is NOT default, but no others are, make it default.
    else if (!loggedInUser.addresses.some(addr => addr.isDefault) && loggedInUser.addresses.length > 0) {
        // Re-apply default status to the first address if the one being edited/added is explicitly unchecked
        if (index === -1) {
             // If adding a new non-default address and no other default exists, don't force it here, 
             // but let the final check below handle it.
        } else if (loggedInUser.addresses.length > 0) {
            // If editing and removing default status, set the first address as default
            loggedInUser.addresses[0].isDefault = true;
        }
    }


    if (index === -1) {
        // Add new address
        loggedInUser.addresses.push(newAddress);
        alert("Address added successfully!");
    } else {
        // Edit existing address
        loggedInUser.addresses[index] = newAddress;
        alert("Address updated successfully!");
    }
    
    // Final check to ensure at least one is default if any exist
    if (!loggedInUser.addresses.some(addr => addr.isDefault) && loggedInUser.addresses.length > 0) {
        loggedInUser.addresses[0].isDefault = true;
    }
    
    saveUsers();
    saveLoggedInUser();
    renderAddresses();
    addressModal.style.display = 'none';
};

// --- CARD MANAGEMENT FUNCTIONS ---

function renderCards() {
    if (!loggedInUser || !cardContainer) return;

    cardContainer.innerHTML = ''; 
    const placeholder = savedCardsSection.querySelector('.section-placeholder');
    if (placeholder) placeholder.style.display = 'none';

    if (loggedInUser.cards.length === 0) {
        if (placeholder) {
            placeholder.style.display = 'block';
        } else {
            cardContainer.innerHTML = `
                <div class="section-placeholder">
                    <i class="fas fa-credit-card"></i>
                    <p>You have no saved payment methods.</p>
                </div>
            `;
        }
        return;
    }
    
    if (placeholder) placeholder.remove(); // Remove placeholder if cards exist
    
    // Function to mask card number except for the last 4 digits
    const maskCardNumber = (number) => {
        return '**** **** **** ' + number.slice(-4);
    };

    loggedInUser.cards.forEach((card, index) => {
        const cardCard = document.createElement('div');
        cardCard.className = 'card-card';
        cardCard.innerHTML = `
            <div class="card-header">
                <span class="card-type">${card.cardType} Card</span>
                ${card.isDefault ? '<span class="default-tag">DEFAULT</span>' : ''}
            </div>
            <p class="card-number">${maskCardNumber(card.cardNumber)}</p>
            <p class="card-expiry">Expires: ${card.cardExpiry}</p>
            <p class="card-name">${card.cardName}</p>
            <div class="card-actions">
                ${!card.isDefault ? `<button class="action-btn set-default-card-btn" data-index="${index}">SET DEFAULT</button>` : ''}
                <button class="delete-card-btn" data-index="${index}">DELETE</button>
            </div>
        `;
        cardContainer.appendChild(cardCard);
    });

    // Attach event listeners for DELETE and SET DEFAULT
    document.querySelectorAll('.delete-card-btn').forEach(button => {
        button.onclick = (e) => deleteCard(parseInt(e.target.dataset.index));
    });
    document.querySelectorAll('.set-default-card-btn').forEach(button => {
        button.onclick = (e) => setDefaultCard(parseInt(e.target.dataset.index));
    });
}

// Event listener for 'ADD NEW CARD' button
if (addCardBtn) {
    addCardBtn.onclick = () => openCardModal();
}

function openCardModal() {
    if (!loggedInUser) return;
    
    cardForm.reset(); // Clear form
    cardModalTitle.innerText = "Add New Card";
    isDefaultCardInput.disabled = false;

    // If it's the first card, it must be the default
    isDefaultCardInput.checked = loggedInUser.cards.length === 0;
    if (loggedInUser.cards.length === 0) {
        isDefaultCardInput.disabled = true; // Cannot uncheck the first card
    }
    
    cardModal.style.display = 'block';
}

function deleteCard(index) {
    if (!loggedInUser || index === undefined || index < 0) return;
    
    if (confirm("Are you sure you want to delete this saved card?")) {
        const wasDefault = loggedInUser.cards[index].isDefault;
        loggedInUser.cards.splice(index, 1);
        
        // If the deleted card was the default one, set a new default
        if (wasDefault && loggedInUser.cards.length > 0) {
            loggedInUser.cards[0].isDefault = true;
        }

        saveUsers();
        saveLoggedInUser();
        renderCards();
        alert("Card deleted successfully!");
    }
}

function setDefaultCard(index) {
    if (!loggedInUser || index === undefined || index < 0) return;

    loggedInUser.cards.forEach((card, i) => {
        card.isDefault = (i === index);
    });
    
    saveUsers();
    saveLoggedInUser();
    renderCards();
    alert("Default card updated!");
}

// Event listener for card form submission
cardForm.onsubmit = (e) => {
    e.preventDefault();

    // Simple Card Validation (e.g., length checks)
    if (cardNumberInput.value.replace(/\s/g, '').length < 13 || cardNumberInput.value.replace(/\s/g, '').length > 19) {
        alert("Please enter a valid card number.");
        return;
    }
    if (!/^\d{2}\/\d{2}$/.test(cardExpiryInput.value)) {
        alert("Please enter expiry date in MM/YY format.");
        return;
    }
    if (cardCVVInput.value.length !== 3) {
        alert("Please enter a valid 3-digit CVV.");
        return;
    }

    const cardType = document.querySelector('input[name="cardType"]:checked');
    if (!cardType) {
        alert("Please select a card type (Credit or Debit).");
        return;
    }

    let newCard = {
        cardType: cardType.value,
        cardNumber: cardNumberInput.value.replace(/\s/g, ''), // Save without spaces
        cardName: cardNameInput.value,
        cardExpiry: cardExpiryInput.value,
        cardCVV: cardCVVInput.value, // In real world, this would not be saved!
        isDefault: isDefaultCardInput.checked
    };

    // Handle default setting logic: if new card is default, uncheck others
    if (newCard.isDefault) {
        loggedInUser.cards.forEach(card => card.isDefault = false);
    }
    // If it's the first card, force it to be the default
    else if (loggedInUser.cards.length === 0) {
        newCard.isDefault = true;
    }

    loggedInUser.cards.push(newCard);
    
    // Final check to ensure at least one is default if any exist
    if (!loggedInUser.cards.some(card => card.isDefault) && loggedInUser.cards.length > 0) {
        loggedInUser.cards[0].isDefault = true;
    }

    saveUsers();
    saveLoggedInUser();
    renderCards();
    cardModal.style.display = 'none';
    alert("Card saved successfully!");
};

// Masking and formatting input (for professional look)
cardNumberInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || '';
    e.target.value = formattedValue;
});

cardExpiryInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});


// --- Other Functions (Product Rendering, Cart, etc.) ---
function renderProductCard(product, targetElement) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id);
    
    const isWished = loggedInUser && loggedInUser.wishlist.includes(product.id);
    const wishlistClass = isWished ? 'fas active' : 'far';
    
    card.innerHTML = `
        <i class="${wishlistClass} fa-heart wishlist-icon" data-id="${product.id}"></i>
        <img src="${product.img}" alt="${product.title}">
        <h4>${product.title}</h4>
        <p>₹${product.price.toLocaleString()}</p>
    `;
    
    // Event listener for opening modal
    card.querySelector('img').onclick = () => openProductModal(product.id);
    card.querySelector('h4').onclick = () => openProductModal(product.id);
    card.querySelector('p').onclick = () => openProductModal(product.id);

    // Event listener for wishlist icon
    card.querySelector('.wishlist-icon').onclick = (e) => {
        e.stopPropagation(); // Prevent modal from opening
        toggleWishlist(product.id);
    };
    
    targetElement.appendChild(card);
}

function renderProducts(filterCategory = "all") {
    let filteredProducts = products;
    
    if (filterCategory !== "all") {
        // UPDATED LOGIC: Include products with an exact match OR products 
        // whose category starts with the filterCategory (for parent/sub-category grouping)
        filteredProducts = products.filter(p => {
            // Check for exact match (e.g., 'mobile', 'grocery', or subcategories like 'mens-wear')
            if (p.category === filterCategory) {
                return true;
            }
            // Check if the product belongs to a subcategory of the main filterCategory 
            // (e.g., filterCategory='electronics' should include p.category='cameras')
            // Special handling for 'fashion' is not needed here as it's handled in categoryIcons.onclick
            if (filterCategory === 'electronics' && ['cameras', 'powerbank', 'storage'].includes(p.category)) {
                return true;
            }
            if (filterCategory === 'fashion' && ['mens-wear', 'womens-wear'].includes(p.category)) {
                 return true;
            }
            // Add other parent categories here if needed
            
            return false;
        });
    }

    productGallery.innerHTML = '';
    filteredProducts.forEach(product => renderProductCard(product, productGallery));
    
    // Fallback message for empty filter results
    if (filteredProducts.length === 0 && filterCategory !== 'fashion') {
        productGallery.innerHTML = '<div style="flex:1; text-align:center; padding:50px;">No products found in this category.</div>';
    }
}

function renderHome1Products() {
    // Top Products (e.g., first 8)
    const topProds = products.slice(0, 8);
    topProductsGallery.innerHTML = '';
    topProds.forEach(product => renderProductCard(product, topProductsGallery));

    // Top Deals (e.g., a different selection)
    const topDeals = products.slice(8, 16);
    topDealsGallery.innerHTML = '';
    topDeals.forEach(product => renderProductCard(product, topDealsGallery));
}

function openProductModal(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (!selectedProduct) return;

    modalImg.src = selectedProduct.img;
    modalTitle.innerText = selectedProduct.title;
    modalDescription.innerText = selectedProduct.description;
    modalPrice.innerText = `₹${selectedProduct.price.toLocaleString()}`;
    addToCartBtn.setAttribute('data-id', productId);
    buyNowBtn.setAttribute('data-id', productId); // NEW
    addToWishlistBtn.setAttribute('data-id', productId); // NEW
    
    updateWishlistButtonState(productId); // NEW

    productModal.style.display = "block";
}

// Add to Cart from Modal
addToCartBtn.onclick = (e) => {
    const productId = parseInt(e.target.dataset.id);
    const product = products.find(p => p.id === productId);
    
    if (product) {
        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity++;
        } else {
            cart.push({...product, quantity: 1});
        }
        saveCart();
        updateCartCount();
        alert(`${product.title} added to cart!`);
    }
    productModal.style.display = "none";
};

// NEW: Buy Now logic
buyNowBtn.onclick = (e) => {
    const productId = parseInt(e.target.dataset.id);
    const product = products.find(p => p.id === productId);

    if (!loggedInUser) {
        alert("Please login to use 'Buy Now'.");
        productModal.style.display = "none";
        loginModal.style.display = "block";
        return;
    }
    
    if (!product) return;

    // Temporarily replace cart with the single item for checkout flow
    const originalCart = [...cart]; 
    cart = [{...product, quantity: 1}];
    saveCart();
    
    // Check for address before proceeding
    const defaultAddress = getDefaultAddress();
    if (!defaultAddress) {
        alert("Please set a default address in your profile before checking out.");
        cart = originalCart; // Restore original cart
        saveCart();
        updateCartCount();
        productModal.style.display = "none";
        showPage(profilePage);
        showProfileSection('addresses');
        return;
    }

    productModal.style.display = "none";
    
    // Navigate to checkout page. The cart will be correctly loaded from the temporary cart.
    showPage(checkoutPage);
    
    // IMPORTANT: A flag/mechanism is needed here to clear the cart *only after* order placement
    // or restore the original cart if the user navigates away from checkout.
    // For this simple implementation, the existing checkout will handle it.
    // The Place Order function will clear the *current* cart, which is correct for this flow.
    // If the user abandons checkout, the next cart open/home page render will use the temporary one.
    // A robust app would use a temporary 'buyNowItem' storage instead of replacing 'cart'.
    // For simplicity, we stick to cart replacement and assume the user completes the flow.
};

// NEW: Add to Wishlist from Modal
addToWishlistBtn.onclick = (e) => {
    const productId = parseInt(e.target.dataset.id);
    toggleWishlist(productId);
};


cartBtn.onclick = () => {
    renderCart();
    cartModal.style.display = "block";
};

// Checkout button logic
checkoutBtn.onclick = () => {
    if (!loggedInUser) {
        alert("Please login to proceed to checkout.");
        cartModal.style.display = "none";
        loginModal.style.display = "block";
        return;
    }
    
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items before checking out.");
        return;
    }

    const defaultAddress = getDefaultAddress();
    if (!defaultAddress) {
        alert("Please set a default address in your profile before checking out.");
        cartModal.style.display = "none";
        showPage(profilePage);
        showProfileSection('addresses');
        return;
    }

    cartModal.style.display = "none";
    showPage(checkoutPage);
};

function renderCart() {
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        cartTotal.innerText = '₹0';
        checkoutBtn.style.display = 'none';
        return;
    }

    checkoutBtn.style.display = 'block';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <img src="${item.img}" alt="${item.title}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
            <div>
                <h4>${item.title}</h4>
                <p>₹${item.price.toLocaleString()} x ${item.quantity} = ₹${itemTotal.toLocaleString()}</p>
            </div>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
        `;
        cartItems.appendChild(cartItemDiv);
    });

    cartTotal.innerText = `₹${total.toLocaleString()}`;

    document.querySelectorAll('.remove-btn').forEach(button => {
        button.onclick = (e) => removeItemFromCart(parseInt(e.target.dataset.id));
    });
}

function removeItemFromCart(productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index > -1) {
        cart.splice(index, 1);
        saveCart();
        updateCartCount();
        renderCart();
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").innerText = count;
}

// --- Checkout Page Logic ---

function renderCheckoutPage() {
    if (!loggedInUser || cart.length === 0) {
        // Should not happen if checkoutBtn logic is correct, but for safety
        showPage(home1Page);
        return;
    }

    // 1. Delivery Address
    const defaultAddress = getDefaultAddress();
    if (defaultAddress) {
        selectedAddressDiv.innerHTML = getFormattedAddress(defaultAddress);
    } else {
        selectedAddressDiv.innerHTML = '<p style="color:red;">No default address selected. Please update your profile.</p>';
        // Change link to go to address section
    }

    // Add handlers to links to switch to profile page address section
    changeAddressLink.onclick = (e) => {
        e.preventDefault();
        showPage(profilePage);
        showProfileSection('addresses');
    };
    addressLinkFromCheckout.onclick = (e) => {
        e.preventDefault();
        showPage(profilePage);
        showProfileSection('addresses');
    };

    // 2. Order Summary
    checkoutItemCountSpan.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    checkoutItemsContainer.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            <div class="checkout-item-details">
                <img src="${item.img}" alt="${item.title}">
                <span>${item.title}</span>
            </div>
            <div class="checkout-item-price">
                <span>₹${item.price.toLocaleString()} x ${item.quantity}</span>
            </div>
        `;
        checkoutItemsContainer.appendChild(itemDiv);
    });

    // 3. Price Details (Simulated)
    const shippingFee = 0; // FREE Shipping
    const couponDiscount = 0; // Simple simulation for now
    const orderTotal = subtotal + shippingFee - couponDiscount;

    priceSubtotalSpan.innerText = `₹${subtotal.toLocaleString()}`;
    priceShippingSpan.innerText = shippingFee === 0 ? "FREE" : `₹${shippingFee.toLocaleString()}`;
    priceDiscountSpan.innerText = `- ₹${couponDiscount.toLocaleString()}`;
    priceTotalSpan.innerText = `₹${orderTotal.toLocaleString()}`;
}


// Place Order Button Logic
placeOrderBtn.onclick = () => {
    const defaultAddress = getDefaultAddress();
    if (!defaultAddress) {
        alert("Please set a default address to place your order.");
        return;
    }
    
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    // Simulate order placement
    const orderId = 'SHOPEASY' + Math.floor(Math.random() * 90000 + 10000);
    const orderItemsHTML = checkoutItemsContainer.innerHTML;
    const finalTotal = priceTotalSpan.innerText;
    const paymentMethod = document.querySelector('input[name="paymentOption"]:checked').value;
    const date = new Date().toISOString();

    // 1. SAVE ORDER HISTORY TO LOGGED IN USER
    const orderDetails = {
        orderId: orderId,
        date: date,
        finalTotal: finalTotal,
        deliveryAddress: defaultAddress,
        paymentMethod: paymentMethod,
        items: cart.map(item => ({ // Save a simplified list of items
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity
        }))
    };
    
    if (!loggedInUser.orders) {
        loggedInUser.orders = [];
    }
    loggedInUser.orders.push(orderDetails);
    saveUsers();
    saveLoggedInUser();
    // -------------------------------------
    
    // 2. Clear Cart
    cart = [];
    saveCart();
    updateCartCount(); // Update the cart icon count

    // 3. Render Confirmation Page
    renderOrderConfirmation(orderId, defaultAddress, orderItemsHTML, finalTotal);
    showPage(orderConfirmationPage);
};

function renderOrderConfirmation(orderId, deliveryAddress, orderItemsHTML, finalTotal) {
    orderIdDisplay.innerText = '#' + orderId;
    confirmationDeliveryAddressDiv.innerHTML = getFormattedAddress(deliveryAddress);
    confirmationOrderSummary.innerHTML = orderItemsHTML;
    confirmationTotalSpan.innerText = finalTotal;
}

// --- Category Filtering (MODIFIED) ---
categoryIcons.forEach(icon => {
    icon.onclick = () => {
        showPage(homePage);
        const category = icon.dataset.category;
        
        hideAllSubcategories();
        
        // Show subcategories if available
        const subcategories = document.querySelectorAll(`.subcategory-icon[data-parent-category="${category}"]`);
        subcategories.forEach(sub => sub.style.display = 'flex');

        // Logic to handle category click
        if (category === 'all' || subcategories.length === 0) {
            // For general categories or 'all', render products
            renderProducts(category);
        } else if (category === 'fashion') {
            // Special case for fashion: we intentionally want to show a prompt here 
            // since we broke its product filtering in the previous step to force 
            // men's/women's separation.
            productGallery.innerHTML = '<div style="flex:1; text-align:center; padding:50px; font-size:1.2rem; color:#555;">Please select a subcategory (Men\'s Wear or Women\'s Wear) on the left.</div>';
        } else {
             // For parent categories like 'electronics', render all its products
            renderProducts(category);
        }
    };
});

subcategoryIcons.forEach(icon => {
    icon.onclick = () => {
        const subcategory = icon.dataset.category;
        // This will now strictly filter by the subcategory name
        renderProducts(subcategory);
    };
});

function hideAllSubcategories() {
    subcategoryIcons.forEach(sub => sub.style.display = 'none');
}

// --- Search Functionality ---
searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm.length > 0) {
        showPage(homePage);
        const filteredProducts = products.filter(p => 
            p.title.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );
        productGallery.innerHTML = '';
        if (filteredProducts.length > 0) {
            filteredProducts.forEach(product => renderProductCard(product, productGallery));
        } else {
            productGallery.innerHTML = '<div style="flex:1; text-align:center; padding:50px;">No products found for that search item/ Product is Out of Stock  </div>';
        }
    } else {
        // If search input is cleared, go back to main product view (all categories)
        showPage(homePage);
        renderProducts("all");
    }
});

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Determine the initial page to show
    if (loggedInUser) {
        // Ensure all required arrays exist and initialize any new ones
        if (!loggedInUser.addresses) {
            loggedInUser.addresses = [];
        }
        if (!loggedInUser.cards) {
            loggedInUser.cards = [];
        }
        if (!loggedInUser.orders) { 
            loggedInUser.orders = [];
        }
        if (!loggedInUser.wishlist) { // NEW
            loggedInUser.wishlist = [];
        }
        if (!loggedInUser.reviews) { // NEW
            loggedInUser.reviews = [];
        }
        saveLoggedInUser(); 
        
        showPage(home1Page);
    } else {
        showPage(home1Page);
    }
    updateCartCount();
    updateLoginButton();
});
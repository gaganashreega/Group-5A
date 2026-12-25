import './style.css'

const translations = {
  en: {
    language: 'Language',
    brand: 'LOCAL AGRI MARK',
    tagline: 'Fresh from local farms',
    localFarm: 'LOCAL FARM',
    farmBadge: 'FARM FRESH',
    heroSticker: 'FRESH<br>LOCAL<br>GOOD',
    navShop: 'Shop',
    navTrack: 'Track order',
    navAccount: 'Customer Dashboard',
    cart: 'Cart',
    heroEyebrow: 'Grown nearby. Delivered with care.',
    heroTitle: 'Good food starts with good farmers.',
    heroText: 'Shop fresh produce and everyday essentials directly from farmers in your community.',
    shopNow: 'Shop fresh picks',
    farmerNote: 'Fair prices for farmers · Fresh food for your family',
    shopTitle: 'Fresh from our farms',
    shopIntro: 'Locally grown favourites, picked with care.',
    allProducts: 'All products',
    addToCart: 'Add to cart',
    added: 'Added to your cart',
    perUnit: 'per',
    categories: { all: 'All products', vegetables: 'Vegetables', fruits: 'Fruits', grains: 'Grains', dairy: 'Dairy' },
    products: {
      tomato: ['Farm-fresh tomatoes', 'Ripe, juicy tomatoes picked fresh from local fields.', 'Vegetables'],
      spinach: ['Fresh spinach', 'Tender leafy greens, freshly harvested and full of goodness.', 'Vegetables'],
      banana: ['Sweet bananas', 'Naturally sweet, farm-ripened bananas for the whole family.', 'Fruits'],
      mango: ['Seasonal mangoes', 'Fragrant, sun-ripened mangoes from local growers.', 'Fruits'],
      rice: ['Local farm rice', 'Aromatic, carefully cleaned rice grown by nearby farmers.', 'Grains'],
      ragi: ['Ragi flour', 'Nutritious finger millet flour, freshly milled for your kitchen.', 'Grains'],
      milk: ['Fresh cow milk', 'Fresh, wholesome milk sourced from local dairy farmers.', 'Dairy'],
      potatoes: ['Farm potatoes', 'Everyday potatoes, freshly dug and ready for your meals.', 'Vegetables'],
    },
    units: { kg: 'kg', bunch: 'bunch', dozen: 'dozen', bag: 'bag', litre: 'litre' },
    cartTitle: 'Your shopping cart',
    emptyCart: 'Your cart is empty',
    emptyCartText: 'Find fresh local favourites for your home.',
    continueShopping: 'Continue shopping',
    subtotal: 'Subtotal',
    checkout: 'Continue to checkout',
    remove: 'Remove',
    quantity: 'Quantity',
    checkoutTitle: 'Checkout',
    deliveryDetails: 'Delivery details',
    fullName: 'Full name',
    phone: 'Phone number',
    address: 'Delivery address',
    addressPlaceholder: 'House number, street, village or town',
    paymentMethod: 'Payment option',
    cash: 'Cash on delivery',
    upi: 'UPI payment',
    card: 'Credit or debit card',
    placeOrder: 'Place order',
    backToCart: 'Back to cart',
    orderPlaced: 'Your order has been placed!',
    orderNumber: 'Order number',
    trackThisOrder: 'Track this order',
    trackingTitle: 'Track your order',
    trackingIntro: 'Enter your order number to see the latest update.',
    orderNumberPlaceholder: 'For example, AGRI-123456',
    findOrder: 'Find order',
    orderNotFound: 'We could not find that order. Check the number and try again.',
    orderStatus: 'Order status',
    statusPlaced: 'Order Placed',
    statusConfirmed: 'Order Confirmed',
    statusPacked: 'Packed',
    statusShipped: 'Shipped',
    statusOutForDelivery: 'Out for Delivery',
    statusDelivered: 'Delivered',
    customerProfile: 'Customer profile',
    profileUnavailable: 'Your profile details will appear here after you place an order.',
    myOrders: 'My Orders',
    orderHistory: 'Order history',
    orderDetails: 'Order details',
    viewDetails: 'View details',
    hideDetails: 'Hide details',
    paymentStatus: 'Payment status',
    deliveryStatus: 'Delivery status',
    paymentDue: 'Due on delivery',
    paymentNotProcessed: 'Not processed — no payment gateway is configured.',
    onlinePaymentNotice: 'Online payment options are for order preference only. No payment is collected here.',
    orderTotal: 'Order total',
    productsOrdered: 'Items in this order',
    customerTitle: 'Customer Dashboard',
    welcome: 'Welcome back!',
    accountIntro: 'Your orders and updates in one place.',
    noOrders: 'You have not placed an order yet.',
    startShopping: 'Start shopping',
    notifications: 'Notifications',
    noNotifications: 'You are all caught up. New updates will appear here.',
    freshNotice: 'Fresh picks are ready from local farms.',
    deliveredNotice: 'Your order was delivered. Thank you for shopping local!',
    items: 'items',
    item: 'item',
    paymentSummary: 'Payment',
    deliveryTo: 'Delivering to',
    orderSuccessText: 'Thank you for supporting local farmers. We are getting your fresh order ready.',
    footerText: 'Supporting local farmers, one fresh basket at a time.',
    currency: '₹',
    languageChanged: 'Language updated',
    requiredFields: 'Please fill in your name, phone number, and delivery address.',
    phoneInvalid: 'Please enter a valid phone number.',
    cartUpdated: 'Cart updated',
    pageTitle: 'LOCAL AGRI MARK | Fresh from local farms',
    metaDescription: 'Fresh local farm produce, delivered with care.',
    navAdmin: 'Admin',
    navFarmer: 'Farmer',
    adminPanel: 'ADMIN PANEL',
    adminDashboard: 'Admin Dashboard',
    manageOrders: 'Manage customer orders and delivery status.',
    customerOrders: 'Customer Orders',
    currentStatus: 'Current status',
    updateOrderStatus: 'Update order status',
    saveStatus: 'Save Status',
    noCustomerOrders: 'No customer orders yet.',
    farmerPanel: 'FARMER PANEL',
    farmerProductManagement: 'Farmer Product Management',
    farmerIntro: 'Add your farm products to LOCAL AGRI MARK.',
    addNewProduct: 'Add a New Product',
    productName: 'Product Name',
    description: 'Description',
    price: 'Price',
    unit: 'Unit',
    category: 'Category',
    availableStock: 'Available Stock',
    saveProduct: 'Save Product',
    yourProducts: 'Your Products',
    stock: 'Stock',
    noFarmerProducts: 'No farmer products added yet.',
    orderStatusUpdated: 'Order status updated successfully',
    validProductDetails: 'Please enter valid product details.',
    productAdded: 'Product added successfully!',
    editProduct: 'Edit',
    updateProduct: 'Update Product',
    cancelEdit: 'Cancel',
    productUpdated: 'Product updated successfully!',
    deleteProduct: 'Delete',
    confirmDeleteProduct: 'Delete this product? Any quantity of it in your cart will also be removed.',
    productDeleted: 'Product deleted successfully.',
    yourOrderStatus: 'Your order status:',
  },
  kn: {
    language: 'ಭಾಷೆ',
    brand: 'ಲೋಕಲ್ ಅಗ್ರಿ ಮಾರ್ಕ್',
    tagline: 'ಸ್ಥಳೀಯ ಹೊಲಗಳಿಂದ ತಾಜಾ ಆಹಾರ',
    localFarm: 'ಸ್ಥಳೀಯ ಹೊಲ',
    farmBadge: 'ಹೊಲದ ತಾಜಾ ಬೆಳೆ',
    heroSticker: 'ತಾಜಾ<br>ಸ್ಥಳೀಯ<br>ಉತ್ತಮ',
    navShop: 'ಮಾರುಕಟ್ಟೆ',
    navTrack: 'ಆರ್ಡರ್ ಹುಡುಕಿ',
    navAccount: 'ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    cart: 'ಚೀಲ',
    heroEyebrow: 'ನಿಮ್ಮ ಹತ್ತಿರವೇ ಬೆಳೆದದ್ದು. ಕಾಳಜಿಯಿಂದ ತಲುಪಿಸುತ್ತೇವೆ.',
    heroTitle: 'ಉತ್ತಮ ಆಹಾರಕ್ಕೆ ಉತ್ತಮ ರೈತರೇ ಆಧಾರ.',
    heroText: 'ನಿಮ್ಮ ಊರಿನ ರೈತರಿಂದ ತಾಜಾ ತರಕಾರಿ, ಹಣ್ಣು ಮತ್ತು ದಿನಸಿ ವಸ್ತುಗಳನ್ನು ನೇರವಾಗಿ ಖರೀದಿಸಿ.',
    shopNow: 'ತಾಜಾ ಆಹಾರ ನೋಡಿ',
    farmerNote: 'ರೈತರಿಗೆ ನ್ಯಾಯವಾದ ಬೆಲೆ · ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ತಾಜಾ ಆಹಾರ',
    shopTitle: 'ನಮ್ಮ ಹೊಲಗಳಿಂದ ತಾಜಾ ಆಹಾರ',
    shopIntro: 'ಕಾಳಜಿಯಿಂದ ಆರಿಸಿದ ಸ್ಥಳೀಯ ಬೆಳೆಗಳು.',
    allProducts: 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು',
    addToCart: 'ಚೀಲಕ್ಕೆ ಸೇರಿಸಿ',
    added: 'ಚೀಲಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ',
    perUnit: 'ಪ್ರತಿ',
    categories: { all: 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು', vegetables: 'ತರಕಾರಿಗಳು', fruits: 'ಹಣ್ಣುಗಳು', grains: 'ಧಾನ್ಯಗಳು', dairy: 'ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು' },
    products: {
      tomato: ['ತಾಜಾ ಹೊಲದ ಟೊಮೆಟೊ', 'ಸ್ಥಳೀಯ ಹೊಲಗಳಿಂದ ತಾಜಾ ಕಿತ್ತು ತಂದ ಹಣ್ಣಾದ, ರಸಭರಿತ ಟೊಮೆಟೊ.', 'ತರಕಾರಿಗಳು'],
      spinach: ['ತಾಜಾ ಪಾಲಕ್ ಸೊಪ್ಪು', 'ಮೃದುವಾದ, ತಾಜಾ ಕೊಯ್ಲಿನ ಹಸಿರು ಸೊಪ್ಪು.', 'ತರಕಾರಿಗಳು'],
      banana: ['ಸಿಹಿ ಬಾಳೆಹಣ್ಣು', 'ಕುಟುಂಬದ ಎಲ್ಲರಿಗೂ ನೈಸರ್ಗಿಕವಾಗಿ ಸಿಹಿಯಾದ, ಮರದಲ್ಲೇ ಮಾಗಿದ ಬಾಳೆಹಣ್ಣು.', 'ಹಣ್ಣುಗಳು'],
      mango: ['ಋತುವಿನ ಮಾವಿನ ಹಣ್ಣು', 'ಸ್ಥಳೀಯ ಬೆಳೆಗಾರರಿಂದ ಬಂದ ಸುವಾಸನೆಯ, ಬಿಸಿಲಿನಲ್ಲಿ ಮಾಗಿದ ಮಾವು.', 'ಹಣ್ಣುಗಳು'],
      rice: ['ಸ್ಥಳೀಯ ಅಕ್ಕಿ', 'ಹತ್ತಿರದ ರೈತರು ಬೆಳೆದ, ಸ್ವಚ್ಛಗೊಳಿಸಿದ ಸುವಾಸನೆಯ ಅಕ್ಕಿ.', 'ಧಾನ್ಯಗಳು'],
      ragi: ['ರಾಗಿ ಹಿಟ್ಟು', 'ನಿಮ್ಮ ಅಡುಗೆಗೆ ತಾಜಾವಾಗಿ ಬೀಸಿದ ಪೌಷ್ಟಿಕ ರಾಗಿ ಹಿಟ್ಟು.', 'ಧಾನ್ಯಗಳು'],
      milk: ['ತಾಜಾ ಹಸುವಿನ ಹಾಲು', 'ಸ್ಥಳೀಯ ಹೈನುಗಾರರಿಂದ ಸಂಗ್ರಹಿಸಿದ ತಾಜಾ, ಪೌಷ್ಟಿಕ ಹಾಲು.', 'ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು'],
      potatoes: ['ಹೊಲದ ಆಲೂಗಡ್ಡೆ', 'ನಿಮ್ಮ ದಿನನಿತ್ಯದ ಅಡುಗೆಗೆ ತಾಜಾ ಅಗೆದ ಆಲೂಗಡ್ಡೆ.', 'ತರಕಾರಿಗಳು'],
    },
    units: { kg: 'ಕೆ.ಜಿ.', bunch: 'ಕಟ್ಟು', dozen: 'ಡಜನ್', bag: 'ಚೀಲ', litre: 'ಲೀಟರ್' },
    cartTitle: 'ನಿಮ್ಮ ಖರೀದಿ ಚೀಲ',
    emptyCart: 'ನಿಮ್ಮ ಚೀಲ ಖಾಲಿಯಿದೆ',
    emptyCartText: 'ನಿಮ್ಮ ಮನೆಯಿಗಾಗಿ ತಾಜಾ ಸ್ಥಳೀಯ ಆಹಾರ ಆರಿಸಿ.',
    continueShopping: 'ಖರೀದಿ ಮುಂದುವರಿಸಿ',
    subtotal: 'ಒಟ್ಟು ಮೊತ್ತ',
    checkout: 'ಪಾವತಿಗೆ ಮುಂದುವರಿಯಿರಿ',
    remove: 'ತೆಗೆದುಹಾಕಿ',
    quantity: 'ಪ್ರಮಾಣ',
    checkoutTitle: 'ಪಾವತಿ ಮತ್ತು ವಿತರಣೆ',
    deliveryDetails: 'ವಿತರಣೆಯ ವಿವರಗಳು',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    phone: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    address: 'ವಿತರಣೆಯ ವಿಳಾಸ',
    addressPlaceholder: 'ಮನೆ ಸಂಖ್ಯೆ, ರಸ್ತೆ, ಹಳ್ಳಿ ಅಥವಾ ಪಟ್ಟಣ',
    paymentMethod: 'ಪಾವತಿ ವಿಧಾನ',
    cash: 'ವಸ್ತು ಬಂದಾಗ ನಗದು ಪಾವತಿ',
    upi: 'ಯುಪಿಐ ಪಾವತಿ',
    card: 'ಕ್ರೆಡಿಟ್ ಅಥವಾ ಡೆಬಿಟ್ ಕಾರ್ಡ್',
    placeOrder: 'ಆರ್ಡರ್ ಮಾಡಿ',
    backToCart: 'ಚೀಲಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    orderPlaced: 'ನಿಮ್ಮ ಆರ್ಡರ್ ದಾಖಲಿಸಲಾಗಿದೆ!',
    orderNumber: 'ಆರ್ಡರ್ ಸಂಖ್ಯೆ',
    trackThisOrder: 'ಆರ್ಡರ್ ಸ್ಥಿತಿ ನೋಡಿ',
    trackingTitle: 'ಆರ್ಡರ್ ಸ್ಥಿತಿ ನೋಡಿ',
    trackingIntro: 'ಇತ್ತೀಚಿನ ಮಾಹಿತಿ ನೋಡಲು ನಿಮ್ಮ ಆರ್ಡರ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    orderNumberPlaceholder: 'ಉದಾಹರಣೆಗೆ, AGRI-123456',
    findOrder: 'ಆರ್ಡರ್ ಹುಡುಕಿ',
    orderNotFound: 'ಈ ಆರ್ಡರ್ ಸಿಗಲಿಲ್ಲ. ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    orderStatus: 'ಆರ್ಡರ್ ಸ್ಥಿತಿ',
    statusPlaced: 'ಆರ್ಡರ್ ಮಾಡಲಾಗಿದೆ',
    statusConfirmed: 'ಆರ್ಡರ್ ದೃಢಪಡಿಸಲಾಗಿದೆ',
    statusPacked: 'ಪ್ಯಾಕ್ ಮಾಡಲಾಗಿದೆ',
    statusShipped: 'ರವಾನಿಸಲಾಗಿದೆ',
    statusOutForDelivery: 'ವಿತರಣೆಗೆ ಹೊರಟಿದೆ',
    statusDelivered: 'ತಲುಪಿಸಲಾಗಿದೆ',
    customerProfile: 'ಗ್ರಾಹಕರ ವಿವರ',
    profileUnavailable: 'ನೀವು ಆರ್ಡರ್ ಮಾಡಿದ ನಂತರ ನಿಮ್ಮ ವಿವರಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    myOrders: 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು',
    orderHistory: 'ಆರ್ಡರ್ ಇತಿಹಾಸ',
    orderDetails: 'ಆರ್ಡರ್ ವಿವರಗಳು',
    viewDetails: 'ವಿವರಗಳನ್ನು ನೋಡಿ',
    hideDetails: 'ವಿವರಗಳನ್ನು ಮರೆಮಾಡಿ',
    paymentStatus: 'ಪಾವತಿ ಸ್ಥಿತಿ',
    deliveryStatus: 'ವಿತರಣೆಯ ಸ್ಥಿತಿ',
    paymentDue: 'ವಿತರಿಸುವಾಗ ಪಾವತಿಸಬೇಕು',
    paymentNotProcessed: 'ಪಾವತಿಯಾಗಿಲ್ಲ — ಪಾವತಿ ವ್ಯವಸ್ಥೆ ಜೋಡಿಸಿಲ್ಲ.',
    onlinePaymentNotice: 'ಆನ್‌ಲೈನ್ ಪಾವತಿ ಆಯ್ಕೆಗಳು ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ದಾಖಲಿಸಲು ಮಾತ್ರ. ಇಲ್ಲಿ ಪಾವತಿ ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.',
    orderTotal: 'ಆರ್ಡರ್ ಮೊತ್ತ',
    productsOrdered: 'ಈ ಆರ್ಡರ್‌ನ ವಸ್ತುಗಳು',
    customerTitle: 'ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    welcome: 'ಮತ್ತೆ ಸ್ವಾಗತ!',
    accountIntro: 'ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಮಾಹಿತಿ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ.',
    noOrders: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ.',
    startShopping: 'ಖರೀದಿ ಆರಂಭಿಸಿ',
    notifications: 'ಸೂಚನೆಗಳು',
    noNotifications: 'ಹೊಸ ಮಾಹಿತಿ ಇಲ್ಲ. ಮುಂದಿನ ಮಾಹಿತಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
    freshNotice: 'ಸ್ಥಳೀಯ ಹೊಲಗಳಿಂದ ತಾಜಾ ಬೆಳೆಗಳು ಸಿದ್ಧವಾಗಿವೆ.',
    deliveredNotice: 'ನಿಮ್ಮ ಆರ್ಡರ್ ತಲುಪಿಸಲಾಗಿದೆ. ಸ್ಥಳೀಯ ರೈತರಿಂದ ಖರೀದಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ!',
    items: 'ವಸ್ತುಗಳು',
    item: 'ವಸ್ತು',
    paymentSummary: 'ಪಾವತಿ',
    deliveryTo: 'ವಿತರಿಸುವ ವಿಳಾಸ',
    orderSuccessText: 'ಸ್ಥಳೀಯ ರೈತರನ್ನು ಬೆಂಬಲಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ. ನಿಮ್ಮ ತಾಜಾ ಆರ್ಡರ್ ಸಿದ್ಧವಾಗುತ್ತಿದೆ.',
    footerText: 'ಪ್ರತಿ ತಾಜಾ ಬುಟ್ಟಿಯೊಂದಿಗೆ ಸ್ಥಳೀಯ ರೈತರಿಗೆ ಬೆಂಬಲ.',
    currency: '₹',
    languageChanged: 'ಭಾಷೆ ಬದಲಾಯಿಸಲಾಗಿದೆ',
    requiredFields: 'ದಯವಿಟ್ಟು ಹೆಸರು, ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ವಿತರಣೆಯ ವಿಳಾಸ ನಮೂದಿಸಿ.',
    phoneInvalid: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    cartUpdated: 'ಚೀಲ ಬದಲಾಯಿಸಲಾಗಿದೆ',
    pageTitle: 'ಲೋಕಲ್ ಅಗ್ರಿ ಮಾರ್ಕ್ | ಸ್ಥಳೀಯ ಹೊಲಗಳಿಂದ ತಾಜಾ ಆಹಾರ',
    metaDescription: 'ಸ್ಥಳೀಯ ಹೊಲದ ತಾಜಾ ಉತ್ಪನ್ನಗಳು, ಕಾಳಜಿಯಿಂದ ತಲುಪಿಸಲಾಗುತ್ತದೆ.',
    navAdmin: 'ನಿರ್ವಾಹಕ',
    navFarmer: 'ರೈತ',
    adminPanel: 'ನಿರ್ವಾಹಕ ವಿಭಾಗ',
    adminDashboard: 'ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    manageOrders: 'ಗ್ರಾಹಕರ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ವಿತರಣೆಯ ಸ್ಥಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ.',
    customerOrders: 'ಗ್ರಾಹಕರ ಆರ್ಡರ್‌ಗಳು',
    currentStatus: 'ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ',
    updateOrderStatus: 'ಆರ್ಡರ್ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಿ',
    saveStatus: 'ಸ್ಥಿತಿಯನ್ನು ಉಳಿಸಿ',
    noCustomerOrders: 'ಇನ್ನೂ ಯಾವುದೇ ಗ್ರಾಹಕರ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ.',
    farmerPanel: 'ರೈತರ ವಿಭಾಗ',
    farmerProductManagement: 'ರೈತರ ಉತ್ಪನ್ನ ನಿರ್ವಹಣೆ',
    farmerIntro: 'ನಿಮ್ಮ ಹೊಲದ ಉತ್ಪನ್ನಗಳನ್ನು ಲೋಕಲ್ ಅಗ್ರಿ ಮಾರ್ಕ್‌ಗೆ ಸೇರಿಸಿ.',
    addNewProduct: 'ಹೊಸ ಉತ್ಪನ್ನ ಸೇರಿಸಿ',
    productName: 'ಉತ್ಪನ್ನದ ಹೆಸರು',
    description: 'ವಿವರಣೆ',
    price: 'ಬೆಲೆ',
    unit: 'ಘಟಕ',
    category: 'ವರ್ಗ',
    availableStock: 'ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು',
    saveProduct: 'ಉತ್ಪನ್ನ ಉಳಿಸಿ',
    yourProducts: 'ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳು',
    stock: 'ದಾಸ್ತಾನು',
    noFarmerProducts: 'ಇನ್ನೂ ಯಾವುದೇ ರೈತರ ಉತ್ಪನ್ನಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.',
    orderStatusUpdated: 'ಆರ್ಡರ್ ಸ್ಥಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಬದಲಾಯಿಸಲಾಗಿದೆ',
    validProductDetails: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಉತ್ಪನ್ನದ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
    productAdded: 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!',
    editProduct: 'ತಿದ್ದುಪಡಿ',
    updateProduct: 'ಉತ್ಪನ್ನವನ್ನು ನವೀಕರಿಸಿ',
    cancelEdit: 'ರದ್ದುಮಾಡಿ',
    productUpdated: 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!',
    deleteProduct: 'ಅಳಿಸಿ',
    confirmDeleteProduct: 'ಈ ಉತ್ಪನ್ನವನ್ನು ಅಳಿಸಬೇಕೇ? ನಿಮ್ಮ ಚೀಲದಲ್ಲಿರುವ ಇದರ ಪ್ರಮಾಣವೂ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.',
    productDeleted: 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ.',
    yourOrderStatus: 'ನಿಮ್ಮ ಆರ್ಡರ್ ಸ್ಥಿತಿ:',
  },
  hi: {
    language: 'भाषा',
    brand: 'लोकल एग्री मार्क',
    tagline: 'स्थानीय खेतों से ताज़ा उपज',
    localFarm: 'स्थानीय खेत',
    farmBadge: 'खेत की ताज़ी उपज',
    heroSticker: 'ताज़ा<br>स्थानीय<br>अच्छा',
    navShop: 'खरीदारी',
    navTrack: 'ऑर्डर ट्रैक करें',
    navAccount: 'ग्राहक डैशबोर्ड',
    cart: 'कार्ट',
    heroEyebrow: 'आपके पास उगाया। प्यार से पहुँचाया।',
    heroTitle: 'अच्छे किसानों से मिलता है अच्छा खाना।',
    heroText: 'अपने समुदाय के किसानों से ताज़ी उपज और रोज़मर्रा की ज़रूरतें सीधे खरीदें।',
    shopNow: 'ताज़ी उपज देखें',
    farmerNote: 'किसानों को उचित दाम · आपके परिवार के लिए ताज़ा खाना',
    shopTitle: 'हमारे खेतों से ताज़ा',
    shopIntro: 'आपके इलाके की पसंदीदा उपज, प्यार से चुनी हुई।',
    allProducts: 'सभी उत्पाद',
    addToCart: 'कार्ट में डालें',
    added: 'आपके कार्ट में डाल दिया',
    perUnit: 'प्रति',
    categories: { all: 'सभी उत्पाद', vegetables: 'सब्ज़ियाँ', fruits: 'फल', grains: 'अनाज', dairy: 'डेयरी' },
    products: {
      tomato: ['खेत के ताज़े टमाटर', 'स्थानीय खेतों से ताज़ा तोड़े गए पके और रसीले टमाटर।', 'सब्ज़ियाँ'],
      spinach: ['ताज़ा पालक', 'नरम हरी पत्तियाँ, ताज़ा तोड़ी हुई और पौष्टिक।', 'सब्ज़ियाँ'],
      banana: ['मीठे केले', 'पूरे परिवार के लिए प्राकृतिक रूप से मीठे, पेड़ पर पके केले।', 'फल'],
      mango: ['मौसमी आम', 'स्थानीय किसानों के सुगंधित, धूप में पके आम।', 'फल'],
      rice: ['स्थानीय खेत का चावल', 'पास के किसानों द्वारा उगाया और साफ़ किया हुआ खुशबूदार चावल।', 'अनाज'],
      ragi: ['रागी का आटा', 'आपकी रसोई के लिए ताज़ा पिसा पौष्टिक रागी का आटा।', 'अनाज'],
      milk: ['ताज़ा गाय का दूध', 'स्थानीय डेयरी किसानों से लिया गया ताज़ा और पौष्टिक दूध।', 'डेयरी'],
      potatoes: ['खेत के आलू', 'रोज़ के खाने के लिए ताज़े खोदे गए आलू।', 'सब्ज़ियाँ'],
    },
    units: { kg: 'किलो', bunch: 'गट्ठा', dozen: 'दर्जन', bag: 'थैला', litre: 'लीटर' },
    cartTitle: 'आपका खरीदारी कार्ट',
    emptyCart: 'आपका कार्ट खाली है',
    emptyCartText: 'अपने घर के लिए ताज़ी स्थानीय उपज चुनें।',
    continueShopping: 'खरीदारी जारी रखें',
    subtotal: 'कुल राशि',
    checkout: 'भुगतान के लिए आगे बढ़ें',
    remove: 'हटाएँ',
    quantity: 'मात्रा',
    checkoutTitle: 'चेकआउट',
    deliveryDetails: 'डिलीवरी की जानकारी',
    fullName: 'पूरा नाम',
    phone: 'फ़ोन नंबर',
    address: 'डिलीवरी का पता',
    addressPlaceholder: 'मकान नंबर, सड़क, गाँव या शहर',
    paymentMethod: 'भुगतान का विकल्प',
    cash: 'डिलीवरी पर नकद',
    upi: 'यूपीआई भुगतान',
    card: 'क्रेडिट या डेबिट कार्ड',
    placeOrder: 'ऑर्डर करें',
    backToCart: 'कार्ट पर वापस जाएँ',
    orderPlaced: 'आपका ऑर्डर हो गया है!',
    orderNumber: 'ऑर्डर नंबर',
    trackThisOrder: 'ऑर्डर ट्रैक करें',
    trackingTitle: 'अपने ऑर्डर की जानकारी पाएँ',
    trackingIntro: 'ताज़ा जानकारी देखने के लिए अपना ऑर्डर नंबर डालें।',
    orderNumberPlaceholder: 'उदाहरण: AGRI-123456',
    findOrder: 'ऑर्डर खोजें',
    orderNotFound: 'यह ऑर्डर नहीं मिला। नंबर जाँचकर फिर कोशिश करें।',
    orderStatus: 'ऑर्डर की स्थिति',
    statusPlaced: 'ऑर्डर किया गया',
    statusConfirmed: 'ऑर्डर की पुष्टि हुई',
    statusPacked: 'पैक किया गया',
    statusShipped: 'भेज दिया गया',
    statusOutForDelivery: 'डिलीवरी के लिए निकला',
    statusDelivered: 'पहुँचा दिया गया',
    customerProfile: 'ग्राहक की जानकारी',
    profileUnavailable: 'ऑर्डर करने के बाद आपकी जानकारी यहाँ दिखाई देगी।',
    myOrders: 'मेरे ऑर्डर',
    orderHistory: 'ऑर्डर का इतिहास',
    orderDetails: 'ऑर्डर की जानकारी',
    viewDetails: 'जानकारी देखें',
    hideDetails: 'जानकारी छिपाएँ',
    paymentStatus: 'भुगतान की स्थिति',
    deliveryStatus: 'डिलीवरी की स्थिति',
    paymentDue: 'डिलीवरी पर भुगतान करें',
    paymentNotProcessed: 'भुगतान नहीं हुआ — कोई भुगतान सेवा सेट नहीं है।',
    onlinePaymentNotice: 'ऑनलाइन भुगतान विकल्प केवल आपकी पसंद दर्ज करने के लिए हैं। यहाँ भुगतान नहीं लिया जाता।',
    orderTotal: 'ऑर्डर की कुल राशि',
    productsOrdered: 'इस ऑर्डर की चीज़ें',
    customerTitle: 'ग्राहक डैशबोर्ड',
    welcome: 'वापस स्वागत है!',
    accountIntro: 'आपके ऑर्डर और अपडेट एक ही जगह पर।',
    noOrders: 'आपने अभी तक कोई ऑर्डर नहीं किया है।',
    startShopping: 'खरीदारी शुरू करें',
    notifications: 'सूचनाएँ',
    noNotifications: 'अभी कोई नई सूचना नहीं है। नए अपडेट यहाँ दिखेंगे।',
    freshNotice: 'स्थानीय खेतों से ताज़ी उपज तैयार है।',
    deliveredNotice: 'आपका ऑर्डर पहुँच गया है। स्थानीय किसानों से खरीदने के लिए धन्यवाद!',
    items: 'चीज़ें',
    item: 'चीज़',
    paymentSummary: 'भुगतान',
    deliveryTo: 'डिलीवरी का पता',
    orderSuccessText: 'स्थानीय किसानों का साथ देने के लिए धन्यवाद। आपका ताज़ा ऑर्डर तैयार हो रहा है।',
    footerText: 'ताज़ी उपज की हर टोकरी से स्थानीय किसानों को सहारा।',
    currency: '₹',
    languageChanged: 'भाषा बदल दी गई है',
    requiredFields: 'कृपया अपना नाम, फ़ोन नंबर और डिलीवरी का पता भरें।',
    phoneInvalid: 'कृपया सही फ़ोन नंबर डालें।',
    cartUpdated: 'कार्ट अपडेट हो गया',
    pageTitle: 'लोकल एग्री मार्क | स्थानीय खेतों से ताज़ा उपज',
    metaDescription: 'स्थानीय खेतों की ताज़ी उपज, देखभाल के साथ पहुँचाई गई।',
    navAdmin: 'प्रशासक',
    navFarmer: 'किसान',
    adminPanel: 'प्रशासक पैनल',
    adminDashboard: 'प्रशासक डैशबोर्ड',
    manageOrders: 'ग्राहकों के ऑर्डर और डिलीवरी की स्थिति प्रबंधित करें।',
    customerOrders: 'ग्राहकों के ऑर्डर',
    currentStatus: 'वर्तमान स्थिति',
    updateOrderStatus: 'ऑर्डर की स्थिति अपडेट करें',
    saveStatus: 'स्थिति सहेजें',
    noCustomerOrders: 'अभी तक कोई ग्राहक ऑर्डर नहीं है।',
    farmerPanel: 'किसान पैनल',
    farmerProductManagement: 'किसान उत्पाद प्रबंधन',
    farmerIntro: 'अपने खेत के उत्पाद LOCAL AGRI MARK पर जोड़ें।',
    addNewProduct: 'नया उत्पाद जोड़ें',
    productName: 'उत्पाद का नाम',
    description: 'विवरण',
    price: 'कीमत',
    unit: 'इकाई',
    category: 'श्रेणी',
    availableStock: 'उपलब्ध स्टॉक',
    saveProduct: 'उत्पाद सहेजें',
    yourProducts: 'आपके उत्पाद',
    stock: 'स्टॉक',
    noFarmerProducts: 'अभी तक किसान के कोई उत्पाद नहीं जोड़े गए हैं।',
    orderStatusUpdated: 'ऑर्डर की स्थिति सफलतापूर्वक अपडेट हुई',
    validProductDetails: 'कृपया उत्पाद की सही जानकारी दर्ज करें।',
    productAdded: 'उत्पाद सफलतापूर्वक जोड़ा गया!',
    editProduct: 'संपादित करें',
    updateProduct: 'उत्पाद अपडेट करें',
    cancelEdit: 'रद्द करें',
    productUpdated: 'उत्पाद सफलतापूर्वक अपडेट किया गया!',
    deleteProduct: 'हटाएँ',
    confirmDeleteProduct: 'क्या इस उत्पाद को हटाना है? कार्ट में इसकी मात्रा भी हटा दी जाएगी।',
    productDeleted: 'उत्पाद सफलतापूर्वक हटा दिया गया।',
    yourOrderStatus: 'आपके ऑर्डर की स्थिति:',
  },
}

const products = [
  { id: 'tomato', price: 32, unit: 'kg', icon: '🍅', color: 'tomato' },
  { id: 'spinach', price: 20, unit: 'bunch', icon: '🥬', color: 'greens' },
  { id: 'banana', price: 48, unit: 'dozen', icon: '🍌', color: 'banana' },
  { id: 'mango', price: 90, unit: 'kg', icon: '🥭', color: 'mango' },
  { id: 'rice', price: 72, unit: 'bag', icon: '🌾', color: 'grain' },
  { id: 'ragi', price: 55, unit: 'bag', icon: '🌾', color: 'ragi' },
  { id: 'milk', price: 30, unit: 'litre', icon: '🥛', color: 'milk' },
  { id: 'potatoes', price: 28, unit: 'kg', icon: '🥔', color: 'potato' },
]
// Load farmer-added products from browser storage
const savedFarmerProducts = JSON.parse(
  localStorage.getItem('local-agri-mark-farmer-products') || '[]'
)

// Add saved farmer products to the existing product list
if (Array.isArray(savedFarmerProducts)) {
  products.push(...savedFarmerProducts)
}
function saveFarmerProducts() {
  const farmerProducts = products.filter(
    (product) => product.isFarmerProduct
  )

  localStorage.setItem(
    'local-agri-mark-farmer-products',
    JSON.stringify(farmerProducts)
  )
}
const orderStatusKeys = [
  'statusPlaced',
  'statusConfirmed',
  'statusPacked',
  'statusShipped',
  'statusOutForDelivery',
  'statusDelivered',
]

const storedLanguage = localStorage.getItem('local-agri-mark-language')
function loadSavedCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem('local-agri-mark-cart') || '{}')
    if (!savedCart || typeof savedCart !== 'object' || Array.isArray(savedCart)) return {}

    return Object.fromEntries(
      Object.entries(savedCart).filter(([id, quantity]) => {
        const product = products.find((item) => item.id === id)
        return product &&
          Number.isInteger(quantity) &&
          quantity > 0 &&
          quantity <= availableStock(product)
      })
    )
  } catch {
    return {}
  }
}

const state = {
  language: translations[storedLanguage] ? storedLanguage : 'en',
  page: 'shop',
  category: 'all',
  cart: loadSavedCart(),
  orders: JSON.parse(localStorage.getItem('local-agri-mark-orders') || '[]'),
  trackingOrder: null,
  selectedOrderId: null,
  orderPlaced: null,
  editingFarmerProductId: null,
  payment: 'cash',
  checkoutSubmitting: false,
  toast: '',
}
const app = document.querySelector('#app')

function t(key) {
  return translations[state.language][key]
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}

function money(amount) {
  return `${t('currency')}${amount.toFixed(2)}`
}

function availableStock(product) {
  if (!product || !Object.prototype.hasOwnProperty.call(product, 'stock')) {
    return Number.POSITIVE_INFINITY
  }

  const stock = Number(product.stock)
  return Number.isInteger(stock) && stock >= 0 ? stock : 0
}

function saveCart() {
  localStorage.setItem('local-agri-mark-cart', JSON.stringify(state.cart))
}

function refreshFarmerStock() {
  try {
    const savedProducts = JSON.parse(
      localStorage.getItem('local-agri-mark-farmer-products') || '[]'
    )
    if (!Array.isArray(savedProducts)) return

    for (const savedProduct of savedProducts) {
      const product = products.find((item) => item.id === savedProduct.id)
      if (product && Number.isInteger(savedProduct.stock) && savedProduct.stock >= 0) {
        product.stock = savedProduct.stock
      }
    }
  } catch {
    // Keep the current in-memory product stock if saved product data is invalid.
  }
}

function statusKey(order) {
  return orderStatusKeys[Math.max(0, Math.min(order.stage, orderStatusKeys.length - 1))]
}

function paymentStatus(order) {
  return order.payment === 'cash' ? t('paymentDue') : t('paymentNotProcessed')
}

function formatOrderDate(order) {
  return new Intl.DateTimeFormat(state.language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(order.createdAt))
}

function cartCount() {
  return Object.values(state.cart).reduce((total, quantity) => total + quantity, 0)
}

function cartTotal() {
  return products.reduce((sum, product) => sum + product.price * (state.cart[product.id] || 0), 0)
}

function header() {
  return `
    <header class="site-header">
      <a class="brand" href="#" data-page="shop" aria-label="${t('brand')}">
        <span class="brand-mark" aria-hidden="true">🌱</span>
        <span><strong>${t('brand')}</strong><small>${t('tagline')}</small></span>
      </a>
      <nav class="main-nav" aria-label="${t('brand')}">
        <button class="${state.page === 'shop' ? 'active' : ''}" data-page="shop">${t('navShop')}</button>
        <button class="${state.page === 'tracking' ? 'active' : ''}" data-page="tracking">${t('navTrack')}</button>
        <button class="${state.page === 'account' ? 'active' : ''}" data-page="account">${t('navAccount')}</button>
        <button class="${state.page === 'admin' ? 'active' : ''}" data-page="admin">${t('navAdmin')}</button>
        <button class="${state.page === 'farmer' ? 'active' : ''}" data-page="farmer">${t('navFarmer')}</button>
      </nav>
      <div class="header-actions">
        <label class="language-picker"><span aria-hidden="true">◎</span><span class="sr-only">${t('language')}</span>
          <select id="language-select" aria-label="${t('language')}">
            <option value="en" ${state.language === 'en' ? 'selected' : ''}>English</option>
            <option value="kn" ${state.language === 'kn' ? 'selected' : ''}>\u0c95\u0ca8\u0ccd\u0ca8\u0ca1</option>
            <option value="hi" ${state.language === 'hi' ? 'selected' : ''}>\u0939\u093f\u0928\u094d\u0926\u0940</option>
          </select>
        </label>
        <button class="cart-button" data-page="cart" aria-label="${t('cart')}, ${cartCount()}">
          <span aria-hidden="true">🛒</span><span>${t('cart')}</span><b>${cartCount()}</b>
        </button>
      </div>
    </header>`
}
function productInfo(product) {
  const translated = t('products')[product.id]

  if (translated) return translated

  return [
    product.name || product.id,
    product.description || '',
    t('categories')[product.category] || t('categories').vegetables,
  ]
}
function productCard(product) {
  const [name, description, category] = productInfo(product)
  return `
    <article class="product-card">
      <div class="product-art ${product.color}" aria-hidden="true"><span>${product.icon}</span><small>${t('localFarm')}</small></div>
      <div class="product-info">
        <span class="product-category">${category}</span>
        <h3>${name}</h3>
        <p>${description}</p>
        <div class="product-buy"><strong>${money(product.price)} <small>/ ${t('units')[product.unit]}</small></strong>
          <button class="add-button" data-add="${product.id}" aria-label="${t('addToCart')}: ${name}">＋ <span>${t('addToCart')}</span></button>
        </div>
      </div>
    </article>`
}

function shopPage() {
  const visibleProducts = products.filter((product) => state.category === 'all' || productInfo(product)[2] === t('categories')[state.category])
  return `
    <main>
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow"><span>*</span> ${t('heroEyebrow')}</span>
          <h1>${t('heroTitle')}</h1>
          <p>${t('heroText')}</p>
          <button class="primary-button" data-scroll-shop>${t('shopNow')} <span aria-hidden="true">&gt;</span></button>
          <div class="farmer-note"><span>+</span> ${t('farmerNote')}</div>
        </div>
        <div class="hero-art" role="img" aria-label="${t('heroEyebrow')}">
          <div class="sun"></div><div class="basket"><span>🥕</span><span>🥬</span><span>🍅</span><span>🌽</span><span>🥦</span></div>
          <div class="leaf leaf-one">✿</div><div class="leaf leaf-two">✿</div><div class="hero-sticker">${t('heroSticker')}</div>
        </div>
      </section>
      <section class="shop-section" id="shop-products">
        <div class="section-heading"><div><span class="eyebrow">${t('shopIntro')}</span><h2>${t('shopTitle')}</h2></div>
          <span class="farm-badge">✳ &nbsp; ${t('farmBadge')}</span></div>
        <div class="category-list" role="group" aria-label="${t('allProducts')}">
          ${['all', 'vegetables', 'fruits', 'grains', 'dairy'].map((category) => `
            <button class="category-chip ${state.category === category ? 'selected' : ''}" data-category="${category}">${t('categories')[category]}</button>`).join('')}
        </div>
        <div class="product-grid">${visibleProducts.length ? visibleProducts.map(productCard).join('') : ''}</div>
      </section>
    </main>`
}

function cartPage() {
  const items = products.filter((product) => state.cart[product.id])
  if (!items.length) return `
    <main class="content-page"><div class="page-heading"><span class="eyebrow">${t('cart')}</span><h1>${t('cartTitle')}</h1></div>
      <section class="empty-state"><div class="empty-icon">🧺</div><h2>${t('emptyCart')}</h2><p>${t('emptyCartText')}</p>
        <button class="primary-button" data-page="shop">${t('continueShopping')}</button></section></main>`
  return `
    <main class="content-page"><div class="page-heading"><span class="eyebrow">${t('cart')}</span><h1>${t('cartTitle')}</h1></div>
      <div class="cart-layout"><section class="cart-items">${items.map((product) => {
        const [name, description] = productInfo(product)
        return `<article class="cart-row"><div class="mini-art ${product.color}">${product.icon}</div><div class="cart-product"><h3>${name}</h3><p>${money(product.price)} / ${t('units')[product.unit]}</p></div>
          <label class="quantity-control"><span class="sr-only">${t('quantity')}</span><button data-quantity="${product.id}" data-change="-1" aria-label="−">−</button><span>${state.cart[product.id]}</span><button data-quantity="${product.id}" data-change="1" aria-label="+">+</button></label>
          <strong>${money(product.price * state.cart[product.id])}</strong><button class="remove-button" data-remove="${product.id}" aria-label="${t('remove')}">×</button></article>`
      }).join('')}</section>
      <aside class="summary-card"><h2>${t('cartTitle')}</h2><div class="summary-line"><span>${t('items')}</span><span>${cartCount()}</span></div>
        <div class="summary-line total"><span>${t('subtotal')}</span><strong>${money(cartTotal())}</strong></div>
        <button class="primary-button full-width" data-page="checkout">${t('checkout')} <span>→</span></button>
        <button class="text-button full-width" data-page="shop">${t('continueShopping')}</button></aside></div></main>`
}

function checkoutPage() {
  return `
    <main class="content-page"><div class="page-heading"><span class="eyebrow">${t('cart')}</span><h1>${t('checkoutTitle')}</h1></div>
      <form class="checkout-layout" id="checkout-form">
        <section class="form-card"><h2>${t('deliveryDetails')}</h2>
          <label>${t('fullName')}<input name="name" autocomplete="name" required></label>
          <label>${t('phone')}<input name="phone" type="tel" autocomplete="tel" required></label>
          <label>${t('address')}<textarea name="address" autocomplete="street-address" placeholder="${t('addressPlaceholder')}" required></textarea></label>
          <fieldset><legend>${t('paymentMethod')}</legend>
            ${[['cash', 'cash'], ['upi', 'upi'], ['card', 'card']].map(([value, key]) => `<label class="payment-option"><input type="radio" name="payment" value="${value}" ${state.payment === value ? 'checked' : ''}><span>${t(key)}</span></label>`).join('')}
            <p class="payment-note">${t('onlinePaymentNotice')}</p>
          </fieldset>
        </section>
        <aside class="summary-card"><h2>${t('cartTitle')}</h2>${products.filter((product) => state.cart[product.id]).map((product) => `<div class="summary-line"><span>${productInfo(product)[0]} × ${state.cart[product.id]}</span><span>${money(product.price * state.cart[product.id])}</span></div>`).join('')}
          <div class="summary-line total"><span>${t('subtotal')}</span><strong>${money(cartTotal())}</strong></div>
          <button class="primary-button full-width" type="submit">${t('placeOrder')}</button>
          <button class="text-button full-width" type="button" data-page="cart">${t('backToCart')}</button></aside>
      </form></main>`
}

function orderStatus(order) {
  return `<div class="status-track" role="list" aria-label="${t('orderStatus')}">${orderStatusKeys.map((status, index) => `<div class="status-step ${index <= order.stage ? 'done' : ''}" role="listitem" ${index === order.stage ? 'aria-current="step"' : ''}><span>${index < order.stage ? '✓' : index + 1}</span><small>${t(status)}</small></div>`).join('')}</div>`
}

function trackingPage() {
  const order = state.trackingOrder
  return `
    <main class="content-page"><div class="page-heading"><span class="eyebrow">${t('navTrack')}</span><h1>${t('trackingTitle')}</h1><p>${t('trackingIntro')}</p></div>
      <form class="tracking-form" id="tracking-form"><input name="orderNumber" placeholder="${t('orderNumberPlaceholder')}" value="${order ? escapeHtml(order.id) : ''}" aria-label="${t('orderNumberPlaceholder')}"><button class="primary-button" type="submit">${t('findOrder')}</button></form>
      ${order ? `<section class="tracking-card"><div class="tracking-card-heading"><div><span class="eyebrow">${t('orderNumber')}</span><h2>${escapeHtml(order.id)}</h2></div><span class="order-pill">${t('orderStatus')}: ${t(statusKey(order))}</span></div>${orderStatus(order)}<p>${t('deliveryTo')}: ${escapeHtml(order.address)}</p></section>` : ''}
    </main>`
}

function orderDetails(order) {
  return `<div class="order-details">
    <h3>${t('orderDetails')}</h3>
    <div class="order-detail-grid">
      <div><small>${t('deliveryStatus')}</small><strong>${t(statusKey(order))}</strong></div>
      <div><small>${t('paymentMethod')}</small><strong>${t(order.payment)}</strong></div>
      <div><small>${t('paymentStatus')}</small><strong>${paymentStatus(order)}</strong></div>
      <div><small>${t('orderTotal')}</small><strong>${money(order.total)}</strong></div>
    </div>
    <div class="order-lines"><strong>${t('productsOrdered')}</strong>
      ${(order.lines || []).map((line) => `<div class="order-line"><span>${(productInfo(products.find((product) => product.id === line.productId) || { id: line.productId })[0])} × ${line.quantity}</span><span>${money(line.unitPrice * line.quantity)}</span></div>`).join('')}
    </div>
    <p class="order-address"><strong>${t('deliveryTo')}:</strong> ${escapeHtml(order.address)}</p>
  </div>`
}

function accountPage() {
  const profile = state.orders[0]
  return `
    <main class="content-page"><div class="page-heading"><span class="eyebrow">${t('customerTitle')}</span><h1>${t('welcome')}</h1><p>${t('accountIntro')}</p></div>
      <div class="account-grid">
        <section class="account-card"><div class="card-title"><span class="account-icon">👤</span><h2>${t('customerProfile')}</h2></div>
          ${profile ? `<dl class="profile-details"><div><dt>${t('fullName')}</dt><dd>${escapeHtml(profile.name)}</dd></div><div><dt>${t('phone')}</dt><dd>${escapeHtml(profile.phone)}</dd></div><div><dt>${t('address')}</dt><dd>${escapeHtml(profile.address)}</dd></div></dl>` : `<div class="empty-small"><p>${t('profileUnavailable')}</p></div>`}
        </section>
        <section class="account-card">
  <div class="card-title">
    <span class="account-icon">🔔</span>
    <h2>${t('notifications')}</h2>
  </div>

  ${state.orders.length ? state.orders.map((order) => `
    <div class="notice">
      <span>✓</span>
      <div>
        <strong>${escapeHtml(order.id)}</strong>
        <p>${t('yourOrderStatus')} ${t(statusKey(order))}</p>
        <small>${formatOrderDate(order)}</small>
      </div>
    </div>
  `).join('') : `
    <div class="empty-small">
      <p>${t('noNotifications')}</p>
    </div>
  `}
</section>
      </div>
      <section class="account-card orders-card"><div class="card-title"><span class="account-icon">📦</span><div><h2>${t('myOrders')}</h2><small class="order-history-label">${t('orderHistory')}</small></div></div>
        ${state.orders.length ? state.orders.map((order) => {
          const isExpanded = state.selectedOrderId === order.id
          return `<article class="account-order">
            <div class="order-summary"><strong>${escapeHtml(order.id)}</strong><small>${formatOrderDate(order)}</small><small>${order.items} ${order.items === 1 ? t('item') : t('items')} · ${money(order.total)}</small></div>
            <div class="order-status-summary"><small>${t('deliveryStatus')}</small><span class="order-pill">${t(statusKey(order))}</span><small>${t('paymentStatus')}: ${paymentStatus(order)}</small></div>
            <div class="order-actions"><button class="text-button" data-track="${escapeHtml(order.id)}">${t('navTrack')}</button><button class="text-button" data-order-details="${escapeHtml(order.id)}" aria-expanded="${isExpanded}">${isExpanded ? t('hideDetails') : t('viewDetails')}</button></div>
          </article>${isExpanded ? orderDetails(order) : ''}`
        }).join('') : `<div class="empty-small"><p>${t('noOrders')}</p><button class="text-button" data-page="shop">${t('startShopping')} →</button></div>`}
      </section>
    </main>`
}

function successPage() {
  const order = state.orderPlaced
  return `
    <main class="content-page"><section class="success-card"><div class="success-mark">✓</div><span class="eyebrow">${t('orderPlaced')}</span><h1>${t('orderPlaced')}</h1><p>${t('orderSuccessText')}</p>
      <div class="success-order"><span>${t('orderNumber')}</span><strong>${escapeHtml(order.id)}</strong></div>
      <button class="primary-button" data-track="${escapeHtml(order.id)}">${t('trackThisOrder')} →</button>
      <button class="text-button" data-page="shop">${t('continueShopping')}</button></section></main>`
}

function adminPage() {
  return `
    <main class="content-page">
      <div class="page-heading">
        <span class="eyebrow">${t('adminPanel')}</span>
        <h1>${t('adminDashboard')}</h1>
        <p>${t('manageOrders')}</p>
      </div>

      <section class="account-card orders-card">
        <div class="card-title">
          <h2>${t('customerOrders')} (${state.orders.length})</h2>
        </div>

        ${state.orders.length ? state.orders.map((order) => `
          <article class="account-order">
            <div class="order-summary">
              <strong>${escapeHtml(order.id)}</strong>
              <small>${escapeHtml(order.name)}</small>
              <small>${escapeHtml(order.phone)}</small>
              <small>${money(order.total)}</small>
            </div>

            <div class="order-status-summary">
              <small>${t('currentStatus')}</small>
              <span class="order-pill">${t(statusKey(order))}</span>
            </div>

            <label>
              ${t('updateOrderStatus')}
              <select data-admin-status="${escapeHtml(order.id)}">
                ${orderStatusKeys.map((status, index) => `
                  <option value="${index}" ${order.stage === index ? 'selected' : ''}>
                    ${t(status)}
                  </option>
                `).join('')}
              </select>
            </label>

            <button class="primary-button"
              data-update-order="${escapeHtml(order.id)}">
              ${t('saveStatus')}
            </button>
          </article>
        `).join('') : `
          <div class="empty-small">
            <p>${t('noCustomerOrders')}</p>
          </div>
        `}
      </section>
    </main>
  `
}

function farmerProductsPage() {
  const editingProduct = products.find(
    (product) => product.id === state.editingFarmerProductId && product.isFarmerProduct
  )

  return `
    <main class="content-page">
      <div class="page-heading">
        <span class="eyebrow">${t('farmerPanel')}</span>
        <h1>${t('farmerProductManagement')}</h1>
        <p>${t('farmerIntro')}</p>
      </div>

      <form class="form-card" id="farmer-product-form">
        <h2>${editingProduct ? t('editProduct') : t('addNewProduct')}</h2>
        <label>${t('productName')}
          <input name="name" required placeholder="${t('products').potatoes[0]}" value="${editingProduct ? escapeHtml(editingProduct.name) : ''}">
        </label>
        <label>${t('description')}
          <textarea name="description">${editingProduct ? escapeHtml(editingProduct.description || '') : ''}</textarea>
        </label>
        <label>${t('price')} (₹)
          <input name="price" type="number" min="1" step="0.01" required value="${editingProduct ? editingProduct.price : ''}">
        </label>
        <label>${t('unit')}
          <select name="unit">
            <option value="kg" ${editingProduct?.unit === 'kg' ? 'selected' : ''}>${t('units').kg}</option>
            <option value="bunch" ${editingProduct?.unit === 'bunch' ? 'selected' : ''}>${t('units').bunch}</option>
            <option value="dozen" ${editingProduct?.unit === 'dozen' ? 'selected' : ''}>${t('units').dozen}</option>
            <option value="litre" ${editingProduct?.unit === 'litre' ? 'selected' : ''}>${t('units').litre}</option>
            <option value="bag" ${editingProduct?.unit === 'bag' ? 'selected' : ''}>${t('units').bag}</option>
          </select>
        </label>
        <label>${t('category')}
          <select name="category">
            <option value="vegetables" ${editingProduct?.category === 'vegetables' ? 'selected' : ''}>${t('categories').vegetables}</option>
            <option value="fruits" ${editingProduct?.category === 'fruits' ? 'selected' : ''}>${t('categories').fruits}</option>
            <option value="grains" ${editingProduct?.category === 'grains' ? 'selected' : ''}>${t('categories').grains}</option>
            <option value="dairy" ${editingProduct?.category === 'dairy' ? 'selected' : ''}>${t('categories').dairy}</option>
          </select>
        </label>
        <label>${t('availableStock')}
          <input name="stock" type="number" min="0" step="1" required value="${editingProduct ? editingProduct.stock : ''}">
        </label>
        <button class="primary-button full-width" type="submit">${editingProduct ? t('updateProduct') : t('saveProduct')}</button>
        ${editingProduct ? `<button class="text-button full-width" type="button" data-cancel-farmer-edit>${t('cancelEdit')}</button>` : ''}
      </form>

      <section class="account-card">
        <h2>${t('yourProducts')}</h2>
        ${products.filter(product => product.isFarmerProduct).map(product => `
          <article class="account-order">
            <strong>${escapeHtml(product.name)}</strong>
            <small>${money(product.price)} / ${t('units')[product.unit] || escapeHtml(product.unit)}</small>
            <small>${t('stock')}: ${Number(product.stock) || 0}</small>
            <div class="farmer-product-actions">
              <button class="text-button" type="button" data-edit-farmer-product="${escapeHtml(product.id)}">${t('editProduct')}</button>
              <button class="farmer-delete-button" type="button" data-delete-farmer-product="${escapeHtml(product.id)}">${t('deleteProduct')}</button>
            </div>
          </article>
        `).join('') || `<p>${t('noFarmerProducts')}</p>`}
      </section>
    </main>
  `
}
function render() {
  document.documentElement.lang = state.language
  document.title = t('pageTitle')
  document.querySelector('meta[name="description"]').content = t('metaDescription')
  const content = state.page === 'cart' ? cartPage()
    : state.page === 'checkout' ? checkoutPage()
      : state.page === 'tracking' ? trackingPage()
        : state.page === 'account' ? accountPage()
          : state.page === 'admin' ? adminPage()
          : state.page === 'farmer' ? farmerProductsPage()
          : state.page === 'success' ? successPage() : shopPage()
  app.innerHTML = `${header()}${content}<footer class="site-footer"><span>🌱 ${t('brand')}</span><p>${t('footerText')}</p></footer>${state.toast ? `<div class="toast" role="status">${escapeHtml(state.toast)}</div>` : ''}`
}

function notify(message) {
  state.toast = message
  render()
  window.setTimeout(() => {
    state.toast = ''
    const toast = document.querySelector('.toast')
    if (toast) toast.remove()
  }, 2200)
}

app.addEventListener('change', (event) => {
  if (event.target.id === 'language-select') {
    state.language = event.target.value
    localStorage.setItem('local-agri-mark-language', state.language)
    state.toast = ''
    render()
  }
  if (event.target.name === 'payment') state.payment = event.target.value
})

app.addEventListener('click', (event) => {
  const button = event.target.closest('button, a')
  if (!button) return
  if (button.dataset.page) {
    if (button.dataset.page === 'checkout' && !cartCount()) return
    state.page = button.dataset.page
    state.toast = ''
    render()
    window.scrollTo(0, 0)
  } else if (button.dataset.editFarmerProduct) {
    const product = products.find(
      (item) => item.id === button.dataset.editFarmerProduct && item.isFarmerProduct
    )
    if (!product) return

    state.editingFarmerProductId = product.id
    render()
    app.querySelector('#farmer-product-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else if (button.hasAttribute('data-cancel-farmer-edit')) {
    state.editingFarmerProductId = null
    render()
  } else if (button.dataset.deleteFarmerProduct) {
    const productIndex = products.findIndex(
      (item) => item.id === button.dataset.deleteFarmerProduct && item.isFarmerProduct
    )
    if (productIndex === -1 || !window.confirm(t('confirmDeleteProduct'))) return

    const [deletedProduct] = products.splice(productIndex, 1)
    delete state.cart[deletedProduct.id]
    saveFarmerProducts()
    saveCart()
    if (state.editingFarmerProductId === deletedProduct.id) {
      state.editingFarmerProductId = null
    }
    notify(t('productDeleted'))
  } else if (button.dataset.add) {
    const product = products.find((item) => item.id === button.dataset.add)
    if (!product) return

    const currentQuantity = state.cart[product.id] || 0
    const stock = availableStock(product)
    if (currentQuantity >= stock) {
      notify(`${t('stock')}: ${stock}`)
      return
    }

    state.cart[product.id] = currentQuantity + 1
    saveCart()
    notify(t('added'))
  } else if (button.dataset.category) {
    state.category = button.dataset.category
    render()
  } else if (button.dataset.quantity) {
    const id = button.dataset.quantity
    const product = products.find((item) => item.id === id)
    if (!product) return

    const change = Number(button.dataset.change)
    const currentQuantity = state.cart[id] || 0
    const nextQuantity = change > 0
      ? Math.min(currentQuantity + change, availableStock(product))
      : Math.max(0, currentQuantity + change)

    if (change > 0 && nextQuantity === currentQuantity) {
      notify(`${t('stock')}: ${availableStock(product)}`)
      return
    }

    state.cart[id] = nextQuantity
    if (!state.cart[id]) delete state.cart[id]
    saveCart()
    notify(t('cartUpdated'))
  } else if (button.dataset.remove) {
    delete state.cart[button.dataset.remove]
    saveCart()
    render()
  } else if (button.dataset.track) {
    state.trackingOrder = state.orders.find((order) => order.id === button.dataset.track) || null
    state.page = 'tracking'
    render()
    window.scrollTo(0, 0)
  } else if (button.dataset.orderDetails) {
    state.selectedOrderId = state.selectedOrderId === button.dataset.orderDetails ? null : button.dataset.orderDetails
    render()
      } else if (button.dataset.updateOrder) {
    const order = state.orders.find(
      (item) => item.id === button.dataset.updateOrder
    )

    const statusSelect = app.querySelector(
      `[data-admin-status="${button.dataset.updateOrder}"]`
    )

    if (!order || !statusSelect) return

    order.stage = Number(statusSelect.value)

    localStorage.setItem(
      'local-agri-mark-orders',
      JSON.stringify(state.orders)
    )

    notify(t('orderStatusUpdated'))
  } else if (button.hasAttribute('data-scroll-shop')) {
    document.querySelector('#shop-products')?.scrollIntoView({ behavior: 'smooth' })
  }
})

app.addEventListener('submit', (event) => {
  if (event.target.id === 'farmer-product-form') {
    event.preventDefault()

    const formData = new FormData(event.target)
    const name = String(formData.get('name') || '').trim()
    const description = String(formData.get('description') || '').trim()
    const price = Number(formData.get('price'))
    const stock = Number(formData.get('stock'))
    const unit = String(formData.get('unit') || 'kg')
    const category = String(formData.get('category') || 'vegetables')

    if (!name || !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0) {
      return notify(t('validProductDetails'))
    }

    const existingProduct = products.find(
      (product) => product.id === state.editingFarmerProductId && product.isFarmerProduct
    )
    if (existingProduct) {
      Object.assign(existingProduct, { name, description, price, unit, category, stock })
      if (state.cart[existingProduct.id] > stock) {
        if (stock > 0) state.cart[existingProduct.id] = stock
        else delete state.cart[existingProduct.id]
        saveCart()
      }
      state.editingFarmerProductId = null
      saveFarmerProducts()
      return notify(t('productUpdated'))
    }

    products.push({
      id: `farmer-${Date.now()}`,
      name,
      description,
      price,
      unit,
      category,
      stock,
      icon: '🌱',
      color: 'greens',
      isFarmerProduct: true,
    })
    saveFarmerProducts()

    event.target.reset()
    notify(t('productAdded'))
  }

  if (event.target.id === 'checkout-form') {
    event.preventDefault()
    if (state.checkoutSubmitting) return

    const formData = new FormData(event.target)
    const name = String(formData.get('name') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const address = String(formData.get('address') || '').trim()
    if (!name || !phone || !address) return notify(t('requiredFields'))
    if (!/^[+\d\s()-]{7,20}$/.test(phone)) return notify(t('phoneInvalid'))

    refreshFarmerStock()
    const stockIssue = products.find((product) => {
      const quantity = state.cart[product.id] || 0
      return quantity > 0 && quantity > availableStock(product)
    })
    if (stockIssue) {
      notify(`${t('stock')}: ${availableStock(stockIssue)}`)
      return
    }

    state.checkoutSubmitting = true
    const submitButton = event.target.querySelector('[type="submit"]')
    if (submitButton) submitButton.disabled = true

    const order = {
      id: `AGRI-${Math.floor(100000 + Math.random() * 900000)}`,
      name, phone, address,
      items: cartCount(),
      total: cartTotal(),
      payment: formData.get('payment'),
      createdAt: new Date().toISOString(),
      lines: products.filter((product) => state.cart[product.id]).map((product) => ({
        productId: product.id,
        quantity: state.cart[product.id],
        unitPrice: product.price,
      })),
      stage: 0,
    }
    state.orders.unshift(order)
    localStorage.setItem('local-agri-mark-orders', JSON.stringify(state.orders))
    state.orderPlaced = order
    state.trackingOrder = order
    state.cart = {}
    saveCart()
    state.page = 'success'
    render()
    state.checkoutSubmitting = false
    window.scrollTo(0, 0)
  }
  if (event.target.id === 'tracking-form') {
    event.preventDefault()
    const orderId = String(new FormData(event.target).get('orderNumber') || '').trim().toUpperCase()
    state.trackingOrder = state.orders.find((order) => order.id.toUpperCase() === orderId) || null
    render()
    if (!state.trackingOrder) notify(t('orderNotFound'))
  }
})

render()







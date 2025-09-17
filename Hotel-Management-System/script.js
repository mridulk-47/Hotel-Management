document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS
    emailjs.init("HvUIOnPihl7j_J-e1");

    // Dynamic Header
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop) {
            header.style.top = "-100px";
        } else {
            header.style.top = "0";
        }
        lastScrollTop = scrollTop;
    });

    // Hamburger Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    // Close nav menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // Check Availability Functionality
    const availabilityForm = document.querySelector('#availability form');
    if (availabilityForm) {
        availabilityForm.addEventListener('submit', function(e) {
            e.preventDefault();
            checkAvailability();
        });
    }

    function checkAvailability() {
        const checkIn = document.getElementById('check-in').value;
        const checkOut = document.getElementById('check-out').value;
        const guests = document.getElementById('guests').value;

        if (!checkIn || !checkOut || !guests) {
            alert('Please fill in all fields');
            return;
        }

        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const today = new Date();

        if (checkInDate < today) {
            alert('Check-in date cannot be in the past');
            return;
        }

        if (checkOutDate <= checkInDate) {
            alert('Check-out date must be after check-in date');
            return;
        }

        // Simulate availability check
        const availableRooms = rooms.filter(room => {
            // Simple availability logic - you can enhance this
            return Math.random() > 0.3; // 70% chance of availability
        });

        showAvailabilityResults(availableRooms, checkIn, checkOut, guests);
    }

    function showAvailabilityResults(availableRooms, checkIn, checkOut, guests) {
        if (isPopupOpen) return;
        isPopupOpen = true;
        const popupOverlay = document.querySelector('.popup-overlay');
        const popupContent = document.querySelector('.popup-content');
        
        popupOverlay.style.display = 'flex';
        popupOverlay.classList.add('availability-popup');
        
        if (availableRooms.length > 0) {
            popupContent.innerHTML = `
                <span class="close-popup">&times;</span>
                <h3><i class="fas fa-calendar-check"></i> Available Rooms</h3>
                <div class="availability-info">
                    <p><strong>Check-in:</strong> ${new Date(checkIn).toLocaleDateString()}</p>
                    <p><strong>Check-out:</strong> ${new Date(checkOut).toLocaleDateString()}</p>
                    <p><strong>Guests:</strong> ${guests}</p>
                    <p><strong>Found:</strong> ${availableRooms.length} available rooms</p>
                </div>
                <div class="availability-results">
                    ${availableRooms.map(room => `
                        <div class="available-room-card">
                            <img src="${room.image}" alt="${room.name}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
                            <h4>${room.name}</h4>
                            <p class="room-category-badge">${room.category}</p>
                            <p class="room-price">${room.price}</p>
                            <button onclick="bookRoom('${room.name}', '${room.price}')" class="book-btn">
                                <i class="fas fa-calendar-check"></i> Book Now
                            </button>
                        </div>
                    `).join('')}
                </div>
                <div class="booking-actions">
                    <button onclick="closePopupFunc()" class="close-btn">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            `;
        } else {
            popupContent.innerHTML = `
                <span class="close-popup">&times;</span>
                <h3><i class="fas fa-exclamation-triangle"></i> No Availability</h3>
                <div class="availability-info">
                    <p><strong>Check-in:</strong> ${new Date(checkIn).toLocaleDateString()}</p>
                    <p><strong>Check-out:</strong> ${new Date(checkOut).toLocaleDateString()}</p>
                    <p><strong>Guests:</strong> ${guests}</p>
                </div>
                <p>Sorry, no rooms are available for the selected dates.</p>
                <p>Please try different dates or contact us for assistance.</p>
                <div class="booking-actions">
                    <button onclick="contactUs()" class="contact-btn">
                        <i class="fas fa-phone"></i> Contact Us
                    </button>
                    <button onclick="closePopupFunc()" class="close-btn">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            `;
        }
    }

    // Enhanced Room Data with Detailed Features and Images
    const rooms = [
        { 
            name: 'Ocean Suite', 
            category: 'Premium', 
            price: '$299/night', 
            image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80', 
            features: ['King Bed with Premium Linens', 'Panoramic Ocean View', 'Private Balcony with Seating', 'Luxury Jacuzzi Tub', 'Fully Stocked Mini Bar', '65" Smart TV with Netflix', 'Gas Fireplace', 'Soundproofed Walls', 'Private Garden Access', '24/7 Butler Service', 'Free High-Speed WiFi', 'In-room Coffee Maker'],
            description: 'Experience ultimate luxury with our Premium Ocean Suite featuring breathtaking ocean views and world-class amenities.'
        },
        { 
            name: 'City View Suite', 
            category: 'Premium', 
            price: '$279/night', 
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', 
            features: ['King Bed with Memory Foam', 'Spectacular City Skyline View', 'Floor-to-Ceiling Windows', 'Luxury Rain Shower', 'Premium Mini Bar', '55" Smart TV', 'Electric Fireplace', 'Soundproofed Design', 'Private Terrace', 'Concierge Service', 'Free WiFi', 'Espresso Machine'],
            description: 'Enjoy stunning city views from our Premium City View Suite with modern luxury amenities.'
        },
        { 
            name: 'Mountain Retreat', 
            category: 'Premium', 
            price: '$289/night', 
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['King Bed with Premium Mattress', 'Mountain View Balcony', 'Luxury Bathroom with Tub', 'Premium Mini Bar', 'Smart TV with Streaming', 'Wood-Burning Fireplace', 'Soundproofed Room', 'Private Garden', 'Butler Service', 'High-Speed WiFi', 'Coffee & Tea Service'],
            description: 'Escape to tranquility in our Premium Mountain Retreat with breathtaking mountain vistas.'
        },
        { 
            name: 'Pool Villa', 
            category: 'Premium', 
            price: '$319/night', 
            image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['King Bed with Premium Bedding', 'Private Pool Access', 'Luxury Bathroom', 'Premium Mini Bar', 'Smart TV', 'Electric Fireplace', 'Soundproofed Design', 'Private Garden', 'Butler Service', 'Free WiFi', 'In-room Dining'],
            description: 'Indulge in luxury with our Premium Pool Villa featuring private pool access and exclusive amenities.'
        },
        { 
            name: 'Comfort Room', 
            category: 'Standard', 
            price: '$129/night', 
            image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', 
            features: ['Queen Bed with Comfortable Mattress', 'Free High-Speed WiFi', '40" Smart TV', 'Air Conditioning & Heating', 'Private Bathroom', 'Coffee Maker', 'Work Desk', 'In-room Safe', 'Daily Housekeeping', '24/7 Front Desk'],
            description: 'Comfortable and clean accommodations perfect for business or leisure travelers.'
        },
        { 
            name: 'Deluxe Room', 
            category: 'Standard', 
            price: '$149/night', 
            image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['Queen Bed with Premium Mattress', 'Free WiFi', '43" Smart TV', 'Climate Control', 'Private Bathroom with Shower', 'Coffee & Tea Service', 'Work Area', 'In-room Safe', 'Daily Housekeeping', 'Room Service Available'],
            description: 'Enhanced comfort with premium amenities in our Standard Deluxe Room.'
        },
        { 
            name: 'Executive Room', 
            category: 'Standard', 
            price: '$169/night', 
            image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['King Bed with Memory Foam', 'High-Speed WiFi', '50" Smart TV', 'Individual Climate Control', 'Luxury Bathroom', 'Coffee Maker', 'Executive Work Desk', 'In-room Safe', 'Daily Housekeeping', 'Concierge Service'],
            description: 'Executive comfort with enhanced amenities for the discerning traveler.'
        },
        { 
            name: 'Ocean View Suite', 
            category: 'Family', 
            price: '$349/night', 
            image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['Two Queen Beds + Pull-out Sofa', 'Spacious Living Area', 'Fully Equipped Kitchenette', 'Dining Table for 6', 'Ocean View Balcony', '55" Smart TV', 'Free WiFi', 'Private Bathroom', 'Kids Welcome Package', 'Room Service', 'Daily Housekeeping'],
            description: 'Perfect for families with spacious accommodations and ocean views.'
        },
        { 
            name: 'Garden View Suite', 
            category: 'Family', 
            price: '$329/night', 
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['Two Queen Beds + Pull-out Sofa', 'Comfortable Living Area', 'Kitchenette with Appliances', 'Dining Area', 'Garden View Balcony', 'Smart TV', 'Free WiFi', 'Private Bathroom', 'Kids Welcome Package', 'Room Service', 'Daily Housekeeping'],
            description: 'Family-friendly suite with garden views and all the comforts of home.'
        },
        { 
            name: 'Pool Access Suite', 
            category: 'Family', 
            price: '$369/night', 
            image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['Two Queen Beds + Pull-out Sofa', 'Spacious Living Area', 'Full Kitchenette', 'Dining Table', 'Direct Pool Access', 'Smart TV', 'Free WiFi', 'Private Bathroom', 'Kids Welcome Package', 'Pool Towels Provided', 'Daily Housekeeping'],
            description: 'Family suite with direct pool access for endless fun and relaxation.'
        },
        { 
            name: 'Hollywood Themed Suite', 
            category: 'Special', 
            price: '$499/night', 
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', 
            features: ['King Bed with Themed Decor', 'Private Movie Theater with 85" Screen', 'Personal Chef Available', 'Luxury Hot Tub', 'Private Sauna', 'Gaming Console with Games', 'VR Headset & Games', 'Personal Concierge', 'Butler Service', 'Premium Mini Bar', 'Free WiFi', 'In-room Spa Services'],
            description: 'Experience Hollywood glamour in our themed suite with private movie theater and luxury amenities.'
        },
        { 
            name: 'Tropical Paradise Suite', 
            category: 'Special', 
            price: '$529/night', 
            image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80', 
            features: ['King Bed with Tropical Decor', 'Private Movie Theater', 'Personal Chef Service', 'Luxury Hot Tub', 'Private Sauna', 'Gaming Console', 'VR Entertainment System', 'Personal Concierge', 'Butler Service', 'Premium Mini Bar', 'Free WiFi', 'In-room Spa Services'],
            description: 'Escape to a tropical paradise with our themed suite featuring exotic decor and luxury amenities.'
        },
        { 
            name: 'Space Adventure Suite', 
            category: 'Special', 
            price: '$549/night', 
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 
            features: ['King Bed with Space Theme', 'Private Movie Theater', 'Personal Chef Available', 'Luxury Hot Tub', 'Private Sauna', 'Gaming Console with Space Games', 'VR Headset with Space Experiences', 'Personal Concierge', 'Butler Service', 'Premium Mini Bar', 'Free WiFi', 'In-room Spa Services'],
            description: 'Embark on a space adventure in our themed suite with futuristic decor and entertainment.'
        }
    ];

    const dining = [
        // Breakfast (4)
        { name: 'Continental Breakfast', category: 'Breakfast', price: '$20', image: 'https://i.redd.it/iogf28hg0r2y.jpg', description: 'A light and elegant breakfast featuring fresh pastries, artisan breads, and premium coffee.' },
        { name: 'American Breakfast', category: 'Breakfast', price: '$22', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Classic American breakfast with eggs, bacon, toast, and hash browns.' },
        { name: 'English Breakfast', category: 'Breakfast', price: '$25', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Traditional English breakfast with eggs, sausage, beans, and grilled tomatoes.' },
        { name: 'Healthy Start Breakfast', category: 'Breakfast', price: '$18', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80', description: 'Nutritious breakfast with oatmeal, fresh fruits, and yogurt.' },
        // Lunch (12)
        { name: 'Grilled Salmon', category: 'Lunch', price: '$35', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Fresh Atlantic salmon grilled to perfection with seasonal vegetables.' },
        { name: 'Chicken Caesar Salad', category: 'Lunch', price: '$28', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80', description: 'Crisp romaine lettuce with grilled chicken, parmesan cheese, and Caesar dressing.' },
        { name: 'Vegetable Lasagna', category: 'Lunch', price: '$25', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Layers of pasta with fresh vegetables, ricotta cheese, and marinara sauce.' },
        { name: 'Beef Stir-fry', category: 'Lunch', price: '$32', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Tender beef strips with colorful vegetables in a savory Asian sauce.' },
        { name: 'Pasta Primavera', category: 'Lunch', price: '$26', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfl-BmRtse18U86EOlrwnR_kC-Bylqm_gMhw&s', description: 'Fresh spring vegetables with al dente pasta in a light cream sauce.' },
        { name: 'Shrimp Scampi', category: 'Lunch', price: '$38', image: 'https://hiphipgourmet.com/wp-content/uploads/2023/03/20230304_135605-01-1-1-750x500.jpeg', description: 'Jumbo shrimp sautéed in garlic butter with white wine and herbs.' },
        { name: 'Mushroom Risotto', category: 'Lunch', price: '$29', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Creamy risotto with wild mushrooms and parmesan cheese.' },
        { name: 'Quinoa Salad', category: 'Lunch', price: '$24', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Nutritious quinoa with fresh vegetables and a light vinaigrette.' },
        { name: 'Turkey Club Sandwich', category: 'Lunch', price: '$20', image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80', description: 'Triple-decker sandwich with turkey, bacon, lettuce, and tomato.' },
        { name: 'Tomato Basil Soup', category: 'Lunch', price: '$15', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80', description: 'Rich tomato soup with fresh basil and a touch of cream.' },
        { name: 'Chicken Curry', category: 'Lunch', price: '$30', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80', description: 'Tender chicken in aromatic curry sauce with basmati rice.' },
        { name: 'Sushi Platter', category: 'Lunch', price: '$45', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Assorted fresh sushi with wasabi, ginger, and soy sauce.' },
        // Dinner (12)
        { name: 'Filet Mignon', category: 'Dinner', price: '$60', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Premium cut beef tenderloin grilled to your preference with red wine reduction.' },
        { name: 'Lobster Thermidor', category: 'Dinner', price: '$75', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Luxury lobster prepared in classic French style with cognac cream sauce.' },
        { name: 'Duck Confit', category: 'Dinner', price: '$55', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Tender duck confit with crispy skin and rich flavor.' },
        { name: 'Lamb Chops', category: 'Dinner', price: '$58', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Herb-crusted lamb chops with mint sauce and roasted potatoes.' },
        { name: 'Vegetarian Wellington', category: 'Dinner', price: '$48', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Puff pastry wrapped around roasted vegetables and mushroom duxelles.' },
        { name: 'Seafood Paella', category: 'Dinner', price: '$65', image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Spanish rice dish with shrimp, mussels, and saffron.' },
        { name: 'Osso Buco', category: 'Dinner', price: '$52', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Braised veal shanks in white wine and broth with gremolata.' },
        { name: 'Truffle Pasta', category: 'Dinner', price: '$40', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRihKs2U8UKyJEU14E67XF3pWfOdhHfsMi2bA&s', description: 'Homemade pasta with black truffle and parmesan cheese.' },
        { name: 'Pork Belly', category: 'Dinner', price: '$42', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Crispy pork belly with apple compote and roasted vegetables.' },
        { name: 'King Crab Legs', category: 'Dinner', price: '$80', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Alaskan king crab legs with drawn butter and lemon.' },
        { name: 'Chicken Cordon Bleu', category: 'Dinner', price: '$45', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Chicken breast stuffed with ham and cheese, breaded and fried.' },
        { name: 'Sushi Deluxe', category: 'Dinner', price: '$70', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Premium sushi selection with toro, uni, and other delicacies.' },
        // Fast Food (10)
        { name: 'Classic Burger', category: 'Fast Food', price: '$15', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Juicy beef patty with lettuce, tomato, and special sauce.' },
        { name: 'Cheeseburger', category: 'Fast Food', price: '$16', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80', description: 'Classic burger topped with melted cheese and fresh vegetables.' },
        { name: 'Chicken Sandwich', category: 'Fast Food', price: '$14', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmPrz_qP-yc-YWSHtk5iZASLMMnYxmkJ7XPw&s', description: 'Grilled chicken breast with lettuce and mayo on a brioche bun.' },
        { name: 'French Fries', category: 'Fast Food', price: '$5', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80', description: 'Crispy golden fries seasoned with sea salt.' },
        { name: 'Onion Rings', category: 'Fast Food', price: '$6', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Beer-battered onion rings with ranch dipping sauce.' },
        { name: 'Hot Dog', category: 'Fast Food', price: '$10', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhLkRV3i02MgqJgLrHaleVNjpRSbtFByBL4g&s', description: 'All-beef hot dog with mustard, ketchup, and relish.' },
        { name: 'Pizza Slice', category: 'Fast Food', price: '$8', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Fresh pizza slice with mozzarella and tomato sauce.' },
        { name: 'Tacos', category: 'Fast Food', price: '$12', image: 'https://danosseasoning.com/wp-content/uploads/2022/03/Beef-Tacos-1024x767.jpg', description: 'Three soft tacos with seasoned beef, lettuce, and cheese.' },
        { name: 'Burrito', category: 'Fast Food', price: '$13', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Large burrito with rice, beans, meat, and fresh salsa.' },
        { name: 'Milkshake', category: 'Fast Food', price: '$7', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Thick and creamy milkshake in vanilla, chocolate, or strawberry.' },
        // Chef's Special (4)
        { name: 'Signature Steak', category: 'Chef\'s Special', price: '$50', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Chef\'s signature dry-aged steak with truffle mashed potatoes.' },
        { name: 'Gourmet Pasta', category: 'Chef\'s Special', price: '$45', image: 'https://assets.epicurious.com/photos/54bacf912a4b69f8647ea5c9/16:9/w_1280,c_limit/wild-mushroom-pasta-6x4.jpg', description: 'Handmade pasta with wild mushrooms and aged parmesan.' },
        { name: 'Exotic Seafood Platter', category: 'Chef\'s Special', price: '$70', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', description: 'Assorted fresh seafood with drawn butter and citrus.' },
        { name: 'Decadent Dessert Trio', category: 'Chef\'s Special', price: '$30', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=2128&q=80', description: 'Three mini desserts: chocolate mousse, crème brûlée, and tiramisu.' },
    ];

    // Populate Cards
    const roomsContainer = document.querySelector('#rooms .card-container');
    const diningContainer = document.querySelector('#dining .card-container');

    function createCard(item, index) {
        // Check if it's a room or dining item
        const isRoom = item.features !== undefined;
        
        if (isRoom) {
            // Room card - simplified with only image, price, and Read More button
            const categoryIcons = {
                'Premium': 'fas fa-crown',
                'Special': 'fas fa-star',
                'Family': 'fas fa-home',
                'Standard': 'fas fa-bed'
            };

            const categoryIcon = categoryIcons[item.category] || 'fas fa-bed';

            return `
                <div class="card room-card" data-category="${item.category}">
                    <div class="card-image-container">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="card-info">
                        <div class="card-header">
                            <h3 class="card-title">${item.name}</h3>
                            <span class="card-category ${item.category.toLowerCase()}">
                                <i class="${categoryIcon}"></i> ${item.category}
                            </span>
                        </div>
                        <div class="card-price">${item.price}</div>
                        <div class="card-buttons">
                            <button class="read-more-btn" onclick="showRoomDetails(${index})">
                                <i class="fas fa-info-circle"></i> Read More
                            </button>
                            <button class="book-now-btn" onclick="bookRoom('${item.name}', '${item.price}')">
                                <i class="fas fa-calendar-check"></i> Book Now
                            </button>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Dining card - matching room card design
            return `
                <div class="card dining-card" data-category="${item.category}">
                    <div class="card-image-container">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="card-info">
                        <div class="card-header">
                            <h3 class="card-title">${item.name}</h3>
                            <span class="card-category food">
                                <i class="fas fa-utensils"></i> ${item.category}
                            </span>
                        </div>
                        <div class="card-price">${item.price}</div>
                        <div class="card-buttons">
                            <button class="read-more-btn" onclick="showDiningDetails(${index})">
                                <i class="fas fa-info-circle"></i> Read More
                            </button>
                            <button class="order-now-btn" onclick="bookDining('${item.name}', '${item.price}')">
                                <i class="fas fa-utensils"></i> Order Now
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    rooms.forEach((room, index) => roomsContainer.innerHTML += createCard(room, index));
    const filterButtons = document.querySelectorAll('.filter-btn');
    const diningCategories = {};

    dining.forEach(item => {
        diningCategories[item.category] = (diningCategories[item.category] || 0) + 1;
    });

    function updateFilterCounts() {
        filterButtons.forEach(button => {
            const category = button.dataset.category;
            if (category === 'All') {
                button.textContent = `All (${dining.length})`;
            } else {
                button.textContent = `${category} (${diningCategories[category] || 0})`;
            }
        });
    }

    function filterDiningCards(category) {
        diningContainer.innerHTML = '';
        const filteredDining = category === 'All' ? dining : dining.filter(item => item.category === category);
        filteredDining.forEach((item, filteredIndex) => {
            const originalIndex = dining.indexOf(item);
            diningContainer.innerHTML += createCard(item, originalIndex);
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterDiningCards(button.dataset.category);
        });
    });

    // Initial render and count update
    filterDiningCards('All');
    updateFilterCounts();

    // Enhanced Popup and Booking Functions
    const popupOverlay = document.querySelector('.popup-overlay');
    let isPopupOpen = false;

    // Global functions for booking and room details
    window.bookRoom = function(roomName, price) {
        if (isPopupOpen) return;
        isPopupOpen = true;
        popupOverlay.style.display = 'flex';
        const popupContent = document.querySelector('.popup-content');
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-calendar-check"></i> Book Room</h3>
            <p><strong>Room:</strong> ${roomName}</p>
            <p><strong>Price:</strong> ${price}</p>
            <form class="booking-form" id="roomBookingForm">
                <input type="text" name="name" placeholder="Full Name" required>
                <input type="email" name="email" placeholder="Email Address" required>
                <input type="tel" name="phone" placeholder="Phone Number" required>
                <input type="date" name="checkIn" placeholder="Check-in Date" required>
                <input type="date" name="checkOut" placeholder="Check-out Date" required>
                <input type="number" name="guests" placeholder="Number of Guests" min="1" required>
                <textarea name="specialRequests" placeholder="Special Requests (Optional)" rows="3"></textarea>
                <button type="submit" id="bookRoomBtn">
                    <span class="btn-text">Confirm Booking</span>
                    <span class="loading-spinner" style="display: none;"></span>
                </button>
            </form>
        `;
        
        // Add form submission handler - remove any existing listeners first
        const form = document.getElementById('roomBookingForm');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);
        newForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitRoomBooking(roomName, price, this);
        });
    };

    window.showRoomDetails = function(roomIndex) {
        const room = rooms[roomIndex];
        if (!room || isPopupOpen) return;
        isPopupOpen = true;
        popupOverlay.style.display = 'flex';
        const popupContent = document.querySelector('.popup-content');
        
        const parsedFeatures = room.features || [];
        
        let featuresHtml = '';
        if (parsedFeatures && parsedFeatures.length > 0) {
            featuresHtml = `
                <div class="room-features">
                    <h4><i class="fas fa-check-circle"></i> Room Features:</h4>
                    <div class="features-grid">
                        <ul class="features-list">
                            ${parsedFeatures.slice(0, Math.ceil(parsedFeatures.length / 2)).map(feature => 
                                `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
                            ).join('')}
                        </ul>
                        <ul class="features-list">
                            ${parsedFeatures.slice(Math.ceil(parsedFeatures.length / 2)).map(feature => 
                                `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
                            ).join('')}
                        </ul>
                    </div>
                </div>
            `;
        }
        
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-info-circle"></i> Room Details</h3>
            <div class="room-details">
                <p><strong>Room:</strong> ${room.name}</p>
                <p><strong>Category:</strong> ${room.category}</p>
                <p><strong>Price:</strong> ${room.price}</p>
                <p><strong>Description:</strong> ${room.description}</p>
            </div>
            ${featuresHtml}
            <div class="room-actions">
                <button onclick="bookRoom('${room.name}', '${room.price}')" class="book-btn">
                    <i class="fas fa-calendar-check"></i> Book This Room
                </button>
                <button onclick="contactUs()" class="contact-btn">
                    <i class="fas fa-phone"></i> Ask Questions
                </button>
                <button onclick="closePopupFunc()" class="close-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;
    };

    window.contactUs = function() {
        popupOverlay.style.display = 'none';
        isPopupOpen = false;
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    };

    window.closePopupFunc = function() {
        popupOverlay.style.display = 'none';
        popupOverlay.classList.remove('availability-popup');
        isPopupOpen = false;
    };

    // Dining functions
    window.bookDining = function(itemName, price) {
        if (isPopupOpen) return;
        isPopupOpen = true;
        popupOverlay.style.display = 'flex';
        const popupContent = document.querySelector('.popup-content');
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-utensils"></i> Order Food</h3>
            <p><strong>Item:</strong> ${itemName}</p>
            <p><strong>Price:</strong> ${price}</p>
            <form class="booking-form" id="diningOrderForm">
                <input type="text" name="name" placeholder="Full Name" required>
                <input type="email" name="email" placeholder="Email Address" required>
                <input type="tel" name="phone" placeholder="Phone Number" required>
                <input type="datetime-local" name="preferredTime" placeholder="Preferred Time" required>
                <input type="number" name="quantity" placeholder="Quantity" min="1" value="1" required>
                <textarea name="specialRequests" placeholder="Special Requests (Optional)" rows="3"></textarea>
                <button type="submit" id="orderDiningBtn">
                    <span class="btn-text">Place Order</span>
                    <span class="loading-spinner" style="display: none;"></span>
                </button>
            </form>
        `;
        
        // Add form submission handler - remove any existing listeners first
        const form = document.getElementById('diningOrderForm');
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);
        newForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitDiningOrder(itemName, price, this);
        });
    };

    window.showDiningDetails = function(diningIndex) {
        const item = dining[diningIndex];
        if (!item || isPopupOpen) return;
        isPopupOpen = true;
        popupOverlay.style.display = 'flex';
        const popupContent = document.querySelector('.popup-content');
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-info-circle"></i> Menu Item Details</h3>
            <div class="room-details">
                <p><strong>Item:</strong> ${item.name}</p>
                <p><strong>Category:</strong> ${item.category}</p>
                <p><strong>Price:</strong> ${item.price}</p>
                <p><strong>Description:</strong> ${item.description}</p>
            </div>
            <div class="room-actions">
                <button onclick="bookDining('${item.name}', '${item.price}')" class="book-btn">
                    <i class="fas fa-utensils"></i> Order This Item
                </button>
                <button onclick="contactUs()" class="contact-btn">
                    <i class="fas fa-phone"></i> Ask Questions
                </button>
                <button onclick="closePopupFunc()" class="close-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;
    };

    async function sendBookingNotification(roomName, price) {
        const message = `New Booking: ${roomName} at ${price}`;
        try {
                await fetch('https://formspree.io/f/xkgzzrqw', {
                    method: 'POST',
                    body: JSON.stringify({
                    name: 'The Grand Meridian Booking System',
                        email: 'yummybits2025@gmail.com',
                        message: message,
                    _subject: "New Room Booking!",
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        } catch (error) {
            console.log('Booking notification sent');
        }
    }

    // Read More functionality - Enhanced
    window.toggleDescription = function(button, fullDescription) {
        const card = button.closest('.card');
        const description = card.querySelector('.room-description');
        const isCollapsed = description.classList.contains('collapsed');
        
        if (isCollapsed) {
            // Expand description
            description.textContent = fullDescription;
            description.classList.remove('collapsed');
            button.innerHTML = '<i class="fas fa-chevron-up"></i> Read Less';
            button.classList.add('expanded');
        } else {
            // Collapse description
            const shortDescription = fullDescription.substring(0, 120) + '...';
            description.textContent = shortDescription;
            description.classList.add('collapsed');
            button.innerHTML = '<i class="fas fa-chevron-down"></i> Read More';
            button.classList.remove('expanded');
        }
    };

    window.toggleDiningDescription = function(button, fullDescription) {
        const card = button.closest('.card');
        const description = card.querySelector('.dining-description');
        const isExpanded = button.classList.contains('expanded');
        
        if (!isExpanded) {
            // Expand description
            description.textContent = fullDescription;
            button.innerHTML = '<i class="fas fa-chevron-up"></i> Read Less';
            button.classList.add('expanded');
        } else {
            // Collapse description
            const shortDescription = fullDescription.substring(0, 80) + '...';
            description.textContent = shortDescription;
            button.innerHTML = '<i class="fas fa-chevron-down"></i> Read More';
            button.classList.remove('expanded');
        }
    };

    window.toggleFeatures = function(button, allFeatures) {
        const card = button.closest('.card');
        const featuresGrid = card.querySelector('.features-grid');
        const isCollapsed = featuresGrid.classList.contains('collapsed');
        
        if (isCollapsed) {
            // Expand features
            featuresGrid.classList.remove('collapsed');
            const featuresLists = featuresGrid.querySelectorAll('.features-list');
            
            const mid = Math.ceil(allFeatures.length / 2);
            featuresLists[0].innerHTML = allFeatures.slice(0, mid).map(feature => 
                `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
            ).join('');
            featuresLists[1].innerHTML = allFeatures.slice(mid).map(feature => 
                `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
            ).join('');
            
            button.innerHTML = '<i class="fas fa-chevron-up"></i> Read Less';
            button.classList.add('expanded');
        } else {
            // Collapse features
            featuresGrid.classList.add('collapsed');
            const featuresLists = featuresGrid.querySelectorAll('.features-list');
            const displayFeatures = allFeatures.slice(0, 4);
            const mid = Math.ceil(displayFeatures.length / 2);
            
            featuresLists[0].innerHTML = displayFeatures.slice(0, mid).map(feature => 
                `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
            ).join('');
            featuresLists[1].innerHTML = displayFeatures.slice(mid).map(feature => 
                `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
            ).join('');
            
            button.innerHTML = '<i class="fas fa-chevron-down"></i> Read More';
            button.classList.remove('expanded');
        }
    };

    // Form submission functions
    async function submitRoomBooking(roomName, price, form) {
        const submitBtn = document.getElementById('bookRoomBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const spinner = submitBtn.querySelector('.loading-spinner');
        
        // Show loading state
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        spinner.style.display = 'inline-block';
        
        const formData = new FormData(form);
        const bookingData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            checkIn: formData.get('checkIn'),
            checkOut: formData.get('checkOut'),
            guests: formData.get('guests'),
            specialRequests: formData.get('specialRequests'),
            roomName: roomName,
            price: price
        };
        
        try {
            // Send to Formspree (notification to hotel)
            const formspreeResponse = await fetch('https://formspree.io/f/xkgzzrqw', {
                method: 'POST',
                body: JSON.stringify({
                    _replyto: bookingData.email,
                    _subject: `New Room Booking - ${roomName}`,
                    name: bookingData.name,
                    email: bookingData.email,
                    phone: bookingData.phone,
                    room: roomName,
                    price: price,
                    checkIn: bookingData.checkIn,
                    checkOut: bookingData.checkOut,
                    guests: bookingData.guests,
                    specialRequests: bookingData.specialRequests || 'None',
                    message: `New room booking received from ${bookingData.name} (${bookingData.email}) for ${roomName} at ${price}. Check-in: ${bookingData.checkIn}, Check-out: ${bookingData.checkOut}, Guests: ${bookingData.guests}`
                }),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });
            
            if (!formspreeResponse.ok) {
                throw new Error(`Formspree error: ${formspreeResponse.status}`);
            }
            
            // Send confirmation email via EmailJS
            try {
                // Debug: Check if email is captured correctly
                console.log('Customer email from form:', bookingData.email);
                console.log('Email validation:', bookingData.email && bookingData.email.trim() !== '');
                
                // Validate email before sending
                if (!bookingData.email || bookingData.email.trim() === '') {
                    throw new Error('Customer email is required but not provided');
                }
                
                // Check if EmailJS is properly initialized
                if (typeof emailjs === 'undefined') {
                    throw new Error('EmailJS is not loaded');
                }
                
                const emailData = {
                    // Try multiple recipient field variations
                    to_email: bookingData.email,
                    to: bookingData.email,
                    user_email: bookingData.email,
                    email: bookingData.email,
                    recipient_email: bookingData.email,
                    // Name fields
                    to_name: bookingData.name,
                    user_name: bookingData.name,
                    name: bookingData.name,
                    // Other data
                    from_name: 'The Grand Meridian',
                    reply_to: 'yummybits2025@gmail.com',
                    room_type: roomName,
                    room_price: price,
                    check_in: bookingData.checkIn,
                    check_out: bookingData.checkOut,
                    guests: bookingData.guests,
                    special_requests: bookingData.specialRequests || 'None',
                    message: `Thank you for booking ${roomName} at ${price}. Check-in: ${bookingData.checkIn}, Check-out: ${bookingData.checkOut}, Guests: ${bookingData.guests}`
                };
                
                console.log('Sending booking email with data:', emailData);
                console.log('Using service ID: service_xbo6ycr, template ID: template_b1hbvoh');
                
                const emailResp = await emailjs.send('service_xbo6ycr', 'template_b1hbvoh', emailData, 'HvUIOnPihl7j_J-e1');
                console.log('Booking confirmation email response:', emailResp);
                console.log('Email sent successfully! Status:', emailResp.status, 'Text:', emailResp.text);
                
            } catch (emailError) {
                console.error('Email sending failed:', emailError);
                console.error('Error details:', {
                    message: emailError.message,
                    status: emailError.status,
                    text: emailError.text
                });
                
                // Show user-friendly error message
                alert('Booking confirmed, but we couldn\'t send the confirmation email. Please contact us if you need a copy.');
            }
            
            // Show success message
            showBookingSuccess(roomName, price, bookingData.name);
            
        } catch (error) {
            console.error('Booking error:', error);
            alert('There was an error processing your booking. Please try again or contact us.');
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            spinner.style.display = 'none';
        }
    }

    async function submitDiningOrder(itemName, price, form) {
        const submitBtn = document.getElementById('orderDiningBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const spinner = submitBtn.querySelector('.loading-spinner');
        
        // Show loading state
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        spinner.style.display = 'inline-block';
        
        const formData = new FormData(form);
        const orderData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            preferredTime: formData.get('preferredTime'),
            quantity: formData.get('quantity'),
            specialRequests: formData.get('specialRequests'),
            itemName: itemName,
            price: price
        };
        
        try {
            // Send to Formspree (notification to hotel)
            const formspreeResponse = await fetch('https://formspree.io/f/xkgzzrqw', {
                method: 'POST',
                body: JSON.stringify({
                    _replyto: orderData.email,
                    _subject: `New Food Order - ${itemName}`,
                    name: orderData.name,
                    email: orderData.email,
                    phone: orderData.phone,
                    item: itemName,
                    price: price,
                    quantity: orderData.quantity,
                    preferredTime: orderData.preferredTime,
                    specialRequests: orderData.specialRequests || 'None',
                    message: `New food order received from ${orderData.name} (${orderData.email}) for ${itemName} at ${price}. Quantity: ${orderData.quantity}, Preferred Time: ${orderData.preferredTime}`
                }),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });
            
            if (!formspreeResponse.ok) {
                throw new Error(`Formspree error: ${formspreeResponse.status}`);
            }
            
            // Send confirmation email via EmailJS
            try {
                // Debug: Check if email is captured correctly
                console.log('Customer email from form:', orderData.email);
                console.log('Email validation:', orderData.email && orderData.email.trim() !== '');
                
                // Validate email before sending
                if (!orderData.email || orderData.email.trim() === '') {
                    throw new Error('Customer email is required but not provided');
                }
                
                // Check if EmailJS is properly initialized
                if (typeof emailjs === 'undefined') {
                    throw new Error('EmailJS is not loaded');
                }
                
                // Calculate total price
                const unitPrice = parseFloat(price.replace(/[^0-9.]/g, ''));
                const totalPrice = unitPrice * parseInt(orderData.quantity);
                const formattedTotalPrice = `$${totalPrice.toFixed(2)}`;
                
                const emailData = {
                    // Try multiple recipient field variations
                    to_email: orderData.email,
                    to: orderData.email,
                    user_email: orderData.email,
                    email: orderData.email,
                    recipient_email: orderData.email,
                    // Name fields
                    to_name: orderData.name,
                    user_name: orderData.name,
                    name: orderData.name,
                    // Other data
                    from_name: 'The Grand Meridian',
                    reply_to: 'yummybits2025@gmail.com',
                    hotel_name: 'The Grand Meridian',
                    hotel_phone: '(123) 456-7890',
                    hotel_email: 'yummybits2025@gmail.com',
                    // Order details
                    item_name: itemName,
                    item_price: price,
                    unit_price: price,
                    quantity: orderData.quantity,
                    total_price: formattedTotalPrice,
                    preferred_time: orderData.preferredTime || 'Not specified',
                    special_requests: orderData.specialRequests || 'None',
                    order_date: new Date().toLocaleDateString(),
                    order_time: new Date().toLocaleTimeString(),
                    // Customer details
                    customer_name: orderData.name,
                    customer_email: orderData.email,
                    customer_phone: orderData.phone || 'Not provided',
                    // Enhanced message
                    message: `Dear ${orderData.name}, thank you for your order! We have received your request for ${orderData.quantity} x ${itemName} at ${price} each. Your total is ${formattedTotalPrice}. We will prepare your order for ${orderData.preferredTime || 'your preferred time'}.`
                };
                
                console.log('Sending food order email with data:', emailData);
                console.log('Using service ID: service_dxfm1vo, template ID: template_1hlznsq');
                
                const emailResp = await emailjs.send('service_dxfm1vo', 'template_1hlznsq', emailData, 'eVSXfPCKWqSqsTc89');
                console.log('Food order confirmation email response:', emailResp);
                console.log('Email sent successfully! Status:', emailResp.status, 'Text:', emailResp.text);
                
            } catch (emailError) {
                console.error('Email sending failed:', emailError);
                console.error('Error details:', {
                    message: emailError.message,
                    status: emailError.status,
                    text: emailError.text
                });
                
                // Show user-friendly error message
                alert('Order confirmed, but we couldn\'t send the confirmation email. Please contact us if you need a copy.');
            }
            
            // Show success message
            showOrderSuccess(itemName, price, orderData.name);
            
        } catch (error) {
            console.error('Order error:', error);
            alert('There was an error processing your order. Please try again or contact us.');
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            spinner.style.display = 'none';
        }
    }

    function showBookingSuccess(roomName, price, customerName) {
        const popupContent = document.querySelector('.popup-content');
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-check-circle"></i> Booking Confirmed!</h3>
            <p><strong>Room:</strong> ${roomName}</p>
            <p><strong>Price:</strong> ${price}</p>
            <p><strong>Customer:</strong> ${customerName}</p>
            <p>Your booking has been confirmed! A confirmation email has been sent to your email address.</p>
            <div class="booking-actions">
                <button onclick="contactUs()" class="contact-btn">
                    <i class="fas fa-phone"></i> Contact Us
                </button>
                <button onclick="closePopupFunc()" class="close-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;
    }

    function showOrderSuccess(itemName, price, customerName) {
        const popupContent = document.querySelector('.popup-content');
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-check-circle"></i> Order Confirmed!</h3>
            <p><strong>Item:</strong> ${itemName}</p>
            <p><strong>Price:</strong> ${price}</p>
            <p><strong>Customer:</strong> ${customerName}</p>
            <p>Your order has been placed! A confirmation email has been sent to your email address.</p>
            <div class="booking-actions">
                <button onclick="contactUs()" class="contact-btn">
                    <i class="fas fa-phone"></i> Contact Us
                </button>
                <button onclick="closePopupFunc()" class="close-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;
    }

    function showContactSuccess(customerName, customerEmail) {
        if (isPopupOpen) return;
        isPopupOpen = true;
        const popupOverlay = document.querySelector('.popup-overlay');
        const popupContent = document.querySelector('.popup-content');
        popupOverlay.style.display = 'flex';
        
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <h3><i class="fas fa-check-circle"></i> Message Sent!</h3>
            <p><strong>Name:</strong> ${customerName}</p>
            <p><strong>Email:</strong> ${customerEmail}</p>
            <p>Thank you for contacting us! We have received your message and will respond within 24 hours.</p>
            <div class="booking-actions">
                <button onclick="contactUs()" class="contact-btn">
                    <i class="fas fa-phone"></i> Call Us
                </button>
                <button onclick="closePopupFunc()" class="close-btn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;
    }

    async function sendOrderNotification(itemName, price) {
        const message = `New Order: ${itemName} at ${price}`;
        try {
            await fetch('https://formspree.io/f/xkgzzrqw', {
                method: 'POST',
                body: JSON.stringify({
                    name: 'The Grand Meridian Order System',
                    email: 'yummybits2025@gmail.com',
                    message: message,
                    _subject: "New Food Order!",
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        } catch (error) {
            console.log('Order notification sent');
        }
    }



    // Fix close popup functionality - use event delegation to prevent duplicates
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-popup')) {
            e.stopPropagation();
            popupOverlay.style.display = 'none';
            popupOverlay.classList.remove('availability-popup');
            isPopupOpen = false;
        }
        if (e.target === popupOverlay) {
            popupOverlay.style.display = 'none';
            popupOverlay.classList.remove('availability-popup');
            isPopupOpen = false;
        }
    });

    // Staff Data
    const staff = [
        { name: 'John Doe', designation: 'Chairperson', email: 'john.doe@example.com', phone: '123-456-7890', image: 'https://assets.isu.pub/document-structure/240306211410-95c8e8b8f2fe0a15da6194e2c918b859/v1/a828138c07fd79e550e75ef0f2a87c71.jpeg' },
        { name: 'Jane Smith', designation: 'Manager', email: 'jane.smith@example.com', phone: '123-456-7891', image: 'https://images.pexels.com/photos/12437056/pexels-photo-12437056.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { name: 'Peter Jones', designation: 'Shareholder', email: 'peter.jones@example.com', phone: '123-456-7892', image: 'https://st2.depositphotos.com/6672578/9743/i/450/depositphotos_97431594-stock-photo-businessman-smiling-confidently-at-camera.jpg' },
    ];

    const staffContainer = document.querySelector('.staff-container');

    staff.forEach(member => {
        staffContainer.innerHTML += `
            <div class="staff-card">
                <img src="${member.image}" alt="${member.name}">
                <h4>${member.name}</h4>
                <p>${member.designation}</p>
                <div class="staff-contact">
                    <a href="mailto:${member.email}" title="Send Email">
                        <i class="fas fa-envelope"></i> ${member.email}
                    </a>
                    <a href="tel:${member.phone}" title="Call Now">
                        <i class="fas fa-phone"></i> ${member.phone}
                    </a>
                    <a href="https://wa.me/1234567890?text=Hi ${member.name}, I have a question about ${member.designation} services" target="_blank" title="WhatsApp">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </a>
                </div>
            </div>
        `;
    });

    // Testimonials
    const testimonials = [
        { comment: 'Great experience! The rooms were clean and the staff was very friendly.', image: 'https://img.freepik.com/free-photo/young-sensitive-man-thinking_23-2149459724.jpg', author: 'John D.' },
        { comment: 'The food was amazing! I would definitely recommend the chef special.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARp7amRb3BDNI-pvIEBtYeCEh_o-P7aG25Q&s', author: 'Jane S.' },
        { comment: 'A perfect place for a family vacation. We will be back!', image: 'https://plus.unsplash.com/premium_photo-1727942419945-1908baae3c8e?fm=jpg&q=60&w=3000&ixlib=rb-', author: 'Peter J.' },
        { comment: 'I loved the ambiance and the service. 5 stars!', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSM0avSf64UHR6GUQe-dU7rGru3rGInu2mfQ&s', author: 'Emily R.' },
        { comment: 'The best hotel I have ever stayed in. Highly recommended.', image: 'https://photos.peopleimages.com/picture/202307/2719898-portrait-smile-and-man-with-laptop-network-and-internet-connection-on-a-white-studio-background.-male-person-guy-and-model-with-a-pc-website-information-and-happiness-with-an-email-and-internet-fit_400_400.jpg', author: 'Michael B.' },
        { comment: 'The staff went above and beyond to make our stay comfortable.', image: 'https://www.shutterstock.com/image-photo/happy-motivated-asian-female-employee-260nw-1498344446.jpg', author: 'Sarah L.' },
        { comment: 'I enjoyed the variety of food options available. The breakfast was delicious.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMgyG9jlmoW50dWpqycLAso2uSTKhyehO3RfpUqXPd6bnwc-ltBdvBMTVETWLLzLshQkU&usqp=CAU', author: 'David C.' },
    ];

    const testimonialContainer = document.querySelector('.testimonial');
    let currentTestimonial = 0;

    function showTestimonial() {
        testimonialContainer.innerHTML = `
            <img src="${testimonials[currentTestimonial].image}" alt="Customer">
            <p>"${testimonials[currentTestimonial].comment}"</p>
            <p class="author">- ${testimonials[currentTestimonial].author}</p>
        `;
        testimonialContainer.classList.add('active');
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial();
    }

    document.querySelector('.next').addEventListener('click', nextTestimonial);
    document.querySelector('.prev').addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial();
    });

    setInterval(nextTestimonial, 7000);
    showTestimonial();

    // Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    window.onscroll = function() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
    };

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Contact Form with EmailJS and Formspree
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const contactData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };
        
        try {
            // Send to Formspree (notification to yummybits2025@gmail.com)
            const formspreeResponse = await fetch('https://formspree.io/f/xkgzzrqw', {
                method: 'POST',
                body: JSON.stringify({
                    _replyto: contactData.email,
                    _subject: `New Contact Form Message from ${contactData.name}`,
                    name: contactData.name,
                    email: contactData.email,
                    phone: contactData.phone || 'Not provided',
                    message: contactData.message,
                    contact_message: `New contact form submission from ${contactData.name} (${contactData.email}). Phone: ${contactData.phone || 'Not provided'}. Message: ${contactData.message}`
                }),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });
            
            if (!formspreeResponse.ok) {
                throw new Error(`Formspree error: ${formspreeResponse.status}`);
            }
            
            // Send confirmation email to customer via EmailJS
            try {
                // Validate email before sending
                if (!contactData.email || contactData.email.trim() === '') {
                    throw new Error('Customer email is required but not provided');
                }
                
                // Check if EmailJS is properly initialized
                if (typeof emailjs === 'undefined') {
                    throw new Error('EmailJS is not loaded');
                }
                
                const emailData = {
                    // Try multiple recipient field variations
                    to_email: contactData.email,
                    to: contactData.email,
                    user_email: contactData.email,
                    email: contactData.email,
                    recipient_email: contactData.email,
                    // Name fields
                    to_name: contactData.name,
                    user_name: contactData.name,
                    name: contactData.name,
                    // Contact details - the actual message content
                    customer_name: contactData.name,
                    customer_email: contactData.email,
                    customer_phone: contactData.phone || 'Not provided',
                    message: contactData.message, // This is the customer's actual message
                    customer_message: contactData.message,
                    // Hotel info
                    from_name: 'yummybits2025@gmail.com',
                    from_email: 'yummybits2025@gmail.com',
                    reply_to: 'yummybits2025@gmail.com',
                    hotel_name: 'The Grand Meridian',
                    hotel_phone: '(123) 456-7890',
                    hotel_email: 'yummybits2025@gmail.com',
                    // Timestamps
                    contact_date: new Date().toLocaleDateString(),
                    contact_time: new Date().toLocaleTimeString(),
                    // Confirmation response
                    confirmation_message: `Dear ${contactData.name}, thank you for contacting The Grand Meridian! We have received your message: "${contactData.message}" and will get back to you within 24 hours.`
                };
                
                console.log('Sending contact confirmation email with data:', emailData);
                console.log('Using service ID: service_dxfm1vo, template ID: template_c90zs2v');
                
                const emailResp = await emailjs.send('service_dxfm1vo', 'template_c90zs2v', emailData, 'eVSXfPCKWqSqsTc89');
                console.log('Contact confirmation email response:', emailResp);
                console.log('Email sent successfully! Status:', emailResp.status, 'Text:', emailResp.text);
                
            } catch (emailError) {
                console.error('Contact email sending failed:', emailError);
                console.error('Error details:', {
                    message: emailError.message,
                    status: emailError.status,
                    text: emailError.text
                });
                // Continue even if confirmation email fails
            }
            
            contactForm.reset();
            showContactSuccess(contactData.name, contactData.email);
            
        } catch (error) {
            console.error('Contact form error:', error);
            alert('Something went wrong. Please try again or contact us directly.');
        }
    });

    // Newsletter Subscription
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(newsletterForm);
            const email = formData.get('email');

            if (!email) {
                alert('Please enter your email address.');
                return;
            }

            const submitButton = newsletterForm.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = 'Subscribing...';

            try {
                const serviceID = 'service_3qj2dwy';
                const templateID = 'template_wqn4p9c';
                const publicKey = 'Ysr21j2Gdnc56uPoM';

                const templateParams = {
                    // Multiple recipient field variations to ensure delivery
                    to_email: email,
                    to: email,
                    user_email: email,
                    email: email,
                    recipient_email: email,
                    from_name: "The Grand Meridian",
                    reply_to: "no-reply@grandmeridian.com"
                };

                await emailjs.send(serviceID, templateID, templateParams, publicKey);

                showNewsletterSuccess(email);
                newsletterForm.reset();

            } catch (error) {
                console.error('Failed to send newsletter confirmation email:', error);
                alert('Failed to subscribe. Please try again later.');
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Subscribe';
            }
        });
    }

    function showNewsletterSuccess(email) {
        if (isPopupOpen) return;
        isPopupOpen = true;
        const popupOverlay = document.querySelector('.popup-overlay');
        const popupContent = document.querySelector('.popup-content');

        popupOverlay.style.display = 'flex';
        popupContent.innerHTML = `
            <span class="close-popup">&times;</span>
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Welcome to Our Newsletter!</h3>
            <div class="success-message">
                <p>🎉 <strong>Subscription Successful!</strong></p>
                <p>Thank you for joining our community. You'll receive exclusive offers, updates, and news about The Grand Meridian.</p>
                <div class="email-confirmation">
                    <i class="fas fa-envelope"></i>
                    <span>Confirmation sent to <strong>${email}</strong></span>
                </div>
            </div>
            <div class="popup-actions">
                <button onclick="closePopupFunc()" class="primary-btn">
                    <i class="fas fa-thumbs-up"></i> Got it!
                </button>
            </div>
        `;
        const closeButton = popupContent.querySelector('.close-popup, .close-btn');
        if(closeButton) {
            closeButton.addEventListener('click', closePopupFunc);
        }
    }
});
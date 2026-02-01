// ============================================
// FoodHub - Food Delivery Application
// Complete JavaScript Implementation
// ============================================

// ============================================
// Restaurant Data (12 Restaurants)
// ============================================
const restaurantsData = [
    {
        id: 1,
        name: "Spice Garden",
        cuisine: "indian",
        cuisineLabel: "North Indian, Biryani, Mughlai",
        rating: 4.5,
        deliveryTime: "25-30 min",
        priceForTwo: 400,
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
        offer: "50% OFF up to ₹100",
        badge: "Bestseller",
        menu: {
            "Starters": [
                { id: 101, name: "Paneer Tikka", description: "Marinated cottage cheese grilled in tandoor", price: 289, isVeg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&h=200&fit=crop" },
                { id: 102, name: "Chicken Seekh Kebab", description: "Minced chicken skewers with aromatic spices", price: 329, isVeg: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop" },
                { id: 103, name: "Veg Spring Rolls", description: "Crispy rolls filled with vegetables", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1606525437679-037aca74a8a9?w=200&h=200&fit=crop" }
            ],
            "Main Course": [
                { id: 104, name: "Butter Chicken", description: "Tender chicken in rich tomato cream sauce", price: 389, isVeg: false, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=200&fit=crop" },
                { id: 105, name: "Paneer Butter Masala", description: "Cottage cheese in creamy tomato gravy", price: 319, isVeg: true, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop" },
                { id: 106, name: "Dal Makhani", description: "Slow-cooked black lentils in butter cream", price: 269, isVeg: true, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=200&fit=crop" }
            ],
            "Biryani": [
                { id: 107, name: "Hyderabadi Chicken Biryani", description: "Aromatic rice with spiced chicken", price: 369, isVeg: false, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&h=200&fit=crop" },
                { id: 108, name: "Veg Dum Biryani", description: "Fragrant rice with mixed vegetables", price: 299, isVeg: true, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&h=200&fit=crop" }
            ],
            "Breads": [
                { id: 109, name: "Butter Naan", description: "Soft leavened bread with butter", price: 59, isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop" },
                { id: 110, name: "Garlic Naan", description: "Naan topped with garlic and herbs", price: 79, isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 2,
        name: "Pizza Paradise",
        cuisine: "italian",
        cuisineLabel: "Italian, Pizza, Pasta",
        rating: 4.2,
        deliveryTime: "30-35 min",
        priceForTwo: 500,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        offer: "FREE Delivery",
        badge: "Popular",
        menu: {
            "Pizzas": [
                { id: 201, name: "Margherita Pizza", description: "Classic tomato sauce, mozzarella, fresh basil", price: 299, isVeg: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop" },
                { id: 202, name: "Pepperoni Pizza", description: "Spicy pepperoni with cheese", price: 449, isVeg: false, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop" },
                { id: 203, name: "BBQ Chicken Pizza", description: "Grilled chicken with BBQ sauce", price: 479, isVeg: false, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop" },
                { id: 204, name: "Veggie Supreme", description: "Loaded with fresh vegetables", price: 399, isVeg: true, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=200&h=200&fit=crop" }
            ],
            "Pasta": [
                { id: 205, name: "Spaghetti Carbonara", description: "Creamy egg-based sauce with bacon", price: 349, isVeg: false, image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&h=200&fit=crop" },
                { id: 206, name: "Penne Arrabbiata", description: "Spicy tomato sauce pasta", price: 299, isVeg: true, image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200&h=200&fit=crop" },
                { id: 207, name: "Alfredo Pasta", description: "Creamy white sauce with herbs", price: 329, isVeg: true, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023882a?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 208, name: "Garlic Bread", description: "Toasted bread with garlic butter", price: 149, isVeg: true, image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=200&h=200&fit=crop" },
                { id: 209, name: "Cheesy Fries", description: "Crispy fries with melted cheese", price: 179, isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 3,
        name: "Dragon Wok",
        cuisine: "chinese",
        cuisineLabel: "Chinese, Asian, Noodles",
        rating: 4.3,
        deliveryTime: "25-30 min",
        priceForTwo: 350,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
        offer: "20% OFF on orders above ₹500",
        badge: "Top Rated",
        menu: {
            "Starters": [
                { id: 301, name: "Crispy Honey Chilli Potato", description: "Fried potatoes in sweet spicy sauce", price: 229, isVeg: true, image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=200&h=200&fit=crop" },
                { id: 302, name: "Chicken Manchurian", description: "Deep-fried chicken in tangy sauce", price: 289, isVeg: false, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200&h=200&fit=crop" },
                { id: 303, name: "Veg Manchurian", description: "Vegetable balls in spicy gravy", price: 249, isVeg: true, image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=200&h=200&fit=crop" }
            ],
            "Noodles": [
                { id: 304, name: "Hakka Noodles", description: "Stir-fried noodles with vegetables", price: 219, isVeg: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" },
                { id: 305, name: "Chicken Chow Mein", description: "Noodles with chicken and vegetables", price: 269, isVeg: false, image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=200&h=200&fit=crop" },
                { id: 306, name: "Singapore Noodles", description: "Curry flavored rice noodles", price: 289, isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200&h=200&fit=crop" }
            ],
            "Rice": [
                { id: 307, name: "Veg Fried Rice", description: "Wok-tossed rice with vegetables", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop" },
                { id: 308, name: "Schezwan Fried Rice", description: "Spicy rice with schezwan sauce", price: 229, isVeg: true, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 4,
        name: "Burger Barn",
        cuisine: "american",
        cuisineLabel: "American, Burgers, Fast Food",
        rating: 4.1,
        deliveryTime: "20-25 min",
        priceForTwo: 300,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        offer: "Buy 1 Get 1 FREE",
        badge: "Value Deal",
        menu: {
            "Burgers": [
                { id: 401, name: "Classic Beef Burger", description: "Juicy beef patty with fresh veggies", price: 249, isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop" },
                { id: 402, name: "Chicken Zinger", description: "Crispy fried chicken with mayo", price: 229, isVeg: false, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=200&h=200&fit=crop" },
                { id: 403, name: "Veggie Delight", description: "Crispy veggie patty with cheese", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=200&h=200&fit=crop" },
                { id: 404, name: "Double Cheese Burger", description: "Double patty with extra cheese", price: 349, isVeg: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 405, name: "French Fries", description: "Crispy golden fries", price: 129, isVeg: true, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=200&h=200&fit=crop" },
                { id: 406, name: "Onion Rings", description: "Crispy battered onion rings", price: 149, isVeg: true, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=200&h=200&fit=crop" },
                { id: 407, name: "Chicken Wings", description: "Spicy buffalo wings", price: 299, isVeg: false, image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=200&h=200&fit=crop" }
            ],
            "Beverages": [
                { id: 408, name: "Chocolate Shake", description: "Creamy chocolate milkshake", price: 149, isVeg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&h=200&fit=crop" },
                { id: 409, name: "Cold Coffee", description: "Iced coffee with cream", price: 129, isVeg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 5,
        name: "Sushi Master",
        cuisine: "japanese",
        cuisineLabel: "Japanese, Sushi, Asian",
        rating: 4.6,
        deliveryTime: "35-40 min",
        priceForTwo: 800,
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
        offer: "15% OFF on first order",
        badge: "Premium",
        menu: {
            "Sushi Rolls": [
                { id: 501, name: "California Roll", description: "Crab, avocado, cucumber", price: 449, isVeg: false, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop" },
                { id: 502, name: "Salmon Nigiri", description: "Fresh salmon over rice", price: 399, isVeg: false, image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=200&h=200&fit=crop" },
                { id: 503, name: "Veggie Roll", description: "Assorted vegetables roll", price: 349, isVeg: true, image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=200&h=200&fit=crop" }
            ],
            "Ramen": [
                { id: 504, name: "Tonkotsu Ramen", description: "Pork bone broth with noodles", price: 499, isVeg: false, image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=200&h=200&fit=crop" },
                { id: 505, name: "Miso Ramen", description: "Miso broth with vegetables", price: 449, isVeg: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 506, name: "Edamame", description: "Steamed soybean pods", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1564894809611-1742fc40ed80?w=200&h=200&fit=crop" },
                { id: 507, name: "Gyoza", description: "Pan-fried dumplings", price: 299, isVeg: false, image: "https://images.unsplash.com/photo-1496116218417-1a781bd3dc3b?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 6,
        name: "Taco Fiesta",
        cuisine: "mexican",
        cuisineLabel: "Mexican, Tacos, Burritos",
        rating: 4.0,
        deliveryTime: "30-35 min",
        priceForTwo: 450,
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
        offer: "Combo deals starting ₹299",
        badge: "",
        menu: {
            "Tacos": [
                { id: 601, name: "Chicken Tacos", description: "Grilled chicken with salsa", price: 249, isVeg: false, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop" },
                { id: 602, name: "Beef Tacos", description: "Seasoned beef with toppings", price: 279, isVeg: false, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=200&h=200&fit=crop" },
                { id: 603, name: "Veggie Tacos", description: "Black beans and vegetables", price: 219, isVeg: true, image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=200&h=200&fit=crop" }
            ],
            "Burritos": [
                { id: 604, name: "Chicken Burrito", description: "Loaded with rice, beans, chicken", price: 329, isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&h=200&fit=crop" },
                { id: 605, name: "Veggie Burrito", description: "Rice, beans, and vegetables", price: 289, isVeg: true, image: "https://images.unsplash.com/photo-1584208632869-05fa2b2a5934?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 606, name: "Nachos", description: "Tortilla chips with cheese dip", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=200&h=200&fit=crop" },
                { id: 607, name: "Guacamole", description: "Fresh avocado dip", price: 149, isVeg: true, image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 7,
        name: "Thai Orchid",
        cuisine: "thai",
        cuisineLabel: "Thai, Asian, Healthy",
        rating: 4.4,
        deliveryTime: "30-35 min",
        priceForTwo: 550,
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
        offer: "Free dessert on orders above ₹600",
        badge: "Healthy",
        menu: {
            "Curries": [
                { id: 701, name: "Green Curry", description: "Thai green curry with vegetables", price: 349, isVeg: true, image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200&h=200&fit=crop" },
                { id: 702, name: "Red Curry Chicken", description: "Spicy red curry with chicken", price: 399, isVeg: false, image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=200&h=200&fit=crop" },
                { id: 703, name: "Massaman Curry", description: "Rich peanut-based curry", price: 379, isVeg: false, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=200&h=200&fit=crop" }
            ],
            "Noodles": [
                { id: 704, name: "Pad Thai", description: "Stir-fried rice noodles", price: 299, isVeg: true, image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=200&h=200&fit=crop" },
                { id: 705, name: "Drunken Noodles", description: "Spicy basil noodles", price: 329, isVeg: false, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" }
            ],
            "Rice": [
                { id: 706, name: "Basil Fried Rice", description: "Rice with Thai basil", price: 269, isVeg: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop" },
                { id: 707, name: "Pineapple Fried Rice", description: "Sweet and savory rice", price: 299, isVeg: true, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 8,
        name: "Mediterranean Delight",
        cuisine: "mediterranean",
        cuisineLabel: "Mediterranean, Healthy, Salads",
        rating: 4.2,
        deliveryTime: "25-30 min",
        priceForTwo: 500,
        image: "https://images.unsplash.com/photo-1544025162-d76978ae2da3?w=400&h=300&fit=crop",
        offer: "Healthy combo at ₹399",
        badge: "Healthy Choice",
        menu: {
            "Wraps": [
                { id: 801, name: "Falafel Wrap", description: "Crispy falafel with tahini", price: 249, isVeg: true, image: "https://images.unsplash.com/photo-1575367439058-6096bb9cf5e2?w=200&h=200&fit=crop" },
                { id: 802, name: "Chicken Shawarma", description: "Grilled chicken wrap", price: 289, isVeg: false, image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=200&h=200&fit=crop" },
                { id: 803, name: "Lamb Gyro", description: "Spiced lamb with tzatziki", price: 329, isVeg: false, image: "https://images.unsplash.com/photo-1600956705490-3e99b26b47c8?w=200&h=200&fit=crop" }
            ],
            "Bowls": [
                { id: 804, name: "Greek Salad Bowl", description: "Fresh vegetables with feta", price: 279, isVeg: true, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&h=200&fit=crop" },
                { id: 805, name: "Hummus Bowl", description: "Creamy hummus with pita", price: 249, isVeg: true, image: "https://images.unsplash.com/photo-1544894079-e81a9eb1da3c?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 806, name: "Pita Bread", description: "Warm pita with olive oil", price: 99, isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop" },
                { id: 807, name: "Fries with Tzatziki", description: "Fries with yogurt dip", price: 179, isVeg: true, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 9,
        name: "BBQ Nation",
        cuisine: "bbq",
        cuisineLabel: "BBQ, Grills, American",
        rating: 4.5,
        deliveryTime: "35-40 min",
        priceForTwo: 700,
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=300&fit=crop",
        offer: "Family pack at ₹999",
        badge: "Family Favorite",
        menu: {
            "BBQ Mains": [
                { id: 901, name: "BBQ Ribs", description: "Slow-cooked pork ribs", price: 599, isVeg: false, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&h=200&fit=crop" },
                { id: 902, name: "Grilled Chicken", description: "Herb-marinated whole chicken", price: 449, isVeg: false, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=200&h=200&fit=crop" },
                { id: 903, name: "BBQ Platter", description: "Mix of grilled meats", price: 799, isVeg: false, image: "https://images.unsplash.com/photo-1544025162-d76978ae2da3?w=200&h=200&fit=crop" }
            ],
            "Sides": [
                { id: 904, name: "Coleslaw", description: "Creamy cabbage salad", price: 129, isVeg: true, image: "https://images.unsplash.com/photo-1625944525533-473f1a3d5f39?w=200&h=200&fit=crop" },
                { id: 905, name: "Corn on the Cob", description: "Buttered grilled corn", price: 99, isVeg: true, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=200&h=200&fit=crop" },
                { id: 906, name: "Baked Beans", description: "Sweet and smoky beans", price: 149, isVeg: true, image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=200&h=200&fit=crop" }
            ],
            "Desserts": [
                { id: 907, name: "Apple Pie", description: "Classic American dessert", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 10,
        name: "Pasta House",
        cuisine: "italian",
        cuisineLabel: "Italian, Pasta, Continental",
        rating: 4.3,
        deliveryTime: "25-30 min",
        priceForTwo: 450,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop",
        offer: "Garlic bread FREE with pasta",
        badge: "",
        menu: {
            "Classic Pasta": [
                { id: 1001, name: "Spaghetti Bolognese", description: "Meat sauce with pasta", price: 349, isVeg: false, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&h=200&fit=crop" },
                { id: 1002, name: "Fettuccine Alfredo", description: "Creamy parmesan sauce", price: 329, isVeg: true, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023882a?w=200&h=200&fit=crop" },
                { id: 1003, name: "Pesto Pasta", description: "Basil pesto with pine nuts", price: 319, isVeg: true, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=200&h=200&fit=crop" }
            ],
            "Baked Pasta": [
                { id: 1004, name: "Lasagna", description: "Layered pasta with meat", price: 399, isVeg: false, image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=200&h=200&fit=crop" },
                { id: 1005, name: "Mac and Cheese", description: "Cheesy comfort food", price: 279, isVeg: true, image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=200&h=200&fit=crop" }
            ],
            "Appetizers": [
                { id: 1006, name: "Bruschetta", description: "Toasted bread with tomatoes", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=200&h=200&fit=crop" },
                { id: 1007, name: "Caprese Salad", description: "Tomato, mozzarella, basil", price: 249, isVeg: true, image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 11,
        name: "Curry Express",
        cuisine: "indian",
        cuisineLabel: "South Indian, Dosa, Idli",
        rating: 4.1,
        deliveryTime: "20-25 min",
        priceForTwo: 250,
        image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop",
        offer: "Unlimited filter coffee",
        badge: "Quick Bites",
        menu: {
            "Dosa": [
                { id: 1101, name: "Masala Dosa", description: "Crispy dosa with potato filling", price: 129, isVeg: true, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&h=200&fit=crop" },
                { id: 1102, name: "Cheese Dosa", description: "Dosa with cheese topping", price: 159, isVeg: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=200&h=200&fit=crop" },
                { id: 1103, name: "Paper Dosa", description: "Thin crispy plain dosa", price: 99, isVeg: true, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&h=200&fit=crop" }
            ],
            "Idli & Vada": [
                { id: 1104, name: "Idli Sambar", description: "Steamed rice cakes with lentil soup", price: 89, isVeg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop" },
                { id: 1105, name: "Medu Vada", description: "Crispy lentil donuts", price: 79, isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=200&h=200&fit=crop" },
                { id: 1106, name: "Idli Vada Combo", description: "Best of both", price: 119, isVeg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop" }
            ],
            "Rice": [
                { id: 1107, name: "Curd Rice", description: "Comfort food with yogurt", price: 99, isVeg: true, image: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=200&h=200&fit=crop" },
                { id: 1108, name: "Lemon Rice", description: "Tangy flavored rice", price: 109, isVeg: true, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=200&h=200&fit=crop" }
            ]
        }
    },
    {
        id: 12,
        name: "Noodle Bar",
        cuisine: "chinese",
        cuisineLabel: "Chinese, Pan-Asian, Wok",
        rating: 4.4,
        deliveryTime: "25-30 min",
        priceForTwo: 400,
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=300&fit=crop",
        offer: "Soup of the day FREE",
        badge: "New",
        menu: {
            "Soups": [
                { id: 1201, name: "Hot & Sour Soup", description: "Spicy and tangy soup", price: 149, isVeg: true, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&h=200&fit=crop" },
                { id: 1202, name: "Wonton Soup", description: "Dumplings in clear broth", price: 179, isVeg: false, image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=200&h=200&fit=crop" }
            ],
            "Noodles": [
                { id: 1203, name: "Dan Dan Noodles", description: "Spicy Sichuan noodles", price: 269, isVeg: false, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=200&h=200&fit=crop" },
                { id: 1204, name: "Sesame Noodles", description: "Cold noodles with sesame", price: 229, isVeg: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" },
                { id: 1205, name: "Udon Noodles", description: "Thick wheat noodles in broth", price: 289, isVeg: true, image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=200&h=200&fit=crop" }
            ],
            "Fried Rice": [
                { id: 1206, name: "Egg Fried Rice", description: "Classic egg fried rice", price: 189, isVeg: false, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop" },
                { id: 1207, name: "Kung Pao Rice", description: "Spicy rice with peanuts", price: 229, isVeg: true, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=200&h=200&fit=crop" }
            ],
            "Dim Sum": [
                { id: 1208, name: "Steamed Momos", description: "Vegetable dumplings", price: 199, isVeg: true, image: "https://images.unsplash.com/photo-1496116218417-1a781bd3dc3b?w=200&h=200&fit=crop" },
                { id: 1209, name: "Fried Momos", description: "Crispy fried dumplings", price: 219, isVeg: true, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=200&h=200&fit=crop" }
            ]
        }
    }
];

// ============================================
// Cart State Management
// ============================================
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('foodhub_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartUI();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('foodhub_cart', JSON.stringify(cart));
    updateCartUI();
}

// Add item to cart
function addToCart(restaurantId, itemId) {
    const restaurant = restaurantsData.find(r => r.id === restaurantId);
    if (!restaurant) return;

    let foundItem = null;
    for (const category in restaurant.menu) {
        const item = restaurant.menu[category].find(i => i.id === itemId);
        if (item) {
            foundItem = { ...item, restaurantId, restaurantName: restaurant.name };
            break;
        }
    }

    if (!foundItem) return;

    // Check if item already in cart
    const existingIndex = cart.findIndex(item => item.id === itemId);
    if (existingIndex !== -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ ...foundItem, quantity: 1 });
    }

    saveCart();
    showToast(`${foundItem.name} added to cart!`, 'success');

    // Update the menu item UI if on restaurant page
    updateMenuItemUI(itemId);
}

// Remove item from cart
function removeFromCart(itemId) {
    const index = cart.findIndex(item => item.id === itemId);
    if (index !== -1) {
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            cart.splice(index, 1);
        }
        saveCart();
        updateMenuItemUI(itemId);
    }
}

// Get item quantity in cart
function getCartItemQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    return item ? item.quantity : 0;
}

// Calculate cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <div class="cart-empty-icon">🛒</div>
                    <p>Your cart is empty</p>
                    <a href="restaurants.html" class="btn btn-primary" style="margin-top: 16px;">Browse Restaurants</a>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-restaurant">${item.restaurantName}</div>
                        <div class="cart-item-price">₹${item.price * item.quantity}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="removeFromCart(${item.id})">−</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="addToCart(${item.restaurantId}, ${item.id})">+</button>
                    </div>
                </div>
            `).join('');
        }
    }

    if (cartTotal) {
        cartTotal.textContent = `₹${getCartTotal()}`;
    }
}

// Update menu item UI (quantity controls)
function updateMenuItemUI(itemId) {
    const quantity = getCartItemQuantity(itemId);
    const menuItemContainer = document.querySelector(`[data-item-id="${itemId}"]`);

    if (menuItemContainer) {
        const imageContainer = menuItemContainer.querySelector('.menu-item-image');
        const existingBtn = imageContainer.querySelector('.add-to-cart-btn');
        const existingControls = imageContainer.querySelector('.quantity-controls');

        if (quantity > 0) {
            if (existingBtn) existingBtn.remove();
            if (!existingControls) {
                const restaurantId = parseInt(menuItemContainer.dataset.restaurantId);
                imageContainer.insertAdjacentHTML('beforeend', `
                    <div class="quantity-controls">
                        <button onclick="removeFromCart(${itemId})">−</button>
                        <span>${quantity}</span>
                        <button onclick="addToCart(${restaurantId}, ${itemId})">+</button>
                    </div>
                `);
            } else {
                existingControls.querySelector('span').textContent = quantity;
            }
        } else {
            if (existingControls) existingControls.remove();
            if (!existingBtn) {
                const restaurantId = parseInt(menuItemContainer.dataset.restaurantId);
                imageContainer.insertAdjacentHTML('beforeend', `
                    <button class="add-to-cart-btn" onclick="addToCart(${restaurantId}, ${itemId})">ADD</button>
                `);
            }
        }
    }
}

// ============================================
// Cart Sidebar Toggle
// ============================================
function setupCartSidebar() {
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    // Create checkout modal
    const modal = document.createElement('div');
    modal.className = 'checkout-modal active';
    modal.innerHTML = `
        <div class="checkout-content">
            <div class="checkout-icon">🎉</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your order. Your delicious food will be delivered in 30-40 minutes.</p>
            <p><strong>Total: ₹${getCartTotal()}</strong></p>
            <button class="btn btn-primary btn-lg" onclick="closeCheckoutModal()">Continue Shopping</button>
        </div>
    `;
    document.body.appendChild(modal);

    // Clear cart
    cart = [];
    saveCart();
    closeCartSidebar();
}

function closeCheckoutModal() {
    const modal = document.querySelector('.checkout-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

// ============================================
// Toast Notifications
// ============================================
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);

    // Hide and remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// ============================================
// Navbar Scroll Effect
// ============================================
function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar || navbar.classList.contains('navbar-solid')) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// Restaurant Card Rendering
// ============================================
function renderRestaurantCard(restaurant, isLink = true) {
    const cardContent = `
        <div class="restaurant-image">
            <img src="${restaurant.image}" alt="${restaurant.name}">
            ${restaurant.badge ? `<span class="restaurant-badge">${restaurant.badge}</span>` : ''}
            ${restaurant.offer ? `<div class="restaurant-offer">${restaurant.offer}</div>` : ''}
        </div>
        <div class="restaurant-info">
            <h3 class="restaurant-name">${restaurant.name}</h3>
            <p class="restaurant-cuisine">${restaurant.cuisineLabel}</p>
            <div class="restaurant-meta">
                <span class="meta-item rating">⭐ ${restaurant.rating}</span>
                <span class="meta-item">🕐 ${restaurant.deliveryTime}</span>
                <span class="meta-item">₹${restaurant.priceForTwo} for two</span>
            </div>
        </div>
    `;

    if (isLink) {
        return `<a href="restaurant.html?id=${restaurant.id}" class="restaurant-card">${cardContent}</a>`;
    }
    return `<div class="restaurant-card" onclick="window.location.href='restaurant.html?id=${restaurant.id}'">${cardContent}</div>`;
}

// ============================================
// Landing Page - Featured Restaurants
// ============================================
function renderFeaturedRestaurants() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;

    // Show top 4 rated restaurants
    const featured = [...restaurantsData]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    featuredGrid.innerHTML = featured.map(r => renderRestaurantCard(r)).join('');
}

// ============================================
// Restaurants Page - Grid & Filters
// ============================================
function renderRestaurantsPage() {
    const restaurantsGrid = document.getElementById('restaurantsGrid');
    const cuisineFilters = document.getElementById('cuisineFilters');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const restaurantCount = document.getElementById('restaurantCount');

    if (!restaurantsGrid) return;

    let currentCuisine = 'all';
    let currentSearch = '';
    let currentSort = 'rating';

    // Check URL params for initial filter
    const urlParams = new URLSearchParams(window.location.search);
    const cuisineParam = urlParams.get('cuisine');
    if (cuisineParam) {
        currentCuisine = cuisineParam.toLowerCase();
        // Update active filter button
        if (cuisineFilters) {
            cuisineFilters.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.cuisine === currentCuisine);
            });
        }
    }

    function filterAndRender() {
        let filtered = [...restaurantsData];

        // Filter by cuisine
        if (currentCuisine !== 'all') {
            filtered = filtered.filter(r => r.cuisine === currentCuisine);
        }

        // Filter by search
        if (currentSearch) {
            const search = currentSearch.toLowerCase();
            filtered = filtered.filter(r =>
                r.name.toLowerCase().includes(search) ||
                r.cuisineLabel.toLowerCase().includes(search)
            );
        }

        // Sort
        switch (currentSort) {
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'delivery':
                filtered.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        // Update count
        if (restaurantCount) {
            restaurantCount.textContent = filtered.length;
        }

        // Render
        if (filtered.length === 0) {
            restaurantsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--gray-500);">
                    <div style="font-size: 4rem; margin-bottom: 16px;">🍽️</div>
                    <h3>No restaurants found</h3>
                    <p>Try adjusting your filters or search term</p>
                </div>
            `;
        } else {
            restaurantsGrid.innerHTML = filtered.map(r => renderRestaurantCard(r)).join('');
        }
    }

    // Cuisine filter events
    if (cuisineFilters) {
        cuisineFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                cuisineFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                currentCuisine = e.target.dataset.cuisine;
                filterAndRender();
            }
        });
    }

    // Search input event
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            filterAndRender();
        });
    }

    // Sort select event
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            filterAndRender();
        });
    }

    // Initial render
    filterAndRender();
}

// ============================================
// Restaurant Detail Page
// ============================================
function renderRestaurantPage() {
    const restaurantHeader = document.getElementById('restaurantHeader');
    const menuItems = document.getElementById('menuItems');
    const menuCategoriesNav = document.getElementById('menuCategoriesNav');
    const menuSearch = document.getElementById('menuSearch');

    if (!restaurantHeader || !menuItems) return;

    // Get restaurant ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = parseInt(urlParams.get('id'));

    if (!restaurantId) {
        window.location.href = 'restaurants.html';
        return;
    }

    const restaurant = restaurantsData.find(r => r.id === restaurantId);
    if (!restaurant) {
        window.location.href = 'restaurants.html';
        return;
    }

    // Update page title
    document.title = `${restaurant.name} - FoodHub`;

    // Render header
    restaurantHeader.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-header-bg">
        <div class="restaurant-header-overlay"></div>
        <div class="restaurant-header-content">
            <div class="container">
                <h1 class="restaurant-title">${restaurant.name}</h1>
                <p class="restaurant-subtitle">${restaurant.cuisineLabel}</p>
                <div class="restaurant-header-meta">
                    <span class="header-meta-item rating-badge">⭐ ${restaurant.rating}</span>
                    <span class="header-meta-item">🕐 ${restaurant.deliveryTime}</span>
                    <span class="header-meta-item">💰 ₹${restaurant.priceForTwo} for two</span>
                    ${restaurant.offer ? `<span class="header-meta-item">🏷️ ${restaurant.offer}</span>` : ''}
                </div>
            </div>
        </div>
    `;

    // Render menu categories nav
    const categories = Object.keys(restaurant.menu);
    if (menuCategoriesNav) {
        menuCategoriesNav.innerHTML = categories.map((category, index) => `
            <li><a href="#${category.replace(/\s+/g, '-').toLowerCase()}" class="${index === 0 ? 'active' : ''}">${category}</a></li>
        `).join('');
    }

    // Render menu items
    function renderMenu(searchTerm = '') {
        let menuHTML = '';

        categories.forEach(category => {
            let items = restaurant.menu[category];

            // Filter by search
            if (searchTerm) {
                items = items.filter(item =>
                    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    item.description.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            if (items.length === 0) return;

            menuHTML += `
                <div class="menu-category" id="${category.replace(/\s+/g, '-').toLowerCase()}">
                    <h2 class="menu-category-title">${category} (${items.length})</h2>
                    <div class="menu-items-grid">
                        ${items.map(item => {
                const quantity = getCartItemQuantity(item.id);
                return `
                                <div class="menu-item-card" data-item-id="${item.id}" data-restaurant-id="${restaurantId}">
                                    <div class="menu-item-content">
                                        <div class="menu-item-type ${item.isVeg ? 'veg' : 'non-veg'}"></div>
                                        <h3 class="menu-item-name">${item.name}</h3>
                                        <p class="menu-item-description">${item.description}</p>
                                        <div class="menu-item-price">₹${item.price}</div>
                                    </div>
                                    <div class="menu-item-image">
                                        <img src="${item.image}" alt="${item.name}">
                                        ${quantity > 0 ? `
                                            <div class="quantity-controls">
                                                <button onclick="removeFromCart(${item.id})">−</button>
                                                <span>${quantity}</span>
                                                <button onclick="addToCart(${restaurantId}, ${item.id})">+</button>
                                            </div>
                                        ` : `
                                            <button class="add-to-cart-btn" onclick="addToCart(${restaurantId}, ${item.id})">ADD</button>
                                        `}
                                    </div>
                                </div>
                            `;
            }).join('')}
                    </div>
                </div>
            `;
        });

        if (!menuHTML) {
            menuHTML = `
                <div style="text-align: center; padding: 60px 20px; color: var(--gray-500);">
                    <div style="font-size: 4rem; margin-bottom: 16px;">🔍</div>
                    <h3>No items found</h3>
                    <p>Try a different search term</p>
                </div>
            `;
        }

        menuItems.innerHTML = menuHTML;
    }

    // Menu search
    if (menuSearch) {
        menuSearch.addEventListener('input', (e) => {
            renderMenu(e.target.value);
        });
    }

    // Initial render
    renderMenu();

    // Category nav highlighting on scroll
    if (menuCategoriesNav) {
        const navLinks = menuCategoriesNav.querySelectorAll('a');

        window.addEventListener('scroll', () => {
            const categoryElements = document.querySelectorAll('.menu-category');
            let currentCategory = '';

            categoryElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 150) {
                    currentCategory = el.id;
                }
            });

            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${currentCategory}`);
            });
        });

        // Smooth scroll to category
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    const offset = 120;
                    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });
    }
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Initialize Application
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Load cart from localStorage
    loadCart();

    // Setup common functionality
    setupNavbarScroll();
    setupCartSidebar();
    setupSmoothScroll();

    // Page-specific initialization
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (currentPage === 'index.html' || currentPage === '') {
        renderFeaturedRestaurants();
    } else if (currentPage === 'restaurants.html') {
        renderRestaurantsPage();
    } else if (currentPage === 'restaurant.html') {
        renderRestaurantPage();
    }

    console.log('🍔 FoodHub initialized successfully!');
});

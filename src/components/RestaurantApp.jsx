import React, { useState, useEffect } from "react";
import "./menu.css";
import { Link } from "react-router-dom";
import TacoButton from "./TacoButton";

// Yeh aapka provide kiya hua raw data hai
const menuItems = [
    {
        category: 'APPETIZERS',
        menuIcon: '/tp menu banners mobile appetizer.jpg',
        image: 'i-1.jpg',
        menuTitle: 'Appetizers',
        dishes: [
            { title: 'Nachos Supreme', description: 'Lettuce, tomato, melted Chihuahua cheese, beans, guacamole, sour cream and your choice of meat. (Chipotle Chicken, Steak or Ground Beef)', price: '$10', img: "GUAC AND CHIPS.png" },
            { title: 'Chips & Salsa', description: 'Chips with freshly made salsa', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'Quesadilla (Chicken, Steak or Ground beef)', description: 'Flour tortilla with side of lettuce, tomato, and sour cream. (Extra Topping $0.25 each)', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'French Fries with Nacho Cheese', description: '(Chipotle Chicken, Steak or Ground beef – ADD $1)', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'Mexican French Fries Supreme', description: 'Lettuce, tomato, melted Chihuahua cheese, beans, guacamole, sour cream and your choice of meat. (Chipotle Chicken, Steak or Ground Beef)', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'Cheese Quesadilla (Flour Tortilla)', description: 'Melted C​hihuahua cheese with Mexican Sausage', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'Chips & Guacamole', description: 'Chips with freshly made guacamole', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'Elote (corn)', description: ' ', price: '$9', img: "GUAC AND CHIPS.png" },
            { title: 'Chips & Queso', description: ' ', price: '$9', img: "GUAC AND CHIPS.png" }
        ],
    },
    {
        category: 'Tacos',
        menuIcon: '/tp menu banners mobile taco.jpg',
        image: '/tp menu banners tacos 2.jpg',
        menuTitle: 'Tacos',
        combo: {
            title: 'TACO TRIO COMBO',
            description:
                <>3 TACOS SERVED WITH ONE SIDE OPTION: <br/>
                    1: Rice & Beans <br/>
                    2: Fries and 1 can of Soda
                </>
            
        }
        ,
        dishes: [
            { title: 'Veggie', description: 'American Style: Lettuce & Tomato Mexican Style: Onion & Cilantro (Extra Topping $0.25 each)', price: '$12', img: "GUAC AND CHIPS.png" },
            {
                title: 'Picadillo (Ground Beef)', description: `American Style: Lettuce & Tomato Mexican Style: Onion & Cilantro
(Extra Topping $0.25 each – ADD Extra Meat $1.50)`, price: '$11', img: "GUAC AND CHIPS.png"
            },
            {
                title: 'Asada (Steak)', description: `American Style: Lettuce & Tomato Mexican Style: Onion & Cilantro
(Extra Topping $0.25 each – ADD Extra Meat $1.50)`, price: '$11', img: "GUAC AND CHIPS.png"
            },
            {
                title: 'Pollo (Chicken)', description: `American Style: Lettuce & Tomato Mexican Style: Onion & Cilantro
(Extra Topping $0.25 each – ADD Extra Meat $1.50)`, price: '$11', img: "GUAC AND CHIPS.png"
            },
            {
                title: 'Barbacoa (House Special)', description: `American Style: Lettuce & Tomato Mexican Style: Onion & Cilantro
(Extra Topping $0.25 each – ADD Extra Meat $1.50)`, price: '$11', img: "GUAC AND CHIPS.png"
            },
            {
                title: 'AL Pastor (Pork)', description: `American Style: Lettuce & Tomato Mexican Style: Onion & Cilantro
(Extra Topping $0.25 each – ADD Extra Meat $1.50)`, price: '$11', img: "GUAC AND CHIPS.png"
            }
        ]
    },
    {
        category: 'TORTAS',
        menuIcon: '/tp menu banners mobile torta.jpg',
        image: '/tp menu banners torta.jpg',
        menuTitle: 'Tortas',
        combo: {
            title: 'TACO TRIO COMBO',
            description:
                <>1 TORTA SERVED WITH ONE SIDE OPTION: <br/>
                    1: Rice & Beans <br/>
                    2: Fries and 1 can of Soda
                </>
            ,
        },
        dishes: [
            { title: 'Veggie', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each)`, price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Picadillo (Ground Beef)', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Asada (Steak)', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Pollo (Chicken)', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Barbacoa (House Special)', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'AL Pastor (Pork)', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
        ],
    },
    {
        category: 'BURRITOS',
        menuIcon: '/tp menu banners mobile burrito.jpg',
        image: '/tp menu banners burrito.jpg',
        menuTitle: 'Burritos',
        combo: {
            title: 'TACO TRIO COMBO',
            description:
                <>1 BURRITO SERVED WITH ONE SIDE OPTION: <br/>
                    1: Rice & Beans <br/>
                    2: Fries and 1 can of Soda
                </>
            ,
        },

        dishes: [
            { title: 'Veggie', description: `Served with lettuce, tomato, avocado, beans, cheese and sour cream. (Extra Topping $0.25 each)`, price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Ground Beef (Picadillo)', description: `Served with lettuce, tomato, avocado, beans, cheese and sour cream.
(Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Asada (Steak)', description: `Served with lettuce, tomato, avocado, beans, cheese and sour cream.
(Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Pollo (Chicken)', description: `Served with lettuce, tomato, avocado, beans, cheese and sour cream.
(Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Barbacoa (House Special)', description: `Mexican sandwiches served with lettuce, tomato, avocado, beans, cheese & sour cream. (Extra Topping $0.25 each – ADD Extra Meat $3.00)`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'AL Pastor (Pork)', description: `Served with lettuce, tomato, avocado, rice, beans & cheese.`, price: '$5', img: "GUAC AND CHIPS.png" },
        ],
    },
    {
        category: 'ENCHILADAS DINNER',
        menuIcon: '/tp menu banners mobile drink enchilada dinner.jpg',
        image: '/tp menu banners enchilada dinner.jpg',
        menuTitle: 'Enchiladas Dinner',
        dishes: [
            { title: 'Veggie', description: `3 Enchiladas served with red or green salsa with a side of lettuce, tomato, and avocado`, price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Asada (Steak)', description: `3 Enchiladas served with red or green salsa with a side of lettuce, tomato, and avocado`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Picadillo (Ground Beef)', description: `3 Enchiladas served with red or green salsa with a side of lettuce, tomato, and avocado`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Pollo (Chicken)', description: `3 Enchiladas served with red or green salsa with a side of lettuce, tomato, and avocado`, price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Cheese', description: `3 Enchiladas served with red or green salsa with a side of lettuce, tomato, and avocado`, price: '$5', img: "GUAC AND CHIPS.png" },
        ],
    },
    {
        category: 'KIDS menu',
        menuIcon: '/tp menu banners mobile kids.jpg',
        image: '/tp menu banners kids.jpg',
        menuTitle: 'Kids menu',
        dishes: [
            { title: 'KIDS MEAL(Taco or Quesadilla)', description: <>
            SERVED WITH ONE SIDE OPTION: <br/> 1: Rice & Beans <br/> 2: Fries & Juice
            </>, price: '$6', img: "GUAC AND CHIPS.png" }
        ],
    },
    {
        category: 'DESSERTS',
        menuIcon: '/tp menu banners mobile dessert.jpg',
        image: '/tp menu banners dessert.jpg',
        menuTitle: 'Desserts',
        dishes: [
            { title: 'Churro', description: 'Covered in cinnamon sugar, fried to perfection, these are crispy on the outside and tender on the inside.', price: '$6', img: "GUAC AND CHIPS.png" }
        ],
    },
    {
        category: 'DRINKS',
        image: '/tp menu banners drink.jpg',
        menuIcon: '/tp menu banners mobile drink.jpg',
        menuTitle: 'Drinks',
        dishes: [
            { title: 'Bottle of Water', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Horchata', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Bottled Mexican Drink', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Soda Can', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Fresh Lemonade', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Jarritos', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
         
        ],
    },
    {
        category: 'SIDES',
        menuIcon: '/tp menu banners mobile side.jpg',
        image: '/tp menu banners sides.jpg',
        menuTitle: 'Sides',
        dishes: [
            { title: 'Extra Meat', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Refried Beans', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'French Fries', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Chips', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Rice', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Freshly made Guacamole', description: ' ', price: '$6', img: "GUAC AND CHIPS.png" },
           
        ],
    },
    {
        category: 'PROTEIN BOWL',
        menuIcon: '/tp menu banners mobile protein bowl.jpg',
        image: '/tp menu banners protein bowl.jpg',
        menuTitle: 'Protein Bowl',
        dishes: [
            { title: 'Veggie', description: 'Served with rice, beans, lettuce, tomato, queso fresco, tortilla strips, corn & avocado.', price: '$6', img: "GUAC AND CHIPS.png" },
            { title: 'Asada (Steak)', description: 'Served with rice, beans, lettuce, tomato, queso fresco, tortilla strips, corn & avocado.', price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Ground Beef (Picadillo)', description: 'Served with rice, beans, lettuce, tomato, queso fresco, tortilla strips, corn & avocado.', price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Pollo (Chipotle Chicken)', description: 'Served with rice, beans, lettuce, tomato, queso fresco, tortilla strips, corn & avocado.', price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'AL Pastor (Pork)', description: 'Served with rice, beans, lettuce, tomato, queso fresco, tortilla strips, corn & avocado.', price: '$5', img: "GUAC AND CHIPS.png" },
            { title: 'Barbacoa (House Special)', description: 'Served with rice, beans, lettuce, tomato, queso fresco, tortilla strips, corn & avocado.', price: '$5', img: "GUAC AND CHIPS.png" }
        ],
    }
];

// Mapping raw data to your component's needs
const categoriesData = menuItems.map(item => ({
    id: item.category.toLowerCase().replace(/\s+/g, '-'),
    name: item.menuTitle,
    menuIcon: item.menuIcon,
    cover: `./${item.image}`,
    combo: item.combo,
    items: item.dishes.map(dish => ({
        name: dish.title,
        description: dish.description,
        price: dish.price,
        img: dish.img
    }))
}));

const ORDER_LINK = "https://tacopros.com/order-online";

export default function RestaurantApp() {
    const [activeCategory, setActiveCategory] = useState(categoriesData[0]);
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 80) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="cat-container">
            <div className={`cat-tabs-wrapper ${isSticky ? "is-fixed" : ""}`}>
                <div className="cat-tabs">
                    {categoriesData.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => {
                                setActiveCategory(cat);
                                // Page ko 96 tak scroll karne ke liye
                                window.scrollTo({
                                    top: 100,
                                    behavior: "smooth" // Smooth scrolling ke liye
                                });
                            }}
                            className={`cat-tab ${activeCategory.id === cat.id ? "cat-tab-active" : ""}`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            <h1 className="cat-title">{activeCategory.name}</h1>

            <div class="coverImg">


                <picture className="cat-cover">

                    <source media="(max-width: 767px)" srcSet={encodeURI(activeCategory.menuIcon)} />


                    <img src={activeCategory.cover} alt={activeCategory.name} className="cat-cover" />
                </picture>


            </div>

            {activeCategory.combo && (
                <div className="cds-card">
                    <h2 className="cds-title">{activeCategory.combo.title}</h2>
                    <p className="cds-description">
                        {activeCategory.combo.description}
                    </p>
                </div>
            )}


            <div className="cat-items">
                {activeCategory.items.map((item, index) => (
                    <div key={index} className="cat-item-card">
                        <div className="cat-item-info">
                            <h2 className="cat-item-title">{item.name}</h2>
                            {/* <p className="cat-item-desc">{item.description}</p> */}

                        </div>
                    </div>
                ))}
            </div>

            <a href={ORDER_LINK} style={{ width: "99%" }}>
                <TacoButton text="Order now"
                    width={window.innerWidth < 768 ? "155px" : "100%"}
                    height={window.innerWidth < 768 ? "51px" : "57px"}
                    styleType="1"
                    fontSize={window.innerWidth < 768 ? "18px" : "24px"}

                />

            </a>


            <hr className="divider" />

            <div className="fix-card">
                <div className="fix-card-header">
                    <img src="/ImageWithFallback.png" alt="Taco Catering Tray" className="fix-card-img" />
                </div>
                <div className="fix-card-body">
                    <h2 className="fix-card-title">CATERING MENU</h2>
                    {/* <Link to="/" className="fix-btn-primary"></Link> */}

                    <TacoButton text="VIEW CATERING"
                        width={window.innerWidth < 768 ? "155px" : "302px"}
                        height={window.innerWidth < 768 ? "51px" : "57px"}
                        styleType="2"
                        fontSize={window.innerWidth < 768 ? "18px" : "24px"}
                        link="/catering"
                        textColor={"#E3501d"}
                    />


                </div>
            </div>
            <div className="mySpace"></div>
        </div>
    );
}
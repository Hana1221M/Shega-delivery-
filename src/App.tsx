
import { useState } from 'react'
import './App.css'
import { supabase } from './lib/supabase'

const categories = [
  { name: 'All', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=85' },
  { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=85' },
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=85' },
  { name: 'Ethiopian', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=85' },
  { name: 'Drinks', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=500&q=85' },
  { name: 'Desserts', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=85' },
]

const restaurants = [
  {
    id: 1,
    name: 'Addis Kitchen',
    category: 'Ethiopian',
    description: 'Ethiopian • Traditional',
    rating: '4.9',
    reviews: '240+',
    time: '25–35 min',
    delivery: 50,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=90',
  },
  {
    id: 2,
    name: 'Burger House',
    category: 'Burgers',
    description: 'Burgers • American',
    rating: '4.8',
    reviews: '180+',
    time: '20–30 min',
    delivery: 40,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=90',
  },
  {
    id: 3,
    name: 'Bella Pizza',
    category: 'Pizza',
    description: 'Pizza • Italian',
    rating: '4.7',
    reviews: '310+',
    time: '30–40 min',
    delivery: 60,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=90',
  },
  {
    id: 4,
    name: 'Sweet Moments',
    category: 'Desserts',
    description: 'Desserts • Bakery',
    rating: '4.9',
    reviews: '140+',
    time: '15–25 min',
    delivery: 35,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=90',
  },
]

const menuItems = [
  { id: 1, restaurantId: 1, name: 'Special Ethiopian Combo', price: 450, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=85', description: 'A delicious traditional platter.' },
  { id: 2, restaurantId: 1, name: 'Checken', price: 380, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=85', description: 'Rich and flavorful traditional meal.' },
  { id: 3, restaurantId: 1, name: 'Vegetarian Combo', price: 320, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=85', description: 'A colorful selection of fresh dishes.' },
  { id: 4, restaurantId: 2, name: 'Classic Cheeseburger', price: 350, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=85', description: 'Juicy beef, cheese and fresh vegetables.' },
  { id: 5, restaurantId: 2, name: 'Double Burger', price: 480, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=400&q=85', description: 'Double beef with melted cheese.' },
  { id: 6, restaurantId: 2, name: 'French Fries', price: 120, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=85', description: 'Golden crispy fries.' },
  { id: 7, restaurantId: 3, name: 'Pepperoni Pizza', price: 520, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=85', description: 'Classic pizza with mozzarella.' },
  { id: 8, restaurantId: 3, name: 'Margherita Pizza', price: 420, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=85', description: 'Fresh tomato, basil and cheese.' },
  { id: 9, restaurantId: 4, name: 'Chocolate Cupcake', price: 100, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=85', description: 'Soft chocolate cupcake.' },
  { id: 10, restaurantId: 4, name: 'Strawberry Cake', price: 180, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=85', description: 'Fresh and creamy strawberry cake.' },
]

function Logo() {
  return (
    <a href="#home" className="brand">
      <span className="brand-mark">
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M8 39h35l8-12h7" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M15 39l5-13h20l8 13" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="19" cy="44" r="6" fill="#F4A77F" stroke="currentColor" strokeWidth="3"/>
          <circle cx="49" cy="44" r="6" fill="#F4A77F" stroke="currentColor" strokeWidth="3"/>
         
          <path d="M9 24h10M6 29h12" stroke="#EBA36F" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="brand-name">
        Shega
        <small>Delivery</small>
      </span>
    </a>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('Addis Ababa, Bole')
  const [isSubmitting, setIsSubmitting] = useState(false)
const [checkoutError, setCheckoutError] = useState('')
  
const [cartItems, setCartItems] = useState<
  { id: number; name: string; price: number; restaurantName: string; quantity: number }[]
>([])
const [selectedRestaurant, setSelectedRestaurant] = useState<number | null>(null)
const [cartOpen, setCartOpen] = useState(false)
const [checkoutOpen, setCheckoutOpen] = useState(false)

const [customerName, setCustomerName] = useState('')
const [customerPhone, setCustomerPhone] = useState('')
const [deliveryAddress, setDeliveryAddress] = useState('')
const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')
const [orderPlaced, setOrderPlaced] = useState(false)

const cartCount = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
)

const subtotal = cartItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
)

const deliveryFee = cartItems.length > 0 ? 50 : 0
const total = subtotal + deliveryFee

const addToCart = (item: typeof menuItems[number]) => {
  const restaurant = restaurants.find(
    (r) => r.id === item.restaurantId
  )

  setCartItems((current) => {
    const existing = current.find((cartItem) => cartItem.id === item.id)

    if (existing) {
      return current.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    }

    return [
      ...current,
      {
        id: item.id,
        name: item.name,
        price: item.price,
        restaurantName: restaurant?.name ?? 'Restaurant',
        quantity: 1,
      },
    ]
  })
}

const changeQuantity = (id: number, amount: number) => {
  setCartItems((current) =>
    current
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0)
  )
}

  const [favorites, setFavorites] = useState<number[]>([])

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesCategory =
      activeCategory === 'All' ||
      restaurant.category === activeCategory

    const matchesSearch =
      `${restaurant.name} ${restaurant.category} ${restaurant.description}`
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  return (
    <div className="app" id="home">
      <header className="navbar">
        <Logo />

        <nav className="nav-links">
          <a href="#home" className="active-link">Home</a>
          <a href="#restaurants">Restaurants</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <button
  className="cart-button"
  onClick={() => setCartOpen(true)}
  aria-label={`Cart with ${cartCount} items`}
>
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </button>
          <button className="login-button">♙ Sign in</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-star">★</span>
              GOOD FOOD, GOOD MOOD
            </span>

            <h1>
              Delicious food,<br />
              delivered with <span>love.</span>
            </h1>

            <p>
              Your favorite meals, from the best local restaurants
              in Ethiopia, delivered right to your door.
            </p>

            <form className="hero-search" onSubmit={(event) => {
              event.preventDefault()
              document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              <span className="location-icon">♧</span>
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Enter your delivery location..."
                aria-label="Delivery location"
              />
              <button type="submit">Find Food <span>→</span></button>
            </form>

            <div className="hero-benefits">
              <span>🌿 Fresh food</span>
              <i />
              <span>♧ Local favorites</span>
              <i />
              <span>ϟ Fast delivery</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-decoration" />
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=90"
              alt="A delicious freshly prepared meal"
            />
            <div className="rating-float">
              <span>⭐</span>
              <div><strong>4.9/5</strong><small>Customer love</small></div>
            </div>
            <div className="delivery-float">
              <span>🛵</span>
              <strong>On its way!</strong>
            </div>
            <span className="hero-leaf leaf-one">✦</span>
            <span className="hero-leaf leaf-two">✿</span>
          </div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-title">
            <div>
              <span className="eyebrow">WHAT ARE YOU CRAVING?</span>
              <h2>Explore categories</h2>
            </div>
            <a href="#restaurants" className="view-all">View all →</a>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`category-card ${activeCategory === category.name ? 'selected' : ''}`}
                onClick={() => setActiveCategory(category.name)}
              >
                <img src={category.image} alt="" />
                <span className="category-label">{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="restaurants-section" id="restaurants">
          <div className="restaurant-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Popular near you</h2>
              <p>Discover delicious meals from local favorites.</p>
            </div>

            <div className="restaurant-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search restaurants..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => (
              <article className="restaurant-card" key={restaurant.id}>
                <div className="restaurant-photo">
                  <img src={restaurant.image} alt={restaurant.name} />
                  <span className="rating-badge">⭐ {restaurant.rating} ({restaurant.reviews})</span>
                  <button
                    className={`favorite-button ${favorites.includes(restaurant.id) ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(restaurant.id)}
                    aria-label="Toggle favorite"
                  >
                    {favorites.includes(restaurant.id) ? '♥' : '♡'}
                  </button>
                </div>

                <div className="restaurant-info">
                  <div className="restaurant-name-row">
                    <h3>{restaurant.name}</h3>
                    <span className="open-label">OPEN</span>
                  </div>

                  <span className="restaurant-category">{restaurant.description}</span>

                  <div className="restaurant-details">
                    <span>◷ {restaurant.time}</span>
                    <span>♧ ETB {restaurant.delivery} delivery</span>
                  </div>

                 
                 <button
                   className="view-menu-button"
                    onClick={() => setSelectedRestaurant(restaurant.id)}
                 >
             View Menu <span>→</span>
             </button>

                </div>
              </article>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <p className="empty-message">No restaurants found. Try another search.</p>
          )}
        </section>

        <section className="bottom-banner" id="about">
          <div className="banner-scooter">🛵</div>
          <div className="banner-title">
            <span className="eyebrow">MADE FOR YOUR EVERYDAY</span>
            <h2>Good food brings us together.</h2>
          </div>
          <p>From local favorites to new discoveries, your next delicious meal is just around the corner.</p>
          <a href="#restaurants" className="banner-button">Order Now →</a>
        </section>

{selectedRestaurant !== null && (
  <div className="modal-overlay" onClick={() => setSelectedRestaurant(null)}>
    <section className="menu-modal" onClick={(event) => event.stopPropagation()}>
      <button className="modal-close" onClick={() => setSelectedRestaurant(null)}>×</button>

      <span className="eyebrow">EXPLORE THE MENU</span>
      <h2>{restaurants.find(r => r.id === selectedRestaurant)?.name}</h2>
      <p>Freshly prepared favorites, just for you.</p>

      <div className="menu-grid">
        {menuItems.filter(item => item.restaurantId === selectedRestaurant).map(item => (
          <article className="menu-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="menu-item-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="menu-item-bottom">
                <strong>ETB {item.price}</strong>
                <button onClick={() => addToCart(item)}>+ Add</button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button className="view-menu-button" onClick={() => {
        setSelectedRestaurant(null)
        setCartOpen(true)
      }}>
        View Cart ({cartCount})
      </button>
    </section>
  </div>
)}

{cartOpen && (
  <div className="modal-overlay" onClick={() => setCartOpen(false)}>
    <section className="cart-modal" onClick={(event) => event.stopPropagation()}>
      <button className="modal-close" onClick={() => setCartOpen(false)}>×</button>
      <span className="eyebrow">YOUR ORDER</span>
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <span>🛒</span>
          <h3>Your cart is empty</h3>
          <p>Explore our restaurants and find something delicious!</p>
          <button className="view-menu-button" onClick={() => setCartOpen(false)}>
            Explore Restaurants
          </button>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.restaurantName}</p>
                  <strong>ETB {item.price * item.quantity}</strong>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <p><span>Subtotal</span><strong>ETB {subtotal}</strong></p>
            <p><span>Delivery fee</span><strong>ETB {deliveryFee}</strong></p>
            <p className="cart-total"><span>Total</span><strong>ETB {total}</strong></p>
          </div>

          <button
  className="checkout-button"
  onClick={() => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }}
>
  Continue to Checkout →
</button>
        </>
      )}
    </section>
  </div>
)}{/* CHECKOUT MODAL */}

{checkoutOpen && (
  <div
    className="modal-overlay"
    onClick={() => setCheckoutOpen(false)}
  >
    <section
      className="checkout-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="modal-close"
        onClick={() => setCheckoutOpen(false)}
      >
        ×
      </button>

      <span className="eyebrow">ALMOST THERE</span>
      <h2>Complete Your Order</h2>
      <p className="checkout-description">
        Enter your details so we can deliver your food.
      </p>

      <form
       onSubmit={async (event) => {
  event.preventDefault()

  setIsSubmitting(true)
  setCheckoutError('')

  const { error } = await supabase
    .from('orders')
    .insert({
      customer_name: customerName,
      customer_phone: customerPhone,
      delivery_address: deliveryAddress,
      payment_method: paymentMethod,
      items: cartItems,
      subtotal: subtotal,
      delivery_fee: deliveryFee,
      total: total,
    })

  setIsSubmitting(false)

  if (error) {
    setCheckoutError(error.message)
    return
  }

  setCheckoutOpen(false)
  setOrderPlaced(true)
}}
      >
        <div className="checkout-field">
          <label htmlFor="customerName">Full Name</label>
          <input
            id="customerName"
            type="text"
            placeholder="Enter your full name"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            required
          />
        </div>

        <div className="checkout-field">
          <label htmlFor="customerPhone">Phone Number</label>
          <input
            id="customerPhone"
            type="tel"
            placeholder="09XXXXXXXX"
            value={customerPhone}
            onChange={(event) => setCustomerPhone(event.target.value)}
            pattern="(09|07)[0-9]{8}"
            title="Enter a valid Ethiopian mobile number starting with 09 or 07."
            required
          />
        </div>

        <div className="checkout-field">
          <label htmlFor="deliveryAddress">Delivery Address</label>
          <textarea
            id="deliveryAddress"
            placeholder="Enter your city, area, street or nearby landmark"
            value={deliveryAddress}
            onChange={(event) => setDeliveryAddress(event.target.value)}
            required
            rows={3}
          />
        </div>

        <div className="checkout-field">
          <label htmlFor="paymentMethod">Payment Method</label>
          <select
            id="paymentMethod"
            value={paymentMethod}
            onChange={(event) => setPaymentMethod(event.target.value)}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Telebirr">Telebirr</option>
          </select>
        </div>

        <div className="checkout-order-summary">
          <span>Order Total</span>
          <strong>ETB {total}</strong>
        </div>
{checkoutError && (
  <p style={{ color: 'red', fontSize: '13px' }}>
    {checkoutError}
  </p>
)}
        <button
  type="submit"
  className="checkout-button"
  disabled={isSubmitting}
>
  {isSubmitting ? 'Placing Order...' : 'Place My Order →'}
</button>
      </form>
    </section>
  </div>
)}

{/* ORDER CONFIRMATION */}

{orderPlaced && (
  <div className="modal-overlay">
    <section className="confirmation-modal">
      <div className="success-icon">✓</div>

      <span className="eyebrow">ORDER RECEIVED</span>

      <h2>Thank You, {customerName}!</h2>

      <p>
        Your order has been successfully submitted.
        We'll use your phone number to contact you about delivery.
      </p>

      <div className="confirmation-details">
        <p>
          <span>Phone</span>
          <strong>{customerPhone}</strong>
        </p>

        <p>
          <span>Delivery Address</span>
          <strong>{deliveryAddress}</strong>
        </p>

        <p>
          <span>Payment</span>
          <strong>{paymentMethod}</strong>
        </p>

        <p>
          <span>Total</span>
          <strong>ETB {total}</strong>
        </p>
      </div>

      <button
        className="checkout-button"
        onClick={() => {
          setOrderPlaced(false)
          setCartItems([])
          setCustomerName('')
          setCustomerPhone('')
          setDeliveryAddress('')
          setPaymentMethod('Cash on Delivery')
        }}
      >
        Back to Home
      </button>
    </section>
  </div>
)}

      </main>
      {selectedRestaurant !== null && (
  <div
    className="modal-overlay"
    onClick={() => setSelectedRestaurant(null)}
  >
    <section
      className="menu-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="modal-close"
        onClick={() => setSelectedRestaurant(null)}
      >
        ×
      </button>

      <span className="eyebrow">EXPLORE THE MENU</span>

      <h2>
        {restaurants.find(r => r.id === selectedRestaurant)?.name}
      </h2>

      <p>Freshly prepared favorites, just for you.</p>

      <div className="menu-grid">
        {menuItems
          .filter(item => item.restaurantId === selectedRestaurant)
          .map(item => (
            <article className="menu-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="menu-item-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="menu-item-bottom">
                  <strong>ETB {item.price}</strong>

                  <button onClick={() => addToCart(item)}>
                    + Add
                  </button>
                </div>
              </div>
            </article>
          ))}
      </div>

      <button
        className="view-menu-button"
        onClick={() => {
          setSelectedRestaurant(null)
          setCartOpen(true)
        }}
      >
        View Cart ({cartCount})
      </button>
    </section>
  </div>
)}

{cartOpen && (
  <div
    className="modal-overlay"
    onClick={() => setCartOpen(false)}
  >
    <section
      className="cart-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="modal-close"
        onClick={() => setCartOpen(false)}
      >
        ×
      </button>

      <span className="eyebrow">YOUR ORDER</span>
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <span>🛒</span>
          <h3>Your cart is empty</h3>
          <p>Explore our restaurants and find something delicious!</p>

          <button
            className="view-menu-button"
            onClick={() => setCartOpen(false)}
          >
            Explore Restaurants
          </button>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.restaurantName}</p>
                  <strong>ETB {item.price * item.quantity}</strong>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => changeQuantity(item.id, -1)}>
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => changeQuantity(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <p>
              <span>Subtotal</span>
              <strong>ETB {subtotal}</strong>
            </p>

            <p>
              <span>Delivery fee</span>
              <strong>ETB {deliveryFee}</strong>
            </p>

            <p className="cart-total">
              <span>Total</span>
              <strong>ETB {total}</strong>
            </p>
          </div>

         <button
  className="checkout-button"
  onClick={() => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }}
>
  Continue to Checkout →
</button>
        </>
      )}
    </section>
  </div>
)}

      <footer className="footer">
        <Logo />
        <p>Made with love in Ethiopia. © 2026 Shega Delivery.</p>
        <div className="social-links">
          <a href="#about" aria-label="Social links">●</a>
          <a href="#about" aria-label="Social links">➤</a>
          <a href="#about" aria-label="Social links">◎</a>
        </div>
      </footer>
    </div>
  )
}

export default App

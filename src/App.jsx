import { useEffect, useMemo, useState } from "react";
import "./App.css";

const menuItems = [
  {
    id: 1,
    name: "Kopi Susu Aren",
    category: "Coffee",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
    desc: "Kopi susu creamy dengan manis gula aren khas Indonesia.",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80",
    desc: "Espresso, susu hangat, dan foam lembut yang klasik.",
  },
  {
    id: 3,
    name: "Americano",
    category: "Coffee",
    price: 17000,
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=700&q=80",
    desc: "Kopi hitam ringan dengan rasa yang kuat dan bersih.",
  },
  {
    id: 4,
    name: "Matcha Latte",
    category: "Non Coffee",
    price: 20000,
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=700&q=80",
    desc: "Minuman matcha lembut dengan susu creamy.",
  },
  {
    id: 5,
    name: "Roti Bakar Coklat",
    category: "Snack",
    price: 16000,
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=700&q=80",
    desc: "Roti bakar hangat dengan topping coklat manis.",
  },
  {
    id: 6,
    name: "Kentang Goreng",
    category: "Snack",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
    desc: "Kentang goreng renyah cocok untuk teman ngopi.",
  },
];

const categories = ["All", "Coffee", "Non Coffee", "Snack"];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState("");

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("kopikita_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    note: "",
  });

  useEffect(() => {
    localStorage.setItem("kopikita_cart", JSON.stringify(cart));
  }, [cart]);

  const filteredMenus = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchSearch = item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchTerm]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const addToCart = (menu) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === menu.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === menu.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...prevCart, { ...menu, qty: 1 }];
    });

    setToast(`${menu.name} berhasil ditambahkan ke keranjang`);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    const confirmClear = confirm("Yakin ingin mengosongkan keranjang?");

    if (confirmClear) {
      setCart([]);
      setToast("Keranjang berhasil dikosongkan");

      setTimeout(() => {
        setToast("");
      }, 2500);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong.");
      return;
    }

    if (!customer.name || !customer.phone) {
      alert("Nama dan nomor WhatsApp wajib diisi.");
      return;
    }

    const adminWhatsApp = "6285265818793";

    const orderList = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name} x${item.qty} = ${formatPrice(
            item.price * item.qty
          )}`
      )
      .join("\n");

    const message = `Halo KopiKita, saya ingin pesan:

Nama: ${customer.name}
No WhatsApp: ${customer.phone}

Pesanan:
${orderList}

Total Item: ${totalItems}
Total Harga: ${formatPrice(totalPrice)}

Catatan:
${customer.note || "-"}

Terima kasih.`;

    const whatsappUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");

    setCart([]);
    setCustomer({
      name: "",
      phone: "",
      note: "",
    });
  };

  return (
    <div className="app">
      {toast && <div className="toast">{toast}</div>}

      <nav className="navbar">
        <a href="#home" className="logo">
          <span>☕</span>
          KopiKita
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">Tentang</a>
          <a href="#contact">Kontak</a>
        </div>

        <a href="#cart" className="cart-btn">
          Keranjang <span>{totalItems}</span>
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="badge">Fresh Coffee Every Day</p>

          <h1>
            Nikmati Kopi Terbaik untuk Hari yang Lebih <span>Hangat</span>
          </h1>

          <p className="hero-desc">
            KopiKita hadir untuk kamu yang ingin menikmati kopi, snack, dan
            suasana santai dengan rasa yang berarti.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="primary-btn">
              Lihat Menu
            </a>
            <a href="#about" className="secondary-btn">
              Tentang Kami
            </a>
          </div>
        </div>

        <div className="hero-card">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
            alt="KopiKita"
          />
          <div className="hero-card-info">
            <h3>Kopi Susu Aren</h3>
            <p>Menu favorit pelanggan KopiKita.</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <h2>25+</h2>
          <p>Menu Pilihan</p>
        </div>
        <div>
          <h2>1K+</h2>
          <p>Pelanggan Puas</p>
        </div>
        <div>
          <h2>4.8</h2>
          <p>Rating Kopi</p>
        </div>
        <div>
          <h2>100%</h2>
          <p>Biji Kopi Pilihan</p>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-head">
          <p>Menu Favorit</p>
          <h2>Pilih Menu KopiKita</h2>
          <span>
            Mulai dari kopi susu, non-coffee, sampai snack teman nongkrong.
          </span>
        </div>

        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Cari menu favorit kamu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredMenus.length === 0 ? (
          <div className="not-found">
            <h3>Menu tidak ditemukan</h3>
            <p>Coba cari dengan kata kunci lain.</p>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredMenus.map((menu) => (
              <div className="menu-card" key={menu.id}>
                <img src={menu.image} alt={menu.name} />

                <div className="menu-content">
                  <div className="menu-top">
                    <h3>{menu.name}</h3>
                    <span>{menu.category}</span>
                  </div>

                  <p>{menu.desc}</p>

                  <div className="menu-bottom">
                    <strong>{formatPrice(menu.price)}</strong>
                    <button onClick={() => addToCart(menu)}>Tambah</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="cart-section" id="cart">
        <div className="section-head">
          <p>Keranjang</p>
          <h2>Pesanan Kamu</h2>
          <span>Cek pesanan sebelum checkout.</span>
        </div>

        <div className="cart-box">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <h3>Keranjang masih kosong</h3>
              <p>Pilih menu favorit kamu dulu.</p>
            </div>
          ) : (
            <>
              <div className="cart-list">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-info">
                      <h3>{item.name}</h3>
                      <p>{formatPrice(item.price)}</p>
                    </div>

                    <div className="qty-control">
                      <button onClick={() => decreaseQty(item.id)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>

                    <strong>{formatPrice(item.price * item.qty)}</strong>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>

              <div className="checkout-card">
                <h3>Ringkasan Pesanan</h3>

                <button className="clear-cart-btn" onClick={clearCart}>
                  Kosongkan Keranjang
                </button>

                <div className="checkout-row">
                  <span>Total Item</span>
                  <strong>{totalItems}</strong>
                </div>

                <div className="checkout-row">
                  <span>Total Harga</span>
                  <strong>{formatPrice(totalPrice)}</strong>
                </div>

                <div className="checkout-form">
                  <input
                    type="text"
                    name="name"
                    placeholder="Nama kamu"
                    value={customer.name}
                    onChange={handleCustomerChange}
                  />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Nomor WhatsApp kamu"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                  />

                  <textarea
                    name="note"
                    placeholder="Catatan pesanan, contoh: jangan terlalu manis"
                    value={customer.note}
                    onChange={handleCustomerChange}
                  ></textarea>
                </div>

                <button className="checkout-btn" onClick={handleCheckout}>
                  Checkout via WhatsApp
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
            alt="Cafe"
          />
        </div>

        <div className="about-content">
          <p className="badge dark">Tentang KopiKita</p>

          <h2>Tempat Ngopi Santai dengan Rasa yang Berarti</h2>

          <p>
            KopiKita adalah warung kopi modern yang mengutamakan rasa, suasana,
            dan kenyamanan. Kami menyediakan berbagai pilihan kopi, minuman
            non-coffee, dan snack untuk menemani hari kamu.
          </p>

          <div className="about-list">
            <div>✅ Biji kopi pilihan</div>
            <div>✅ Harga ramah mahasiswa</div>
            <div>✅ Tempat nyaman untuk nongkrong</div>
            <div>✅ Bisa pesan online</div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-head">
          <p>Kontak</p>
          <h2>Kunjungi KopiKita</h2>
          <span>Kami siap menemani waktu santai kamu.</span>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>📍 Lokasi</h3>
            <p>Padang, Sumatera Barat</p>
          </div>

          <div className="contact-card">
            <h3>📱 WhatsApp</h3>
            <p>+62 852-6581-8793</p>
          </div>

          <div className="contact-card">
            <h3>⏰ Jam Buka</h3>
            <p>09.00 - 23.00 WIB</p>
          </div>
        </div>
      </section>

      <footer>
        <h3>KopiKita</h3>
        <p>© 2026 KopiKita. Dibuat oleh Afrizal Noer.</p>
      </footer>
    </div>
  );
}

export default App;
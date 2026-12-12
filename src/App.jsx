
import React, { useEffect, useState } from "react";
import "./App.css";
import Admin from "./Admin.jsx";
import Checkout from "./Checkout.jsx";

const initialProducts = [
  { id: 1, name: "Yangi yil archasi", price: 250000, description: "Chiroyli bayram archasi", emoji: "🎄" },
  { id: 2, name: "Rangli chiroqlar", price: 65000, description: "Uy uchun LED chiroqlar", emoji: "💡" },
  { id: 3, name: "Archa sharlari", price: 45000, description: "Rangli archa bezaklari", emoji: "🔴" },
  { id: 4, name: "Qorbobo", price: 120000, description: "Yangi yil bezagi", emoji: "🎅" },
  { id: 5, name: "Sovg‘a qutisi", price: 35000, description: "Bayram sovg‘asi uchun", emoji: "🎁" },
  { id: 6, name: "Yulduz bezagi", price: 55000, description: "Archa uchun yulduz", emoji: "⭐" },
];

export default function App() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("newyear_products");
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("newyear_cart") || "[]");
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("newyear_theme") === "dark"
  );

  useEffect(() => {
    localStorage.setItem("newyear_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("newyear_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("newyear_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addToCart = (product) => {
    setCart((old) => {
      const found = old.find((item) => item.id === product.id);
      if (found) {
        return old.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...old, { ...product, quantity: 1 }];
    });
    alert("Mahsulot savatga qo‘shildi!");
  };

  const toggleFavorite = (id) => {
    setFavorites((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );
  };

  const changeQuantity = (id, amount) => {
    setCart((old) =>
      old
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const snowflakes = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    duration: `${6 + (i % 8)}s`,
    delay: `${(i % 10) * -1}s`,
  }));

  if (page === "admin") {
    return (
      <div className={`app ${darkMode ? "dark-mode" : "light-mode"}`}>
        <button style={styles.backButton} onClick={() => setPage("home")}>
          ← Do‘konga qaytish
        </button>
        <Admin products={products} setProducts={setProducts} />
      </div>
    );
  }

  if (page === "checkout") {
    return (
      <div className={`app ${darkMode ? "dark-mode" : "light-mode"}`}>
        <Checkout
          cart={cart}
          setCart={setCart}
          onBack={() => setPage("home")}
        />
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? "dark-mode" : "light-mode"}`}>
      <div className="snow">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            style={{
              left: flake.left,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="christmas-lights">
        {Array.from({ length: 30 }, (_, i) => <i key={i} />)}
      </div>

      <header className="header">
        <h1 onClick={() => setPage("home")}>🎄 YangiYil</h1>

        <nav>
          <button onClick={() => setPage("home")}>Bosh sahifa</button>
          <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
            Mahsulotlar
          </button>
          <button onClick={() => setPage("favorites")}>
            ❤️ Sevimlilar ({favorites.length})
          </button>
          <button onClick={() => setPage("cart")}>
            🛒 Savat ({cartCount})
          </button>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Yorug‘" : "🌙 Qorong‘i"}
          </button>
        </nav>
      </header>

      {page === "home" && (
        <>
          <section className="hero">
            <h2>Yangi yil mo‘jizasi shu yerdan boshlanadi!</h2>
            <p>Uyingizga bayram kayfiyatini olib keling 🎁</p>
            <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
              Xarid qilish
            </button>
          </section>

          <section className="products-section" id="products">
            <h2>🎁 Bayram mahsulotlari</h2>

            <div className="product-grid">
              {products.map((product) => (
                <div className="product-card" key={product.id}>
                  {product.image ? (
                    <img
                      className="product-emoji"
                      src={product.image}
                      alt={product.name}
                    />
                  ) : (
                    <div className="product-emoji">{product.emoji || "🎄"}</div>
                  )}

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <strong>{Number(product.price).toLocaleString("uz-UZ")} so‘m</strong>

                  <button onClick={() => addToCart(product)}>
                    🛒 Savatga qo‘shish
                  </button>

                  <button onClick={() => toggleFavorite(product.id)}>
                    {favorites.includes(product.id) ? "❤️ Sevimlidan olish" : "🤍 Sevimliga"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {page === "favorites" && (
        <section className="products-section">
          <h2>❤️ Sevimli mahsulotlar</h2>
          <div className="product-grid">
            {products.filter((p) => favorites.includes(p.id)).map((product) => (
              <div className="product-card" key={product.id}>
                <h3>{product.name}</h3>
                <strong>{Number(product.price).toLocaleString("uz-UZ")} so‘m</strong>
                <button onClick={() => addToCart(product)}>Savatga qo‘shish</button>
                <button onClick={() => toggleFavorite(product.id)}>❤️ Olib tashlash</button>
              </div>
            ))}
          </div>
          {favorites.length === 0 && <p>Hozircha sevimlilar bo‘sh.</p>}
        </section>
      )}

      {page === "cart" && (
        <section className="products-section">
          <h2>🛒 Savatingiz</h2>

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{(item.price * item.quantity).toLocaleString("uz-UZ")} so‘m</p>
              </div>

              <div>
                <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                <span style={{ margin: "0 12px" }}>{item.quantity}</span>
                <button onClick={() => changeQuantity(item.id, 1)}>+</button>
              </div>
            </div>
          ))}

          {cart.length > 0 ? (
            <>
              <h2>
                Jami: {cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString("uz-UZ")} so‘m
              </h2>
              <button className="checkout-button" onClick={() => setPage("checkout")}>
                Buyurtma berish
              </button>
            </>
          ) : (
            <p>Savatingiz hozircha bo‘sh.</p>
          )}
        </section>
      )}

      <footer className="footer">
        <p>🎄 YangiYil — Bayramingiz muborak! 🎄</p>
        <button onClick={() => setPage("admin")}>Admin panel</button>
      </footer>
    </div>
  );
}

const styles = {
  backButton: {
    margin: 15,
    padding: "10px 18px",
    border: "none",
    borderRadius: 8,
    background: "#174b35",
    color: "white",
  },
};

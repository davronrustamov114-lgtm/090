
import React, { useState } from "react";

export default function Checkout({ cart = [], setCart, onBack }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const submitOrder = (e) => {
    e.preventDefault();

    if (!cart.length) {
      alert("Savatingiz bo‘sh!");
      return;
    }

    const order = {
      id: Date.now(),
      customer: { name, phone, address },
      items: cart,
      total,
      date: new Date().toLocaleString("uz-UZ"),
      status: "Yangi",
    };

    const orders = JSON.parse(
      localStorage.getItem("newyear_orders") || "[]"
    );

    localStorage.setItem(
      "newyear_orders",
      JSON.stringify([...orders, order])
    );

    setCart([]);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="products-section" style={styles.center}>
        <div style={{ fontSize: 75 }}>🎉</div>
        <h1>Buyurtma qabul qilindi!</h1>
        <p>Bayramingiz muborak!</p>
        <button style={styles.button} onClick={onBack}>
          Do‘konga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="products-section">
      <button style={styles.back} onClick={onBack}>
        ← Orqaga
      </button>

      <h2>🎄 Buyurtmani rasmiylashtirish</h2>

      <div style={styles.layout}>
        <form style={styles.form} onSubmit={submitOrder}>
          <h3>Ma’lumotlaringiz</h3>

          <label>Ismingiz</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ismingiz"
          />

          <label>Telefon raqamingiz</label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+998 90 123 45 67"
          />

          <label>Manzilingiz</label>
          <textarea
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Yetkazib berish manzili"
          />

          <button style={styles.button} type="submit">
            Buyurtmani tasdiqlash
          </button>
        </form>

        <div style={styles.summary}>
          <h3>🛒 Buyurtmangiz</h3>

          {cart.map((item) => (
            <div key={item.id} style={styles.item}>
              <span>{item.name} × {item.quantity}</span>
              <strong>
                {(item.price * item.quantity).toLocaleString("uz-UZ")} so‘m
              </strong>
            </div>
          ))}

          <hr style={{ margin: "20px 0" }} />

          <h3>Jami: {total.toLocaleString("uz-UZ")} so‘m</h3>
        </div>
      </div>
    </div>
  );
}

const styles = {
  center: {
    textAlign: "center",
    minHeight: "70vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 25,
    marginTop: 30,
  },
  form: {
    background: "var(--card, white)",
    color: "var(--text, #173d2d)",
    padding: 25,
    borderRadius: 18,
    display: "grid",
    gap: 13,
  },
  summary: {
    background: "var(--card, white)",
    color: "var(--text, #173d2d)",
    padding: 25,
    borderRadius: 18,
    height: "fit-content",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
    padding: "15px 0",
    borderBottom: "1px solid #ddd",
  },
  button: {
    background: "#174b35",
    color: "white",
    border: "none",
    padding: 14,
    borderRadius: 10,
    cursor: "pointer",
  },
  back: {
    background: "transparent",
    border: "none",
    color: "var(--text, #173d2d)",
    padding: 10,
    cursor: "pointer",
  },
};

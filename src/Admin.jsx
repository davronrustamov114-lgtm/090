
import React, { useState } from "react";

export default function Admin({ products = [], setProducts }) {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [section, setSection] = useState("products");

  const saveProduct = (e) => {
    e.preventDefault();

    if (!name.trim() || !price || Number(price) <= 0) {
      alert("Mahsulot nomi va narxini kiriting!");
      return;
    }

    const product = {
      id: editingId || Date.now(),
      name,
      price: Number(price),
      description,
      image,
      emoji: "🎄",
    };

    if (editingId) {
      setProducts(products.map((p) => p.id === editingId ? product : p));
    } else {
      setProducts([...products, product]);
    }

    resetForm();
    setSection("products");
    alert("Mahsulot saqlandi!");
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setDescription("");
    setImage("");
    setEditingId(null);
  };

  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description || "");
    setImage(product.image || "");
    setEditingId(product.id);
    setSection("add");
  };

  const deleteProduct = (id) => {
    if (window.confirm("Mahsulotni o‘chirmoqchimisiz?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const uploadImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Faqat rasm yuklang!");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Rasm hajmi 2 MB dan kichik bo‘lsin!");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  if (!loggedIn) {
    return (
      <div style={styles.login}>
        <form style={styles.loginBox} onSubmit={(e) => {
          e.preventDefault();
          if (password === "0000") setLoggedIn(true);
          else alert("Parol noto‘g‘ri!");
        }}>
          <h1>🔐 Admin panel</h1>
          <p>Maxsus parolni kiriting</p>
          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button style={styles.green}>Kirish</button>
        </form>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1>🎄 Admin boshqaruv paneli</h1>

      <div style={styles.stats}>
        <div style={styles.stat}>
          <h2>{products.length}</h2>
          <p>Jami mahsulot</p>
        </div>
        <div style={styles.stat}>
          <h2>
            {products.reduce((sum, p) => sum + Number(p.price || 0), 0).toLocaleString("uz-UZ")}
          </h2>
          <p>Mahsulotlar qiymati (so‘m)</p>
        </div>
      </div>

      <div style={styles.menu}>
        <button onClick={() => setSection("products")}>Mahsulotlar</button>
        <button onClick={() => setSection("add")}>+ Mahsulot qo‘shish</button>
        <button onClick={() => setSection("stats")}>Statistika</button>
        <button onClick={() => setLoggedIn(false)}>Chiqish</button>
      </div>

      {section === "products" && (
        <div>
          <h2>Mahsulotlar ({products.length})</h2>
          <div style={styles.grid}>
            {products.map((p) => (
              <div key={p.id} style={styles.card}>
                {p.image ? (
                  <img src={p.image} alt={p.name} style={styles.image} />
                ) : (
                  <div style={styles.placeholder}>🎄</div>
                )}
                <h3>{p.name}</h3>
                <p>{Number(p.price).toLocaleString("uz-UZ")} so‘m</p>
                <p>{p.description}</p>
                <button onClick={() => editProduct(p)}>Tahrirlash</button>
                <button style={styles.red} onClick={() => deleteProduct(p.id)}>
                  O‘chirish
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === "add" && (
        <form style={styles.form} onSubmit={saveProduct}>
          <h2>{editingId ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}</h2>

          <label>Mahsulot nomi</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Masalan: archa bezagi" required />

          <label>Narxi (so‘m)</label>
          <input type="number" min="1" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="50000" required />

          <label>Tavsifi</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Mahsulot haqida..." />

          <label>Mahsulot rasmi</label>
          <input type="file" accept="image/*" onChange={uploadImage} />

          {image && <img src={image} alt="Ko‘rinish" style={styles.preview} />}

          <button style={styles.green}>Saqlash</button>
          <button type="button" onClick={resetForm}>Tozalash</button>
        </form>
      )}

      {section === "stats" && (
        <div style={styles.stat}>
          <h2>📊 Mahsulotlar statistikasi</h2>
          <p>Jami mahsulot: {products.length}</p>
          <p>
            Eng qimmat mahsulot: {products.length
              ? Math.max(...products.map((p) => Number(p.price) || 0)).toLocaleString("uz-UZ") + " so‘m"
              : "—"}
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "80vh",
    padding: "35px 6%",
    background: "#f7f4e9",
    color: "#173d2d",
  },
  login: {
    minHeight: "80vh",
    display: "grid",
    placeItems: "center",
    background: "#f7f4e9",
  },
  loginBox: {
    background: "white",
    padding: 35,
    borderRadius: 20,
    width: "min(90%, 380px)",
    display: "grid",
    gap: 15,
    textAlign: "center",
  },
  stats: {
    display: "flex",
    flexWrap: "wrap",
    gap: 15,
    margin: "25px 0",
  },
  stat: {
    background: "white",
    color: "#174b35",
    padding: 25,
    borderRadius: 15,
    marginBottom: 15,
  },
  menu: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 30,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: 20,
    marginTop: 20,
  },
  card: {
    background: "white",
    padding: 18,
    borderRadius: 15,
    display: "grid",
    gap: 10,
  },
  image: {
    width: "100%",
    height: 160,
    objectFit: "cover",
    borderRadius: 10,
  },
  placeholder: {
    height: 160,
    display: "grid",
    placeItems: "center",
    fontSize: 65,
    background: "#eee",
    borderRadius: 10,
  },
  form: {
    maxWidth: 550,
    background: "white",
    padding: 25,
    borderRadius: 18,
    display: "grid",
    gap: 12,
  },
  preview: {
    width: "100%",
    maxHeight: 220,
    objectFit: "contain",
  },
  green: {
    background: "#174b35",
    color: "white",
    padding: 13,
    border: 0,
    borderRadius: 9,
  },
  red: {
    background: "#c52b40",
    color: "white",
    border: 0,
    padding: 10,
    borderRadius: 8,
  },
};

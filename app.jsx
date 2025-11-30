const { useState } = React;

function TiendaRopa() {
  const sampleProducts = [
{
  id: 1,
  title: "Abrigo Trench de Lana y Cashmere",
  price: 1299, 
  colors: ["Beige Trench", "Gris Carbón", "Caoba"],
  sizes: ["XS", "S", "M", "L", "XL"],
  images: [
    "https://i.ibb.co/Q7Gn2rnC/abrigo-back.jpg",
    "https://i.ibb.co/Fv2BHcn/abrigo-detail.jpg",
    "https://i.ibb.co/Fv2BHcn/abrigo-detail.jpg",
  ],
  description: "Abrigo trench en mezcla de lana y cashmere..."
},
    {
      id: 2,
      title: "Cárdigan Largo Oversized",
      price: 699,
      colors: ["Gris Heather", "Beige", "Marrón Terroso"],
      images: [
        "https://i.ibb.co/C5RqXRsL/image-2.jpg",
        "https://i.ibb.co/C5RqXRsL/image-2.jpg",
      ],
      description: "Cárdigan largo de punto grueso. Silueta oversized perfecta para leggings o jeans.",
    },
    {
      id: 3,
      title: "Suéter Térmico Merino Wool",
      price: 549,
      colors: ["Azul Marino", "Rojo Burdeos", "Gris Carbón"],
  sizes: ["S", "M", "L", "XL"],
      images: [
        "https://i.ibb.co/jvnGZjCv/image-3.jpg",
        "https://i.ibb.co/jvnGZjCv/image-3b.jpg",
      ],
      description: "Suéter técnico de lana merino. Regula temperatura y evita olores. Ideal para actividades outdoor.",
    },
  ];

  const [products] = useState(sampleProducts);
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);

  function addToCart(product, size = null, color = null) {
    const item = { ...product, size, color, qty: 1 };
    setCart((c) => {
      const existingIndex = c.findIndex(
        (x) => x.id === item.id && x.size === size && x.color === color
      );
      if (existingIndex >= 0) {
        const copy = [...c];
        copy[existingIndex].qty += 1;
        return copy;
      }
      return [...c, item];
    });
    setCartOpen(true);
  }

  function removeFromCart(index) {
    setCart((c) => c.filter((_, i) => i !== index));
  }

  function changeQty(index, qty) {
    setCart((c) => c.map((it, i) => (i === index ? { ...it, qty } : it)));
  }

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="font-bold text-xl">ModaPrime</div>
            <nav className="hidden md:flex gap-4 text-sm text-gray-600">
              <a className="hover:underline">Hombre</a>
              <a className="hover:underline">Mujer</a>
              <a className="hover:underline">Accesorios</a>
              <a className="hover:underline">Ofertas</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar ropa, tallas, colores..."
                className="border rounded-full px-3 py-1 text-sm w-64"
              />
            </div>
            <button
              onClick={() => setCartOpen((s) => !s)}
              className="relative p-2 rounded-full hover:bg-gray-100"
              title="Carrito"
            >
              🛒
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs px-1">{cart.length}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-white to-gray-100 rounded-lg p-6 flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-semibold">Nueva colección — Estilo y comodidad</h1>
            <p className="mt-2 text-gray-600">Ropa pensada para el día a día. Envíos a todo México. Pago 100% seguro.</p>
            <div className="mt-4 flex gap-3">
              <button className="bg-black text-white px-4 py-2 rounded-md">Ver colección</button>
              <button className="border px-4 py-2 rounded-md">Explorar ofertas</button>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            <img src="https://i.ibb.co/JW3NYzxM/image-4.jpg" className="rounded-md shadow-md" />
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 pb-12">
        <div className="grid md:grid-cols-4 gap-6">
          <aside className="md:col-span-1 bg-white p-4 rounded-md shadow-sm">
            <h3 className="font-semibold">Filtros</h3>
            <div className="mt-3 text-sm text-gray-600">(Ejemplo) Filtrar por precio y talla aquí.</div>
            <div className="mt-4">
              <label className="block text-xs text-gray-500">Buscar</label>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full border rounded px-2 py-1 mt-1 text-sm"
              />
            </div>
          </aside>

          <section className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <article key={p.id} className="bg-white rounded-md shadow-sm overflow-hidden">
                <img src={p.images[0]} className="object-cover w-full h-56" />
                <div className="p-4">
                  <h4 className="font-medium">{p.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">${p.price} MXN</p>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => setSelectedProduct(p)} className="border px-3 py-1 rounded text-sm">Ver</button>
                    <button onClick={() => addToCart(p)} className="ml-auto bg-black text-white px-3 py-1 rounded text-sm">Añadir</button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600 flex justify-between">
          <div>
            <div className="font-semibold">ModaPrime</div>
            <div className="mt-2">Política de privacidad · Devoluciones · Envíos</div>
          </div>
        </div>
      </footer>

      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full overflow-hidden p-4">
            <h3 className="text-xl font-semibold">{selectedProduct.title}</h3>
            <p className="text-gray-600 mt-2">{selectedProduct.description}</p>
            <p className="mt-3 font-medium">${selectedProduct.price} MXN</p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  addToCart(selectedProduct, selectedProduct.sizes[0], selectedProduct.colors[0]);
                  setSelectedProduct(null);
                }}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Añadir al carrito
              </button>
              <button onClick={() => setSelectedProduct(null)} className="border px-4 py-2 rounded">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`${isCartOpen ? "translate-x-0" : "translate-x-full"} fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-lg z-50 transform transition-transform`}>
        <div className="p-4 flex items-center justify-between border-b">
          <h4 className="font-semibold">Tu carrito</h4>
          <button onClick={() => setCartOpen(false)}>Cerrar</button>
        </div>

        <div className="p-4 overflow-y-auto h-[70vh]">
          {cart.length === 0 && <div className="text-gray-500">Tu carrito está vacío</div>}

          {cart.map((it, i) => (
            <div key={i} className="flex items-center gap-3 border-b py-3">
              <img src={it.images[0]} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-medium">{it.title}</div>
                <div className="text-sm text-gray-500">
                  {it.size ? `Talla ${it.size}` : ""} {it.color ? `· ${it.color}` : ""}
                </div>

                <input
                  type="number"
                  value={it.qty}
                  min={1}
                  onChange={(e) => changeQty(i, Number(e.target.value))}
                  className="w-16 border rounded px-2 py-1 text-sm mt-1"
                />
              </div>
              <button onClick={() => removeFromCart(i)} className="text-red-500">X</button>
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
          <div className="flex justify-between font-medium">
            Total <span>${total}</span>
          </div>
          <button className="w-full bg-black text-white py-2 rounded mt-3">
            Proceder al pago
          </button>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TiendaRopa />);
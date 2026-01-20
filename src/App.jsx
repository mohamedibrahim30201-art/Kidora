// Kidora E-commerce Website – FINAL LAUNCH VERSION // Single-file React app (App.jsx) // Ready for GitHub + Vercel deployment

import { useState, useEffect } from "react"; import { ShoppingCart, Phone, Mail, Facebook, Instagram, Truck } from "lucide-react";

export default function KidoraApp() { /* ========================= Language ========================== */ const [lang, setLang] = useState("ar");

const t = { ar: { brandTag: "للدراجات ولعب الأطفال", heroTitle: "دراجات ولعب آمنة لأطفالك", heroDesc: "منتجات موثوقة يحبها الأطفال ويطمئن لها الآباء", shopNow: "تسوق الآن", orderNow: "اطلب الآن", products: "منتجاتنا", inStock: "متوفر", outStock: "غير متوفر", checkout: "إتمام الطلب", name: "الاسم", phone: "رقم الهاتف", address: "العنوان", notes: "ملاحظات", submit: "تأكيد الطلب", shipping: "الشحن", total: "الإجمالي", about: "عن كيدورا", contact: "تواصل معنا", }, en: { brandTag: "for Bicycles & Toys", heroTitle: "Safe & Joyful Products for Kids", heroDesc: "Products parents trust and kids love", shopNow: "Shop Now", orderNow: "Order Now", products: "Products", inStock: "In Stock", outStock: "Out of Stock", checkout: "Checkout", name: "Name", phone: "Phone", address: "Address", notes: "Notes", submit: "Submit Order", shipping: "Shipping", total: "Total", about: "About Kidora", contact: "Contact Us", }, };

/* ========================= Products ========================== */ const [products, setProducts] = useState(() => { const saved = localStorage.getItem("kidora_products"); return saved ? JSON.parse(saved) : [ { id: 1, name: "دراجة أطفال 16 بوصة", category: "Bicycles", price: 3500, shippingCost: 200, stock: true, description: "دراجة آمنة ومناسبة للأطفال من سن 4 إلى 6 سنوات.", images: ["https://via.placeholder.com/400x300"], }, { id: 2, name: "لعبة تعليمية", category: "Toys", price: 850, shippingCost: 80, stock: true, description: "لعبة تعليمية ممتعة لتنمية مهارات الطفل.", images: ["https://via.placeholder.com/400x300"], }, ]; });

useEffect(() => { localStorage.setItem("kidora_products", JSON.stringify(products)); }, [products]);

/* ========================= Checkout ========================== */ const [selectedProduct, setSelectedProduct] = useState(null); const [order, setOrder] = useState({ name: "", phone: "", address: "", notes: "" });

function submitOrder() { if (!order.name || !order.phone || !order.address) { alert("من فضلك أكمل البيانات المطلوبة"); return; }

const newOrder = {
  id: Date.now(),
  product: selectedProduct.name,
  price: selectedProduct.price,
  shipping: selectedProduct.shippingCost,
  total: selectedProduct.price + selectedProduct.shippingCost,
  customer: order,
  status: "جديد",
  date: new Date().toLocaleString(),
};

const orders = JSON.parse(localStorage.getItem("kidora_orders") || "[]");
orders.push(newOrder);
localStorage.setItem("kidora_orders", JSON.stringify(orders));

alert("تم إرسال الطلب بنجاح، سيتم التواصل معك قريباً");
setSelectedProduct(null);
setOrder({ name: "", phone: "", address: "", notes: "" });

}

/* ========================= UI ========================== / return ( <div className="min-h-screen bg-gray-50 text-gray-800"> {/ Header */} <header className="bg-white shadow sticky top-0 z-50"> <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center"> <div> <h1 className="text-3xl font-bold text-pink-600">kidora</h1> <p className="text-sm text-gray-500">{t[lang].brandTag}</p> <div className="flex gap-2 mt-1"> <button onClick={() => setLang("ar")} className={lang === "ar" ? "font-bold" : ""}>AR</button> <span>|</span> <button onClick={() => setLang("en")} className={lang === "en" ? "font-bold" : ""}>EN</button> </div> </div> <ShoppingCart /> </div> </header>

{/* Hero */}
  <section className="bg-gradient-to-r from-pink-100 to-yellow-100 py-16 text-center">
    <h2 className="text-4xl font-bold mb-4">{t[lang].heroTitle}</h2>
    <p className="mb-6">{t[lang].heroDesc}</p>
    <button className="bg-pink-600 text-white px-6 py-3 rounded-2xl">{t[lang].shopNow}</button>
  </section>

  {/* Products */}
  <section className="max-w-7xl mx-auto px-4 py-16">
    <h3 className="text-2xl font-semibold mb-8">{t[lang].products}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <div key={p.id} className="bg-white rounded-2xl shadow">
          <img src={p.images[0]} alt={p.name} className="rounded-t-2xl w-full h-48 object-cover" />
          <div className="p-4">
            <h4 className="font-semibold text-lg">{p.name}</h4>
            <p className="text-pink-600 font-bold">{p.price} EGP</p>
            <p className="text-sm flex items-center gap-1 text-gray-600"><Truck size={14}/> {t[lang].shipping}: {p.shippingCost} EGP</p>
            <p className={p.stock ? "text-green-600" : "text-red-600"}>
              {p.stock ? t[lang].inStock : t[lang].outStock}
            </p>
            <button
              onClick={() => setSelectedProduct(p)}
              className="mt-4 w-full bg-pink-600 text-white py-2 rounded-xl"
            >
              {t[lang].orderNow}
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>

  {/* Checkout */}
  {selectedProduct && (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-2xl max-w-md w-full">
        <h3 className="text-xl font-bold mb-4">{t[lang].checkout}</h3>
        <p className="mb-2">{selectedProduct.name}</p>
        <p>{selectedProduct.price} EGP</p>
        <p>{t[lang].shipping}: {selectedProduct.shippingCost} EGP</p>
        <p className="font-bold mt-2">{t[lang].total}: {selectedProduct.price + selectedProduct.shippingCost} EGP</p>

        <input className="w-full border p-2 mt-3 rounded" placeholder={t[lang].name}
          value={order.name} onChange={(e) => setOrder({ ...order, name: e.target.value })} />
        <input className="w-full border p-2 mt-3 rounded" placeholder={t[lang].phone}
          value={order.phone} onChange={(e) => setOrder({ ...order, phone: e.target.value })} />
        <textarea className="w-full border p-2 mt-3 rounded" placeholder={t[lang].address}
          value={order.address} onChange={(e) => setOrder({ ...order, address: e.target.value })} />
        <textarea className="w-full border p-2 mt-3 rounded" placeholder={t[lang].notes}
          value={order.notes} onChange={(e) => setOrder({ ...order, notes: e.target.value })} />

        <div className="flex gap-2 mt-4">
          <button onClick={submitOrder} className="flex-1 bg-pink-600 text-white py-2 rounded-xl">
            {t[lang].submit}
          </button>
          <button onClick={() => setSelectedProduct(null)} className="flex-1 border rounded-xl">
            إلغاء
          </button>
        </div>
      </div>
    </div>
  )}

  {/* Footer */}
  <footer className="bg-gray-800 text-white py-6 text-center">
    <p>© 2026 kidora</p>
  </footer>
</div>

); }

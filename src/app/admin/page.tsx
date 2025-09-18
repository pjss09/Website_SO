"use client";
import { useState } from "react";
import PageContainer from '../../components/PageContainer';
import UISection from '../../components/UISection';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';

type AdminProduct = { name: string; desc?: string; price: number };
type AdminProducts = Record<string, Record<string, AdminProduct[]>>;

type ProductForm = {
  brand: string;
  name: string;
  desc: string;
  price: string; // kept as string for the input value
};

type EditIndex = { brand: string; idx: number } | null;

export default function AdminPage() {
  const [password, setPassword] = useState<string>("");
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // hooks at top level
  const [tab, setTab] = useState<string>("Frames");
  const defaultProducts: AdminProducts = { Frames: {}, Sunglasses: {}, Lenses: {} };
  const [products, setProducts] = useState<AdminProducts>(defaultProducts);
  const [form, setForm] = useState<ProductForm>({ brand: "", name: "", desc: "", price: "" });
  const [msg, setMsg] = useState<string>("");
  const [editIdx, setEditIdx] = useState<EditIndex>(null);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === "sachdeva@admin") {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Incorrect password. Try again.");
    }
  }

  if (!loggedIn) {
    return (
      <PageContainer>
        <UISection>
          <div className="max-w-sm mx-auto mt-6">
            <UICard>
              <h1 className="text-2xl font-bold mb-4 text-[var(--brand)]">Admin Login</h1>
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="border border-[var(--accent)] rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]"
                  required
                />
                <div className="flex gap-2">
                  <UIButton type="submit">Login</UIButton>
                </div>
                {error && <div className="text-red-600 text-sm mt-2">{error}</div>}
              </form>
            </UICard>
          </div>
        </UISection>
      </PageContainer>
    );
  }


  function handleFormChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!form.brand || !form.name || !form.price) {
      setMsg("Brand, name, and price are required.");
      return;
    }
    setMsg("");
    setProducts((prev: AdminProducts) => {
      const updated: AdminProducts = { ...prev };
      if (!updated[tab][form.brand]) updated[tab][form.brand] = [];
      if (editIdx) {
        // Edit existing product
        updated[tab][form.brand][editIdx.idx] = { name: form.name, desc: form.desc, price: Number(form.price) };
      } else {
        // Add new product
        updated[tab][form.brand].push({ name: form.name, desc: form.desc, price: Number(form.price) });
      }
      return { ...updated };
    });
    setForm({ brand: "", name: "", desc: "", price: "" });
    setMsg(editIdx ? "Product updated (UI only)" : "Product added (UI only, not saved to file)");
    setEditIdx(null);
  }

  function handleEdit(brand: string, idx: number) {
    const p = products[tab][brand][idx];
    setForm({ brand, name: p.name || "", desc: p.desc || "", price: String(p.price || "") });
    setEditIdx({ brand, idx });
  }

  function handleDelete(brand: string, idx: number) {
    setProducts((prev: AdminProducts) => {
      const updated: AdminProducts = { ...prev };
      updated[tab][brand] = updated[tab][brand].filter((_: AdminProduct, i: number) => i !== idx);
      return { ...updated };
    });
    setMsg("Product deleted (UI only)");
    setEditIdx(null);
    setForm({ brand: "", name: "", desc: "", price: "" });
  }

  return (
    <PageContainer>
      <UISection title="Admin Dashboard">
        <div className="space-y-6">
          <div className="flex gap-3">
            {["Frames", "Sunglasses", "Lenses"].map((t) => {
              const active = tab === t;
              return (
                <UIButton
                  key={t}
                  variant={active ? 'outline' : 'ghost'}
                  className={`px-4 py-2 ${active ? 'font-semibold text-[var(--brand)]' : 'text-[var(--brand-light)]'}`}
                  onClick={() => setTab(t)}
                >
                  {t}
                </UIButton>
              );
            })}
          </div>

          <UICard>
            <h2 className="text-xl font-bold mb-2 text-[var(--brand)]">Add Product</h2>
            <form onSubmit={handleAddProduct} className="flex flex-col sm:flex-row gap-2 mb-2">
              <input name="brand" value={form.brand} onChange={handleFormChange} placeholder="Brand" className="border border-[var(--accent)] px-2 py-1 rounded" required />
              <input name="name" value={form.name} onChange={handleFormChange} placeholder="Product Name" className="border border-[var(--accent)] px-2 py-1 rounded" required />
              <input name="desc" value={form.desc} onChange={handleFormChange} placeholder="Description" className="border border-[var(--accent)] px-2 py-1 rounded" />
              <input name="price" value={form.price} onChange={handleFormChange} placeholder="Price" type="number" className="border border-[var(--accent)] px-2 py-1 rounded" required />
              <div className="flex gap-2">
                <UIButton type="submit">{editIdx ? "Update" : "Add"}</UIButton>
                {editIdx && (
                  <UIButton variant="ghost" onClick={() => { setEditIdx(null); setForm({ brand: "", name: "", desc: "", price: "" }); }}>Cancel</UIButton>
                )}
              </div>
            </form>
            {msg && <div className="mb-4 text-[var(--brand)] font-semibold">{msg}</div>}
          </UICard>

          <div>
            <h2 className="text-xl font-bold mb-2 text-[var(--brand)]">Products ({tab})</h2>
            {Object.keys(products[tab]).map((brand) => (
              <div key={brand} className="mb-4">
                <div className="font-semibold text-[var(--brand)] mb-1">{brand}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {products[tab][brand].map((p: AdminProduct, idx: number) => (
                    <UICard key={idx} className="bg-[var(--accent)]">
                      <div className="font-bold text-[var(--brand)]">{p.name}</div>
                      <div className="text-[var(--brand-light)] text-sm mb-1">{p.desc}</div>
                      <div className="text-[var(--brand)] font-semibold">₹{p.price}</div>
                      <div className="flex gap-2 mt-2">
                        <UIButton className="text-xs" onClick={() => handleEdit(brand, idx)}>Edit</UIButton>
                        <UIButton variant="ghost" className="text-xs text-red-600 hover:bg-red-50" onClick={() => handleDelete(brand, idx)}>Delete</UIButton>
                      </div>
                    </UICard>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-[var(--brand-light)] mt-4">Note: Changes are not saved to file. For real product management, connect a CMS or backend.</div>
        </div>
      </UISection>
    </PageContainer>
  );
}

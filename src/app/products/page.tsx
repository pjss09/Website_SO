"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import fetchContentfulProducts from "../../lib/fetchContentfulProducts";
import PageContainer from '../../components/PageContainer';
import UISection from '../../components/UISection';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  image?: string | null;
};

const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState<string>("");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<{ product: Product; brand: string; tab: string } | null>(null);
  const [contentfulProducts, setContentfulProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", phone: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchContentfulProducts().then((data) => {
      setContentfulProducts(data);
      setLoading(false);
      if (data.length > 0) setActiveTab(data[0].category);
    });
  }, []);

  // Group products by category and brand
  const grouped: Record<string, Record<string, Product[]>> = {};
  for (const p of contentfulProducts) {
    if (!grouped[p.category]) grouped[p.category] = {};
    if (!grouped[p.category][p.brand]) grouped[p.category][p.brand] = [];
    grouped[p.category][p.brand].push(p);
  }

  const tabs = Object.keys(grouped);
  const brands = activeTab && grouped[activeTab] ? Object.keys(grouped[activeTab]) : [];

  // Filter brands and products by search
  const filteredBrands = brands.filter((brand) =>
    brand.toLowerCase().includes(search.toLowerCase()) ||
    grouped[activeTab][brand].some((product: Product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const msg = `Appointment Request:%0AName: ${form.name}%0APhone: ${form.phone}%0ADate: ${form.date}%0AMessage: ${form.message || "-"}`;
    window.open(`https://wa.me/919927375074?text=${msg}`, "_blank");
    setSubmitted(true);
    setForm({ name: "", phone: "", date: "", message: "" });
  };

  return (
    <PageContainer>
      <UISection>
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-[var(--brand)]">Our Collection</h1>
          <p className="text-[var(--brand-light)] max-w-2xl mx-auto">Curated eyewear from trusted brands — frames and sunglasses for every style.</p>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-full font-semibold border transition-all duration-200 ${activeTab === tab ? 'bg-[var(--brand)] text-white ring-2 ring-[var(--brand-gold)]' : 'bg-transparent text-[var(--brand-light)] border-[var(--brand-light)/30 hover:bg-[var(--brand-light)/6]'}`}
              onClick={() => { setActiveTab(tab); setSearch(""); }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product or brand..."
            className="w-full sm:w-96 px-6 py-3 rounded-full border border-[var(--brand-light)/20] bg-white/6 text-white placeholder-white/60 focus:outline-none"
          />
        </div>

        {/* Products */}
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="text-center text-[var(--brand)] text-xl font-semibold animate-pulse">Loading products...</div>
          ) : filteredBrands.length === 0 ? (
            <div className="text-center text-[var(--brand-light)] italic">No products found.</div>
          ) : (
            filteredBrands.map((brand) => (
              <div key={brand} className="mb-12">
                <h2 className="text-2xl font-bold mb-5 text-[var(--brand-gold)] uppercase tracking-wide text-center">{brand}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                  {grouped[activeTab][brand]
                    .filter((product: Product) =>
                      product.name.toLowerCase().includes(search.toLowerCase()) ||
                      brand.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((product: Product, idx: number) => {
                      const waUrl = `https://wa.me/919927375074?text=I%20am%20interested%20in%20${encodeURIComponent(product.name)}%20(${brand} - ${activeTab})`;
                      return (
                        <div key={product.id || idx} onClick={() => setModal({ product, brand, tab: activeTab })}>
                          <UICard className="cursor-pointer">
                            <div className="flex flex-col items-center">
                              {product.image ? (
                                <Image src={product.image} alt={product.name} width={220} height={220} sizes="(max-width: 640px) 120px, 180px" className="rounded-xl mb-4 object-cover" />
                              ) : (
                                <Image src={`/images/${['Spotlight_VE_Frame.webp','Spotlight_BE_frame.webp','Spotlight_DG_Frame.webp'][idx % 3]}`} alt={product.name} width={220} height={220} sizes="(max-width: 640px) 120px, 180px" className="rounded-xl mb-4 object-cover" />
                              )}
                              <h3 className="font-semibold text-lg text-[var(--brand)] text-center">{product.name}</h3>
                              <p className="text-sm text-[var(--brand-light)] text-center mt-2 min-h-[3rem]">{product.description}</p>
                              <div className="mt-4 flex items-center gap-3">
                                <div className="font-extrabold text-[var(--brand-gold)] text-xl">₹{product.price}</div>
                                <UIButton onClick={(e) => { e.stopPropagation(); window.open(waUrl, '_blank'); }}>Enquire</UIButton>
                              </div>
                            </div>
                          </UICard>
                        </div>
                      );
                    })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal */}
        {modal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setModal(null)}>
            <div className="max-w-xl w-full p-8" onClick={e=>e.stopPropagation()}>
              <UICard>
                <div className="flex flex-col items-center text-center">
                  {modal.product.image ? (
                    <Image src={modal.product.image} alt={modal.product.name} width={300} height={300} sizes="(max-width: 640px) 180px, 320px" className="rounded-xl mb-4 object-cover" />
                  ) : (
                    <div className="w-56 h-56 bg-[var(--brand-light)]/10 rounded-xl mb-4 flex items-center justify-center text-[var(--brand-light)]">No Image</div>
                  )}
                  <h2 className="text-2xl font-bold text-[var(--brand)]">{modal.product.name}</h2>
                  <div className="text-[var(--brand-light)] mt-2">{modal.brand} — {modal.tab}</div>
                  <p className="mt-4 text-[var(--brand-light)]">{modal.product.description}</p>
                  <div className="mt-6 text-[var(--brand-gold)] font-extrabold text-2xl">₹{modal.product.price}</div>
                  <div className="mt-6 flex gap-3">
                    <UIButton onClick={() => window.open(`https://wa.me/919927375074?text=I%20am%20interested%20in%20${encodeURIComponent(modal.product.name)}%20(${modal.brand} - ${modal.tab})`, '_blank')}>Enquire on WhatsApp</UIButton>
                    <UIButton variant="ghost" onClick={()=>setModal(null)}>Close</UIButton>
                  </div>
                </div>
              </UICard>
            </div>
          </div>
        )}

        {/* Services / FAQ / Reviews (simplified) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <UICard>
            <h3 className="font-bold text-[var(--brand)] mb-2">Our Services</h3>
            <ul className="text-[var(--brand-light)] space-y-2 text-sm">
              <li>Computerized Eye Testing</li>
              <li>Frame Fitting & Repairs</li>
              <li>Prescription Lenses</li>
            </ul>
          </UICard>
          <UICard>
            <h3 className="font-bold text-[var(--brand)] mb-2">Customer Reviews</h3>
            <div className="text-[var(--brand-light)] text-sm">"Great service and quality products." — Priya S.</div>
          </UICard>
          <UICard>
            <h3 className="font-bold text-[var(--brand)] mb-2">FAQ</h3>
            <div className="text-[var(--brand-light)] text-sm">Yes, we offer eye testing and repairs. Call or use WhatsApp to book.</div>
          </UICard>
        </div>

        {/* Booking form */}
        <div className="mt-10 max-w-lg mx-auto">
          <UICard>
            {submitted && (
              <div className="bg-green-100 text-green-800 px-4 py-3 rounded mb-4 text-center">Thank you! Your appointment request has been sent.</div>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="border rounded px-3 py-2" required />
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border rounded px-3 py-2" required />
              <input name="date" value={form.date} onChange={handleChange} type="date" className="border rounded px-3 py-2" required />
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message (optional)" className="border rounded px-3 py-2" rows={3} />
              <div className="mt-3">
                <UIButton type="submit">Book Appointment</UIButton>
              </div>
            </form>
          </UICard>
        </div>
      </UISection>
    </PageContainer>
  );
};

export default ProductsPage;
"use client";

import { useState, useEffect, useCallback } from "react";
import { Archive, Loader2, Plus, RotateCcw, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/Modal";

const CATEGORIES = ["romance", "weddings", "family", "festivals", "wellness", "business"];
const EMPTY_OFFER = {
  name: "",
  slug: "",
  description: "",
  short_description: "",
  category: "romance",
  original_price: "",
  package_price: "",
  discount_label: "",
  duration: "",
  valid_until: "",
  tag: "",
  is_featured: false,
  requires_quote: false,
  inclusions: "",
  image: "",
  is_active: true,
  sort_order: 100,
};

function offerToForm(offer) {
  return {
    ...offer,
    original_price: offer.original_price == null ? "" : String(offer.original_price),
    package_price: offer.package_price == null ? "" : String(offer.package_price),
    valid_until: offer.valid_until || "",
    inclusions: (offer.inclusions || []).join("\n"),
  };
}

function toPayload(form) {
  return {
    name: form.name.trim(),
    slug: form.slug.trim(),
    description: form.description.trim(),
    short_description: form.short_description.trim(),
    category: form.category,
    original_price: form.original_price === "" ? null : Number(form.original_price),
    package_price: form.package_price === "" ? null : Number(form.package_price),
    discount_label: form.discount_label.trim(),
    duration: form.duration.trim(),
    valid_until: form.valid_until,
    tag: form.tag.trim(),
    is_featured: Boolean(form.is_featured),
    requires_quote: Boolean(form.requires_quote),
    inclusions: form.inclusions.split("\n").map((item) => item.trim()).filter(Boolean),
    image: form.image.trim(),
    is_active: Boolean(form.is_active),
    sort_order: Number(form.sort_order) || 0,
  };
}

export default function AdminOffersPage() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);
  const [form, setForm] = useState(EMPTY_OFFER);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/offers");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load offers from Supabase");
      setOffers(data);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchOffers(); }, [fetchOffers]);

  const openNew = () => {
    setEditingOffer(null);
    setForm(EMPTY_OFFER);
    setError("");
    setEditorOpen(true);
  };

  const openEdit = (offer) => {
    setEditingOffer(offer);
    setForm(offerToForm(offer));
    setError("");
    setEditorOpen(true);
  };

  const saveOffer = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = toPayload(form);
      const response = await fetch(editingOffer ? `/api/admin/offers/${editingOffer.slug}` : "/api/admin/offers", {
        method: editingOffer ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save package");
      setEditorOpen(false);
      setNotice(editingOffer ? "Package updated." : "Package added.");
      await fetchOffers();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const updateOffer = async (offer, updates) => {
    try {
      const response = await fetch(`/api/admin/offers/${offer.slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to update package");
      setNotice(updates.is_active ? "Package restored." : "Package updated.");
      await fetchOffers();
    } catch (updateError) {
      setError(updateError.message);
    }
  };

  const archiveOffer = async (offer) => {
    if (!window.confirm(`Archive "${offer.name}"? This hides it from guests but keeps it in the database.`)) return;
    try {
      const response = await fetch(`/api/admin/offers/${offer.slug}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to archive package");
      setNotice("Package archived.");
      await fetchOffers();
    } catch (archiveError) {
      setError(archiveError.message);
    }
  };

  const restoreOffer = async (offer) => {
    await updateOffer(offer, { is_active: true });
  };

  const today = new Date().toISOString().slice(0, 10);
  const activeOffers = offers.filter((offer) => offer.is_active && (!offer.valid_until || offer.valid_until >= today));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-2xl text-midnight-900">Offers & Packages</h1>
          <p className="text-sm text-marble-500">Live Supabase records · {activeOffers.length} guest-visible · {offers.length - activeOffers.length} archived or expired</p>
        </div>
        <Button onClick={openNew}><Plus className="mr-2 h-4 w-4" /> Add Package</Button>
      </div>

      {error && !editorOpen && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
      {notice && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700" role="status">{notice}</p>}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {CATEGORIES.map((category) => (
          <Card key={category}><CardContent className="p-3 text-center">
            <p className="text-xl font-display">{activeOffers.filter((offer) => offer.category === category).length}</p>
            <p className="text-xs capitalize text-marble-500">{category}</p>
          </CardContent></Card>
        ))}
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-crimson-700" /></div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {offers.map((offer) => (
            <Card key={offer.id} className={`border-gold-200/50 ${!offer.is_active ? "opacity-60" : ""}`}>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs capitalize text-marble-500">
                      {offer.category} · {!offer.is_active ? "Archived" : offer.valid_until && offer.valid_until < today ? "Expired" : "Active"}
                    </p>
                    <h2 className="font-heading text-midnight-900">{offer.name}</h2>
                  </div>
                  <Tag className="h-4 w-4 text-gold-600" />
                </div>
                <p className="text-xs text-marble-500">{offer.short_description || offer.description}</p>
                <p className="font-display text-crimson-700">
                  {offer.requires_quote ? "Custom quote" : `₹${Number(offer.package_price).toLocaleString("en-IN")}`}
                  {offer.discount_label && <span className="ml-2 text-xs text-marble-500">{offer.discount_label}</span>}
                </p>
                <p className="text-xs text-marble-500">{offer.duration || "Duration not set"} · valid until {offer.valid_until || "not set"}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => openEdit(offer)}>Edit details</Button>
                  {offer.is_active
                    ? <Button size="sm" variant="ghost" onClick={() => archiveOffer(offer)}><Archive className="mr-1 h-3 w-3" /> Archive</Button>
                    : <Button size="sm" variant="outline" onClick={() => restoreOffer(offer)}><RotateCcw className="mr-1 h-3 w-3" /> Restore</Button>}
                </div>
              </CardContent>
            </Card>
          ))}
          {!offers.length && <p className="col-span-full py-12 text-center text-marble-500">No offers in Supabase yet. Apply the offer migration, then run the initial offers sync.</p>}
        </div>
      )}

      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingOffer ? "Edit package" : "Add package"}</DialogTitle>
            <DialogDescription>Active packages appear on the public Offers page.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveOffer} className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs">Package name
              <Input required maxLength={160} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value, slug: editingOffer ? form.slug : event.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })} />
            </label>
            <label className="text-xs">Package ID (URL slug)
              <Input required pattern="[a-z0-9]+(-[a-z0-9]+)*" disabled={Boolean(editingOffer)} value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} />
            </label>
            <label className="text-xs">Category
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="mt-1 w-full rounded border border-marble-200 p-2">
                {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label className="text-xs">Badge / discount label
              <Input value={form.discount_label} onChange={(event) => setForm({ ...form, discount_label: event.target.value })} placeholder="e.g. 20% OFF" />
            </label>
            <label className="text-xs">Original price (₹)
              <Input type="number" min="0" step="0.01" required={!form.requires_quote} value={form.original_price} onChange={(event) => setForm({ ...form, original_price: event.target.value })} />
            </label>
            <label className="text-xs">Package price (₹)
              <Input type="number" min="0" step="0.01" required={!form.requires_quote} value={form.package_price} onChange={(event) => setForm({ ...form, package_price: event.target.value })} />
            </label>
            <label className="text-xs">Duration
              <Input value={form.duration} onChange={(event) => setForm({ ...form, duration: event.target.value })} />
            </label>
            <label className="text-xs">Valid until
              <Input type="date" required value={form.valid_until} onChange={(event) => setForm({ ...form, valid_until: event.target.value })} />
            </label>
            <label className="text-xs">Badge tag
              <Input value={form.tag || ""} onChange={(event) => setForm({ ...form, tag: event.target.value })} />
            </label>
            <label className="text-xs">Display order
              <Input type="number" min="0" step="1" value={form.sort_order ?? 100} onChange={(event) => setForm({ ...form, sort_order: event.target.value })} />
            </label>
            <label className="text-xs">Image URL
              <Input type="url" required value={form.image || ""} onChange={(event) => setForm({ ...form, image: event.target.value })} />
            </label>
            <label className="sm:col-span-2 text-xs">Short description
              <Input required value={form.short_description || ""} onChange={(event) => setForm({ ...form, short_description: event.target.value, description: event.target.value })} />
            </label>
            <label className="sm:col-span-2 text-xs">Included items (one per line)
              <textarea value={form.inclusions || ""} onChange={(event) => setForm({ ...form, inclusions: event.target.value })} rows={5} className="mt-1 w-full rounded border border-marble-200 p-2" />
            </label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form.requires_quote)} onChange={(event) => setForm({ ...form, requires_quote: event.target.checked })} /> Custom quote (no fixed price)</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form.is_featured)} onChange={(event) => setForm({ ...form, is_featured: event.target.checked })} /> Featured package</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form.is_active)} onChange={(event) => setForm({ ...form, is_active: event.target.checked })} /> Visible to guests</label>
            {error && <p className="sm:col-span-2 rounded bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
            <div className="sm:col-span-2 flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setEditorOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save package"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

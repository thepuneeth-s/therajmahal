"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Archive, Edit, Eye, ImagePlus, Loader2, Plus, RotateCcw, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/Modal";
import { useRealtime } from "@/hooks/useRealtime";

const EMPTY_ROOM = {
  name: "",
  slug: "",
  type: "",
  description: "",
  short_description: "",
  base_price: "",
  weekend_price: "",
  capacity: "2",
  size_sqft: "",
  bed_type: "",
  floor: "",
  view: "",
  status: "available",
  amenities: "",
  features: "",
  images: "",
  thumbnail: "",
  is_featured: false,
};

const STATUS_COLORS = {
  available: "bg-green-100 text-green-700",
  occupied: "bg-blue-100 text-blue-700",
  maintenance: "bg-orange-100 text-orange-700",
  reserved: "bg-purple-100 text-purple-700",
};

function splitList(value) {
  return value.split("\n").map((item) => item.trim()).filter(Boolean);
}

function roomToForm(room) {
  return {
    ...room,
    base_price: String(room.base_price ?? ""),
    weekend_price: room.weekend_price == null ? "" : String(room.weekend_price),
    capacity: String(room.capacity ?? 2),
    size_sqft: room.size_sqft == null ? "" : String(room.size_sqft),
    floor: room.floor == null ? "" : String(room.floor),
    amenities: (room.amenities || []).join("\n"),
    features: (room.features || []).join("\n"),
    images: (room.images || []).join("\n"),
    thumbnail: room.thumbnail || "",
  };
}

function toPayload(form) {
  const payload = {
    ...form,
    name: form.name.trim(),
    slug: form.slug.trim(),
    type: form.type.trim(),
    base_price: Number(form.base_price),
    weekend_price: form.weekend_price === "" ? null : Number(form.weekend_price),
    capacity: Number(form.capacity),
    size_sqft: form.size_sqft === "" ? null : Number(form.size_sqft),
    floor: form.floor === "" ? null : Number(form.floor),
    amenities: splitList(form.amenities),
    features: splitList(form.features),
    images: splitList(form.images),
  };
  payload.thumbnail = form.thumbnail.trim() || payload.images[0] || null;
  delete payload.count;
  delete payload.id;
  delete payload.created_at;
  delete payload.updated_at;
  delete payload.is_active;
  delete payload.archived_at;
  return payload;
}

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [form, setForm] = useState(EMPTY_ROOM);
  const [quantity, setQuantity] = useState("1");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchRooms = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/rooms?all=true");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to fetch room inventory");
      setRooms(Array.isArray(data) ? data : []);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchRooms(); }, [fetchRooms]);
  useRealtime("rooms", { onUpdate: fetchRooms, onInsert: fetchRooms });

  const openNewRoom = () => {
    setEditingRoom(null);
    setForm(EMPTY_ROOM);
    setQuantity("1");
    setError("");
    setEditorOpen(true);
  };

  const openEditRoom = (room) => {
    setEditingRoom(room);
    setForm(roomToForm(room));
    setQuantity("1");
    setError("");
    setEditorOpen(true);
  };

  const saveRoom = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const payload = toPayload(form);
      if (!editingRoom) payload.count = Number(quantity);
      const response = await fetch(editingRoom ? `/api/rooms/${editingRoom.id}` : "/api/rooms", {
        method: editingRoom ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save room");
      setEditorOpen(false);
      setNotice(editingRoom ? "Room details saved." : `${data.created} room${data.created === 1 ? "" : "s"} added.`);
      await fetchRooms();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const uploadPhotos = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError("");
    try {
      const uploaded = [];
      for (const file of files) {
        const formData = new FormData();
        formData.set("file", file);
        const response = await fetch("/api/admin/rooms/upload", { method: "POST", body: formData });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || `Unable to upload ${file.name}`);
        uploaded.push(data.url);
      }
      const nextImages = [...splitList(form.images), ...uploaded];
      setForm((current) => ({
        ...current,
        images: nextImages.join("\n"),
        thumbnail: current.thumbnail || uploaded[0],
      }));
      setNotice(`${uploaded.length} photo${uploaded.length === 1 ? "" : "s"} uploaded.`);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const changeStatus = async (room, status) => {
    setError("");
    try {
      const response = await fetch(`/api/rooms/${room.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to update room status");
      await fetchRooms();
    } catch (updateError) {
      setError(updateError.message);
    }
  };

  const archiveRoom = async (room) => {
    if (!window.confirm(`Archive ${room.name}? It will stop appearing to guests, and its booking history will be kept.`)) return;
    setError("");
    try {
      const response = await fetch(`/api/rooms/${room.id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to archive room");
      setNotice("Room archived; booking history was preserved.");
      await fetchRooms();
    } catch (archiveError) {
      setError(archiveError.message);
    }
  };

  const restoreRoom = async (room) => {
    setError("");
    try {
      const response = await fetch(`/api/rooms/${room.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: true }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to restore room");
      setNotice("Room restored to the active inventory.");
      await fetchRooms();
    } catch (restoreError) {
      setError(restoreError.message);
    }
  };

  const filtered = rooms.filter((room) => {
    const searchText = `${room.name || ""} ${room.slug || ""} ${room.type || ""}`.toLowerCase();
    const matchesSearch = searchText.includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all"
      || (statusFilter === "archived" ? !room.is_active : room.is_active && room.status === statusFilter);
    return matchesSearch && matchesStatus;
  });

  const activeRooms = rooms.filter((room) => room.is_active);
  const stats = {
    total: activeRooms.length,
    available: activeRooms.filter((room) => room.status === "available").length,
    occupied: activeRooms.filter((room) => room.status === "occupied").length,
    archived: rooms.length - activeRooms.length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-midnight-900">Room Inventory</h1>
          <p className="text-marble-500 text-sm font-body">
            Live inventory from Supabase · {stats.total} active · {stats.available} available · {stats.archived} archived
          </p>
        </div>
        <Button onClick={openNewRoom}><Plus className="mr-2 h-4 w-4" /> Add Rooms</Button>
      </div>

      {error && !editorOpen && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
      {notice && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700" role="status">{notice}</p>}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[
          ["Active physical rooms", stats.total],
          ["Available", stats.available],
          ["Occupied", stats.occupied],
          ["Archived", stats.archived],
        ].map(([label, value]) => (
          <Card key={label} className="border-gold-200/50">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-display text-midnight-900">{value}</p>
              <p className="mt-1 text-xs text-marble-500">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-gold-200/50">
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-marble-400" />
            <Input placeholder="Search rooms or category..." value={search} onChange={(event) => setSearch(event.target.value)} className="pl-10" />
          </div>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="w-full rounded-lg border border-marble-200 px-3 py-2 text-sm sm:w-auto">
            {["all", "available", "occupied", "maintenance", "reserved", "archived"].map((status) => (
              <option key={status} value={status}>{status === "all" ? "All active rooms" : status}</option>
            ))}
          </select>
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-crimson-700" /></div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((room) => (
            <Card key={room.id} className={`overflow-hidden border-gold-200/50 ${!room.is_active ? "opacity-70" : ""}`}>
              <div className="relative h-40 bg-marble-100">
                {(room.thumbnail || room.images?.[0]) && (
                  <Image src={room.thumbnail || room.images[0]} alt={room.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                )}
                <span className={`absolute left-3 top-3 rounded-full px-2 py-1 text-xs capitalize ${!room.is_active ? "bg-gray-800 text-white" : STATUS_COLORS[room.status] || "bg-gray-100 text-gray-700"}`}>
                  {room.is_active ? room.status : "archived"}
                </span>
                <span className="absolute right-3 top-3 rounded bg-midnight-900/80 px-2 py-1 text-xs text-white">{room.type}</span>
              </div>
              <CardContent className="space-y-3 p-4">
                <div>
                  <h2 className="font-heading text-midnight-900">{room.name}</h2>
                  <p className="text-xs text-marble-500">₹{Number(room.base_price).toLocaleString("en-IN")} / night · {room.capacity} guests</p>
                  {room.weekend_price != null && <p className="text-xs text-marble-500">Weekend: ₹{Number(room.weekend_price).toLocaleString("en-IN")}</p>}
                </div>
                <p className="line-clamp-2 text-xs text-marble-500">{room.description}</p>
                <div className="flex flex-wrap gap-1">
                  {(room.amenities || []).slice(0, 4).map((item) => <span key={item} className="rounded-full bg-marble-100 px-2 py-1 text-[10px]">{item}</span>)}
                </div>
                <div className="flex flex-wrap gap-2">
                  {room.is_active ? (
                    <>
                      <Button size="sm" variant="secondary" onClick={() => openEditRoom(room)}><Edit className="mr-1 h-3 w-3" /> Edit</Button>
                      <select value={room.status} onChange={(event) => changeStatus(room, event.target.value)} aria-label={`Set ${room.name} status`} className="rounded border border-marble-200 px-2 text-xs">
                        {["available", "occupied", "maintenance", "reserved"].map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                      <Button size="sm" variant="ghost" onClick={() => archiveRoom(room)}><Archive className="mr-1 h-3 w-3" /> Archive</Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => restoreRoom(room)}><RotateCcw className="mr-1 h-3 w-3" /> Restore</Button>
                  )}
                  {room.is_active && <a className="inline-flex items-center gap-1 rounded px-2 text-xs text-crimson-700" href={`/rooms/${room.slug}`}><Eye className="h-3 w-3" /> Preview</a>}
                </div>
              </CardContent>
            </Card>
          ))}
          {!filtered.length && <p className="col-span-full py-12 text-center text-marble-500">No rooms match this filter.</p>}
        </div>
      )}

      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingRoom ? "Edit room details" : "Add physical rooms"}</DialogTitle>
            <DialogDescription>Changes are saved to the live inventory. Archived rooms keep their booking history.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveRoom} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="text-xs">Room name
              <Input required maxLength={160} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </label>
            <label className="text-xs">URL slug base
              <Input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value.toLowerCase().replaceAll(" ", "-") })} />
            </label>
            <label className="text-xs">Room style / category
              <Input required value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} placeholder="e.g. royal-heritage" />
            </label>
            {!editingRoom && <label className="text-xs">How many physical rooms?
              <Input type="number" min="1" max="100" required value={quantity} onChange={(event) => setQuantity(event.target.value)} />
            </label>}
            <label className="text-xs">Weekday nightly price (₹)
              <Input type="number" min="0" step="0.01" required value={form.base_price} onChange={(event) => setForm({ ...form, base_price: event.target.value })} />
            </label>
            <label className="text-xs">Weekend nightly price (₹)
              <Input type="number" min="0" step="0.01" value={form.weekend_price} onChange={(event) => setForm({ ...form, weekend_price: event.target.value })} />
            </label>
            <label className="text-xs">Guest capacity
              <Input type="number" min="1" required value={form.capacity} onChange={(event) => setForm({ ...form, capacity: event.target.value })} />
            </label>
            <label className="text-xs">Size (sq ft)
              <Input type="number" min="1" value={form.size_sqft} onChange={(event) => setForm({ ...form, size_sqft: event.target.value })} />
            </label>
            <label className="text-xs">Bed type
              <Input value={form.bed_type || ""} onChange={(event) => setForm({ ...form, bed_type: event.target.value })} />
            </label>
            <label className="text-xs">Floor
              <Input type="number" min="0" value={form.floor ?? ""} onChange={(event) => setForm({ ...form, floor: event.target.value })} />
            </label>
            <label className="text-xs">View
              <Input value={form.view || ""} onChange={(event) => setForm({ ...form, view: event.target.value })} />
            </label>
            <label className="text-xs">Status
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="mt-1 w-full rounded border border-marble-200 p-2">
                {["available", "occupied", "maintenance", "reserved"].map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2 text-xs">Description
              <textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value, short_description: event.target.value.slice(0, 200) })} rows={3} className="mt-1 w-full rounded border border-marble-200 p-2" />
            </label>
            <label className="text-xs">Amenities (one per line)
              <textarea value={form.amenities} onChange={(event) => setForm({ ...form, amenities: event.target.value })} rows={4} className="mt-1 w-full rounded border border-marble-200 p-2" />
            </label>
            <label className="text-xs">Features (one per line)
              <textarea value={form.features} onChange={(event) => setForm({ ...form, features: event.target.value })} rows={4} className="mt-1 w-full rounded border border-marble-200 p-2" />
            </label>
            <label className="sm:col-span-2 text-xs">Photo URLs (one per line)
              <textarea value={form.images} onChange={(event) => setForm({ ...form, images: event.target.value })} rows={3} className="mt-1 w-full rounded border border-marble-200 p-2" />
            </label>
            <label className="sm:col-span-2 flex items-center gap-3 text-xs">
              <ImagePlus className="h-4 w-4" /> Upload photos (JPG, PNG, WebP, AVIF; max 10 MB each)
              <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple onChange={uploadPhotos} disabled={uploading} />
            </label>
            {uploading && <p className="sm:col-span-2 text-sm text-marble-500">Uploading photos…</p>}
            <label className="sm:col-span-2 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={Boolean(form.is_featured)} onChange={(event) => setForm({ ...form, is_featured: event.target.checked })} />
              Feature this room on the website
            </label>
            {error && <p className="sm:col-span-2 rounded bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
            <div className="sm:col-span-2 flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setEditorOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving || uploading}>{saving ? "Saving…" : editingRoom ? "Save changes" : "Add room inventory"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

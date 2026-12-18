const unitSuffix = /-\d+$/;
const displayUnitSuffix = /\s+#\d+$/;

export function getRoomTypeSlug(slug = "") {
  return slug.replace(unitSuffix, "");
}

export function getRoomTypeName(name = "") {
  return name.replace(displayUnitSuffix, "");
}

export function groupRoomsByType(rooms = []) {
  const groups = new Map();

  for (const room of rooms) {
    const typeSlug = getRoomTypeSlug(room.slug || "");
    const key = typeSlug === (room.slug || "") ? room.id : typeSlug;
    const existing = groups.get(key);

    if (existing) {
      existing.availableCount += 1;
      continue;
    }

    groups.set(key, {
      ...room,
      name: getRoomTypeName(room.name || ""),
      typeSlug,
      availableCount: 1,
    });
  }

  return [...groups.values()];
}

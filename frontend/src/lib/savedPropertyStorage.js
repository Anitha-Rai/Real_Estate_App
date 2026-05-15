const favoriteKey = (userId) => `realest:favorites:${userId}`;
const shortlistKey = (userId) => `realest:shortlist:${userId}`;

const readItems = (key) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeItems = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items));
};

export const getLocalFavoriteItems = (userId) =>
  userId ? readItems(favoriteKey(userId)) : [];

export const getLocalShortlistItems = (userId) =>
  userId ? readItems(shortlistKey(userId)) : [];

export const setLocalFavoriteItems = (userId, items) => {
  if (!userId) return;
  writeItems(favoriteKey(userId), items);
};

export const setLocalShortlistItems = (userId, items) => {
  if (!userId) return;
  writeItems(shortlistKey(userId), items);
};

export const upsertLocalFavorite = (userId, property) => {
  if (!userId || !property?.id) return [];

  const items = getLocalFavoriteItems(userId);

  if (items.some((item) => item.property?.id === property.id)) {
    return items;
  }

  const next = [{ id: `favorite-${property.id}`, property }, ...items];
  setLocalFavoriteItems(userId, next);
  return next;
};

export const upsertLocalShortlist = (userId, property) => {
  if (!userId || !property?.id) return [];

  const items = getLocalShortlistItems(userId);

  if (items.some((item) => item.property?.id === property.id)) {
    return items;
  }

  const next = [{ id: `shortlist-${property.id}`, property }, ...items];
  setLocalShortlistItems(userId, next);
  return next;
};

export const removeLocalFavorite = (userId, propertyId) => {
  if (!userId) return [];

  const next = getLocalFavoriteItems(userId).filter(
    (item) => item.property?.id !== propertyId
  );

  setLocalFavoriteItems(userId, next);
  return next;
};

export const removeLocalShortlist = (userId, propertyId) => {
  if (!userId) return [];

  const next = getLocalShortlistItems(userId).filter(
    (item) => item.property?.id !== propertyId
  );

  setLocalShortlistItems(userId, next);
  return next;
};

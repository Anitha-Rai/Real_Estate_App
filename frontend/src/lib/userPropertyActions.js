import axios from "axios";
import {
  getLocalFavoriteItems,
  getLocalShortlistItems,
  setLocalFavoriteItems,
  setLocalShortlistItems,
  upsertLocalFavorite,
  upsertLocalShortlist,
} from "./savedPropertyStorage";

const API_BASE = "http://localhost:8080";

export const getSavedPropertyIds = async (userId) => {
  if (!userId) {
    return {
      favoriteIds: new Set(),
      shortlistIds: new Set(),
    };
  }

  try {
    const [favoritesResponse, shortlistResponse] = await Promise.all([
      axios.get(`${API_BASE}/favorites/user/${userId}`),
      axios.get(`${API_BASE}/cart/user/${userId}?page=0&size=100`),
    ]);

    const favoriteItems = favoritesResponse.data || [];
    const shortlistItems = shortlistResponse.data?.content || [];

    setLocalFavoriteItems(userId, favoriteItems);
    setLocalShortlistItems(userId, shortlistItems);

    return {
      favoriteIds: new Set(
        favoriteItems.map((item) => item.property?.id).filter(Boolean)
      ),
      shortlistIds: new Set(
        shortlistItems.map((item) => item.property?.id).filter(Boolean)
      ),
    };
  } catch {
    const favoriteItems = getLocalFavoriteItems(userId);
    const shortlistItems = getLocalShortlistItems(userId);

    return {
      favoriteIds: new Set(
        favoriteItems.map((item) => item.property?.id).filter(Boolean)
      ),
      shortlistIds: new Set(
        shortlistItems.map((item) => item.property?.id).filter(Boolean)
      ),
    };
  }
};

export const addFavoriteForUser = async (userId, property) => {
  const propertyId = property?.id;

  if (!propertyId) {
    throw new Error("Property is required");
  }

  try {
    const response = await axios.post(
      `${API_BASE}/favorites/add?userId=${userId}&propertyId=${propertyId}`
    );

    upsertLocalFavorite(userId, response.data?.property || property);

    return response.data;
  } catch (error) {
    upsertLocalFavorite(userId, property);

    return {
      property,
      localOnly: true,
      error,
    };
  }
};

export const addShortlistForUser = async (userId, property) => {
  const propertyId = property?.id;

  if (!propertyId) {
    throw new Error("Property is required");
  }

  try {
    const response = await axios.post(
      `${API_BASE}/cart/add?userId=${userId}&propertyId=${propertyId}`
    );

    upsertLocalShortlist(userId, response.data?.property || property);

    return response.data;
  } catch (error) {
    upsertLocalShortlist(userId, property);

    return {
      property,
      localOnly: true,
      error,
    };
  }
};

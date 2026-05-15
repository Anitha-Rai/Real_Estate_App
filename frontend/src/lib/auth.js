export const getAuthToken = () => localStorage.getItem("token");

export const clearAuthSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("name");
  localStorage.removeItem("userId");
};

export const getAuthHeaders = (headers = {}) => {
  const token = getAuthToken();

  return token
    ? {
        ...headers,
        Authorization: `Bearer ${token}`,
      }
    : headers;
};

export const getAxiosAuthConfig = (config = {}) => ({
  ...config,
  headers: getAuthHeaders(config.headers || {}),
});

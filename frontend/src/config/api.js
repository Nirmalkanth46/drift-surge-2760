export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  REGISTER_DONOR: "/api/donors",
  GET_DONORS: "/api/donors",
  SEARCH_DONORS: "/api/donors/search",
  CREATE_REQUEST: "/api/requests",
  GET_MATCHES: "/api/requests/:id/matches",
  ADMIN_DONORS: "/api/admin/donors",
  ADMIN_UPDATE_DONOR: "/api/admin/donors/:id",
  ADMIN_DELETE_DONOR: "/api/admin/donors/:id",
  ADMIN_REQUESTS: "/api/admin/requests",
  ADMIN_STATS: "/api/admin/stats",
  DONORS_STATS: "/api/donors/stats",
  REQUESTS_STATS: "/api/requests/stats"
};
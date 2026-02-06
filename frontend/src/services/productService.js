import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

export const fetchProducts = (search = "") => {
  return axios.get(API_URL, {
    params: search ? { search } : {},
  });
};

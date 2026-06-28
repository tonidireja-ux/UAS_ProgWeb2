import api from "./axios";

export const getAllPelanggan = () =>
  api.get("/pelanggan");

export const createPelanggan = (data) =>
  api.post("/pelanggan", data);
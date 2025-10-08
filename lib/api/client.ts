import ky from "ky";

export const apiClient = ky.create({
  prefixUrl: "https://dummyjson.com/",
  headers: {
    "content-type": "application/json",
  },
  hooks: {
    beforeRequest: [],
  },
});

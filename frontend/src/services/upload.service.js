import { api } from "@/lib/axios.js";

export const uploadService = {
  uploadFRQImage: async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await api.post("/upload/frq", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  }
};

const { VITE_KENTAPI_KEY, VITE_KENTAPI_BASE_URL } = import.meta.env

export const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const h = new Headers();
    h.append("Authorization", "Bearer " + VITE_KENTAPI_KEY);

    try {
        const response = await fetch(VITE_KENTAPI_BASE_URL + '/imagenes', {
            method: "POST",
            headers: h,
            body: formData,
        });

        if (!response.ok) {
            throw new Error("Error al subir la imagen");
        }

        const data = await response.json();

        return VITE_KENTAPI_BASE_URL + data.url;
    } catch (error) {
        console.error("Error en la KENTAPI:", error);
        throw error;
    }
};
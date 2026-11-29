const { VITE_KENTAPI_KEY, ENDPOINT } = import.meta.env

export const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
        const response = await fetch(`${ENDPOINT}?key=${VITE_KENTAPI_KEY}`, {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (!data.success) {
            throw new Error("Error al subir la imagen");
        }

        return data.data.url;
    } catch (error) {
        console.error("Error en la KENTAPI:", error);
        throw error;
    }
};
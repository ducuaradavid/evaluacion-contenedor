export const syncData = async () => {
    try {
        const response = await fetch('https://api.github.com'); 
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error en syncData:", error);
        return null;
    }
};
document.addEventListener("DOMContentLoaded", async function () {

    const components = document.querySelectorAll("[data-include]");

    for (const component of components) {

        const file = component.getAttribute("data-include");

        try {

            const response = await fetch(file);

            if (!response.ok) {
                throw new Error("File tidak ditemukan: " + file);
            }

            const content = await response.text();

            component.innerHTML = content;

        } catch (error) {

            console.error("Gagal memuat komponen:", error);

        }

    }

    // Memberi tahu script.js bahwa semua komponen selesai dimuat
    document.dispatchEvent(new Event("componentsLoaded"));

});
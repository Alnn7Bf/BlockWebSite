const APP_URL = "http://localhost:3000";

const statusElement = document.getElementById("status");
const sitesElement = document.getElementById("active-sites");
const openAppButton = document.getElementById("open-app");

function setStatus(message, isError = false) {
    if (!statusElement) return;
    statusElement.textContent = message;
    statusElement.style.color = isError ? "#f87171" : "#cbd5e1";
}

function renderSites(sites) {
    if (!sitesElement) return;
    sitesElement.innerHTML = "";

    if (!sites || sites.length === 0) {
        setStatus("No hay sitios activos o no hay sesión.");
        return;
    }

    setStatus(`Sesión activa. ${sites.length} sitio${sites.length === 1 ? "" : "s"} en la lista.`);

    sites.forEach(site => {
        const siteCard = document.createElement("div");
        siteCard.className = "site-card";
        siteCard.innerHTML = `
            <strong>${site.domain}</strong>
            <span>${site.isEnabled ? "Activo" : "Inactivo"}</span>
        `;
        sitesElement.appendChild(siteCard);
    });
}

async function fetchActiveSites() {
    setStatus("Cargando sitios...");

    try {
        const response = await fetch(`${APP_URL}/api/blocked`, {
            method: "GET",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Respuesta inválida");
        }

        const activeSites = data.filter(site => site.isEnabled === true);
        renderSites(activeSites);
    } catch (error) {
        setStatus("No se pudo cargar los sitios. Inicia sesión en la app.", true);
        console.error(error);
    }
}

if (openAppButton) {
    openAppButton.addEventListener("click", () => {
        chrome.tabs.create({ url: APP_URL });
    });
}

fetchActiveSites();

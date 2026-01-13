export async function initVanillaModal() {
  if (document.getElementById("contact-modal")) return;

  try {
    const response = await fetch("/contact-modal.html");
    const html = await response.text();

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/contact-modal.css";
    document.head.appendChild(link);

    const div = document.createElement("div");
    div.innerHTML = html;
    document.body.appendChild(div);

    const modal = document.getElementById("contact-modal");
    const closeBtn = document.getElementById("close-modal");

    closeBtn.onclick = () => modal.close();

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  } catch (err) {
    console.error("Failed to load vanilla modal:", err);
  }
}

export function openVanillaModal() {
  const modal = document.getElementById("contact-modal");
  if (modal) {
    modal.showModal(); // browser method for accessibility
  }
}

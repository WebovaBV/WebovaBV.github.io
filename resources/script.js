
document.addEventListener("DOMContentLoaded", main);

function main() {
  console.log("Webova Plugins script loaded");
  updateVersion();
}

function updateVersion() {
    const versionElements = document.querySelectorAll(".update");
    versionElements.forEach(el => {
      const folder = el.getAttribute("folder");
      fetch(`/plugins/${folder}/update.json`).then(json => {
        json.text().then(text => {
          const data = JSON.parse(text);
          var date = new Date(data.last_updated.trim());
          makeInfoItem(el,'Versie', data.version.trim());
          makeInfoItem(el, 'Laatst bijgewerkt', date.toLocaleDateString());
        });
      });
    });
}

function makeInfoItem(parent, label, text)
{
    const container = document.createElement("div");
    const labelElement = document.createElement("b");
    const textElement = document.createElement("span");
    labelElement.textContent = `${label}: `;
    textElement.textContent = text;
    container.appendChild(labelElement);
    container.appendChild(textElement);
    parent.appendChild(container);
}

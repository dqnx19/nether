import * as vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"

import * as App from "https://web-ui.nether.click/components/js/App.js"
import * as Header from "https://web-ui.nether.click/components/js/Header.js"
import * as Main from "https://web-ui.nether.click/components/js/Main.js"
import * as Footer from "https://web-ui.nether.click/components/js/Footer.js"
import * as Heading from "https://web-ui.nether.click/components/js/Heading.js"

App.useStyles();
Header.useStyles();
Main.useStyles();
Footer.useStyles();
Heading.useStyles();

App.create({
    theme: "dark",
    lang: "en",
    font: "fredoka"
})

await vorxel.setFavicon({ url: "img/icons/favicon.svg" });

await vorxel.createElement({
    element: "header",
    parent: App.getAppRoot()
});

await vorxel.createElement({
    element: "main",
    parent: App.getAppRoot()
});

await vorxel.createElement({
    element: "footer",
    parent: App.getAppRoot()
});

import { setAppDrawerContent } from "./js/import-app-drawer.js"
setAppDrawerContent();

await vorxel.setHTML({
    selector: "footer",
    content: `
        <button class="screen" onclick="showHome()">
            <img src="img/icons/favicon.svg" alt="Nether (nether.click) Logo">
        </button>
    `
})

window.showHome = showHome

function showHome() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Nether (nether.click)" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    /*Heading.create({
        level: 1,
        content: "Nether",
        parent: "main"
    })*/
}

showHome();
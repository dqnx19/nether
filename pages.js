import * as vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"

import * as App from "https://resolvedui.nether.click/components/js/App.js"
import * as Header from "https://resolvedui.nether.click/components/js/Header.js"
import * as Main from "https://resolvedui.nether.click/components/js/Main.js"
import * as Footer from "https://resolvedui.nether.click/components/js/Footer.js"
import * as Heading from "https://resolvedui.nether.click/components/js/Heading.js"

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

Header.create({
    logo: "img/icons/favicon.svg"
})

Main.create({});

Footer.create({
    screens: [
        {
            image: "img/icons/favicon.svg",
            onclick: () => { showHome() }
        }
    ]
})

import { setAppDrawerContent } from "./js/import-app-drawer.js"
setAppDrawerContent();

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
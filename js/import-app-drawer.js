import * as appDrawer from "https://web-ui.nether.click/components/js/app-drawer.js"

export async function setAppDrawerContent() {
    appDrawer.useStyles();

    const projects = [
        {
            name: "Nether",
            link: "https://nether.click",
            icon: "https://nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether Web UI",
            link: "https://web-ui.nether.click",
            icon: "https://web-ui.nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether Vorxel",
            link: "https://vorxel.nether.click",
            icon: "https://vorxel.nether.click/img/icons/favicon.png"
        },
        {
            name: "NRT",
            link: "https://nrt.nether.click",
            icon: "https://nrt.nether.click/img/icons/logo.svg"
        },
        {
            name: "NRB",
            link: "https://nrb.nether.click",
            icon: "https://nrb.nether.click/img/icons/logo.svg"
        }
    ];

    appDrawer.create({
        parent: "header",
        apps: projects
    });
}
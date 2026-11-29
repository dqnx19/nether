import * as appDrawer from "https://web-ui.nether.click/components/js/app-drawer.js"

export async function setAppDrawerContent() {
    appDrawer.useStyles();

    const projects = [
        {
            name: "Nether",
            link: "nether.click",
            icon: "/img/icons/favicon.svg"
        },
        {
            name: "Nether Web UI",
            link: "web-ui.nether.click",
            icon: "/img/icons/favicon.svg"
        },
        {
            name: "Nether Vorxel",
            link: "vorxel.nether.click",
            icon: "/img/icons/favicon.png"
        },
        {
            name: "NRT",
            link: "nrt.nether.click",
            icon: "/img/icons/logo.svg"
        },
        {
            name: "NRB",
            link: "nrb.nether.click",
            icon: "/img/icons/logo.svg"
        }
    ];

    appDrawer.create({
        parent: "header",
        apps: projects
    });
}
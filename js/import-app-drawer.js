import * as AppDrawer from "https://resolvedui.nether.click/components/js/AppDrawer.js"

export async function setAppDrawerContent() {
    AppDrawer.useStyles();

    const projects = [
        {
            name: "Nether",
            link: "https://nether.click",
            icon: "https://nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether ResolvedUI",
            link: "https://resolvedui.nether.click",
            icon: "https://resolvedui.nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether Vorxel",
            link: "https://vorxel.nether.click",
            icon: "https://vorxel.nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether Matheo",
            link: "https://matheo.nether.click",
            icon: "https://matheo.nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether Globium",
            link: "https://globium.nether.click",
            icon: "https://globium.nether.click/img/icons/favicon.svg"
        },
        {
            name: "Nether Filespace",
            link: "https://filespace.nether.click",
            icon: "https://filespace.nether.click/img/icons/favicon.svg"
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

    AppDrawer.create({
        parent: "header",
        apps: projects
    });
}

const CITY_TRAIT_CHOICES = {
    remas: {
        label: "Remas",
        options: [
            { label: "Dealmaker", uuid: "Compendium.wfrp4e-core.items.epPBu7x6BRWp2PHG" },
            { label: "Warrior Born", uuid: "Compendium.wfrp4e-core.items.zGQ0ShUTSlUvVtWh" }
        ]
    },
    luccini: {
        label: "Luccini",
        options: [
            { label: "Fisherman", uuid: "Compendium.wfrp4e-core.items.1kgHcImgfyKI1IYp" },
            { label: "Suave", uuid: "Compendium.wfrp4e-core.items.LPgjE0cexTVOBVCY" }
        ]
    },
    trantio: {
        label: "Trantio",
        options: [
            { label: "Craftsman (Stonemason or Carpenter)", uuid: "Compendium.wfrp4e-core.items.GRRN3XAKIpEVCY7z" },
            { label: "Savvy", uuid: "Compendium.wfrp4e-core.items.QsrXxGZiHjth7RMg" }
        ]
    },
    pavona: {
        label: "Pavona",
        options: [
            { label: "Craftsman (Poisoner)", uuid: "Compendium.wfrp4e-core.items.GRRN3XAKIpEVCY7z" },
            { label: "Suave", uuid: "Compendium.wfrp4e-core.items.LPgjE0cexTVOBVCY" }
        ]
    },
    verezzo: {
        label: "Verezzo",
        options: [
            { label: "Mimic", uuid: "Compendium.wfrp4e-core.items.LU6Ycl5z4kp1Wr04" },
            { label: "Luck", uuid: "Compendium.wfrp4e-core.items.u0CFf3xwiyidD9T5" }
        ]
    },
    sartosa: {
        label: "Sartosa",
        options: [
            { label: "Old Salt", uuid: "Compendium.wfrp4e-core.items.L74MT9BDwE4CfutY" },
            { label: "Sea Legs", uuid: "Compendium.wfrp4e-core.items.Ij9N3G8jzxb4lrwy" }
        ]
    },
    miragliano: {
        label: "Miragliano",
        options: [
            { label: "Resistance (Disease)", uuid: "Compendium.wfrp4e-core.items.vMYEkrWj0ip6ZOdv", itemName: "Resistance (Disease)" },
            { label: "Marksman", uuid: "Compendium.wfrp4e-core.items.5lcttqGToT54WFrl" }
        ]
    },
    tobaro: {
        label: "Tobaro",
        options: [
            { label: "Night Vision", uuid: "Compendium.wfrp4e-core.items.x0WMGwuQzReXcQrs" },
            { label: "Very Resilient", uuid: "Compendium.wfrp4e-core.items.RmY0CUjiFYZ3GEKY" }
        ]
    }
};

function openCityTraitOptionDialog(actor, city, cityTraitsItem) {
    const cityData = CITY_TRAIT_CHOICES[city];
    const options = cityData.options
        .map((option, index) => `<option value="${index}">${option.label}</option>`)
        .join("");

    new Dialog({
        title: `${cityData.label} - City Trait`,
        content: `<form><div class="form-group"><label>Choose Talent</label><select name="city-trait-option">${options}</select></div></form>`,
        buttons: {
            ok: {
                label: "OK",
                callback: html => {
                    const selected = Number(html.find('[name="city-trait-option"]').val());
                    const option = cityData.options[selected];
                    if (option) {
                        addCityTraitOption(actor, option, cityTraitsItem);
                    }
                }
            },
            cancel: {
                label: "Cancel"
            }
        },
        default: "ok"
    }).render(true);
}

async function addCityTraitOption(actor, option, cityTraitsItem) {
    try {
        const source = await fromUuid(option.uuid);
        if (!source) {
            throw new Error(`Could not find compendium item ${option.uuid}`);
        }

        const itemData = source.toObject();
        delete itemData._id;
        if (option.itemName) {
            itemData.name = option.itemName;
        }
        if (option.type) {
            itemData.type = option.type;
        }

        const createdItems = await actor.createEmbeddedDocuments("Item", [itemData]);
        if (!createdItems.length) {
            throw new Error(`Could not create selected item ${option.itemName ?? source.name}`);
        }
    } catch (error) {
        console.error("Antares Tilea | Could not add the selected city trait", error);
        ui.notifications.error("Could not add the selected city trait. Check the console for details.");
        return;
    }

    try {
        await actor.deleteEmbeddedDocuments("Item", [cityTraitsItem.id]);
    } catch (error) {
        console.error("Antares Tilea | Could not remove the City Traits chooser", error);
        ui.notifications.warn("The selected item was added, but City Traits could not be removed.");
    }
}

Hooks.on("createItem", (item) => {
    if (item.type !== "talent" || item.flags?.["artantares-tilea"]?.cityTraitsChooser !== true) {
        return;
    }

    const actor = item.parent;
    if (actor?.documentName !== "Actor" || !actor.isOwner) {
        return;
    }
    if (item._stats?.lastModifiedBy && item._stats.lastModifiedBy !== game.user.id) {
        return;
    }

    const cities = Object.entries(CITY_TRAIT_CHOICES)
        .map(([key, city]) => `<option value="${key}">${city.label}</option>`)
        .join("");

    new Dialog({
        title: "Choose a Tilean City State",
        content: `<form><div class="form-group"><label>City</label><select name="city-trait-city">${cities}</select></div></form>`,
        buttons: {
            ok: {
                label: "OK",
                callback: html => {
                    const city = html.find('[name="city-trait-city"]').val();
                    if (CITY_TRAIT_CHOICES[city]) {
                        openCityTraitOptionDialog(actor, city, item);
                    }
                }
            },
            cancel: {
                label: "Cancel"
            }
        },
        default: "ok"
    }).render(true);
});

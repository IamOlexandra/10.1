export const addContact = (name, number) => {
    return {
        type: "contacts/addContact",
        payload: {name, number},
    }
}

export const deleteContact = id => {
    return {
        type: "contacts/deleteContact",
        payload: id,
    }
}

export const setContactsFromSave = contacts => {
    return {
        type: "contacts/setContactsFromSave",
        payload: contacts,
    }
}

export const setFilter = text => {
    return {
        type: "filter/setFilter",
        payload: text,
    }
}
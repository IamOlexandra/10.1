import { nanoid } from "nanoid";

const initialState = {
    contacts: [],
    filter: "",
}

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        case "contacts/addContact":
            if (state.contacts.find(contact => contact.name === action.payload.name)) {
                alert(action.payload.name + " is alerady in contacts.");
                return state;
            }
            return {
                ...state, 
                contacts: [...state.contacts, {id: nanoid(), name: action.payload.name, number: action.payload.number}],
            }
        case "contacts/deleteContact":
            return {
                ...state, 
                contacts: state.contacts.filter(contact => contact.id !== action.payload),
            }
        case "contacts/setContactsFromSave":
            if (!action.payload) {
                return state;
            }
            return {
                ...state, 
                contacts: JSON.parse(action.payload),
            }
        case "filter/setFilter":
            return {
                ...state, 
                filter: action.payload,
            }
        default:
            return state;
    }
}
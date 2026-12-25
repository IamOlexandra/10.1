import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../redux/actions";

export default function ContactList() {
  const dispatch = useDispatch();

  const contacts = useSelector(state => state.contacts);
  const filter = useSelector(state => state.filter);

  let relevantContacts;
  if (filter && contacts) {
    relevantContacts = contacts.filter(contact => contact.name.toLowerCase().includes(filter));
  } else {
    relevantContacts = contacts;
  }
  return (
    <ul>
      {relevantContacts ? relevantContacts.map(contact => (
        <li key={contact.id}><p>{contact.name}: {contact.number}</p><button type="button" onClick={() => {dispatch(deleteContact(contact.id))}}>Delete</button></li>
      )) : ""}
    </ul>
  );
}
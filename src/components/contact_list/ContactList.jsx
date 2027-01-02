import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../../redux/actions";
import styles from "./style.module.css"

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
    <ul className={styles.list}>
      {relevantContacts ? relevantContacts.map(contact => (
        <li key={contact.id} className={styles.item}>
          <p>{contact.name}: {contact.number}</p>
          <button type="button" onClick={() => {dispatch(deleteContact(contact.id))}}  className={styles.button}>Delete</button>
        </li>
      )) : ""}
    </ul>
  );
}
import {useEffect} from "react";
import ContactForm from "./components/contact_form/ContactForm";
import Filter from "./components/filter/Filter";
import ContactList from "./components/contact_list/ContactList";
import { useDispatch, useSelector } from "react-redux";
import { setContactsFromSave } from "./redux/actions";

function App() {
  // const [contacts, setContacts] = useState(() => {
  //   const savedContacts = localStorage.getItem("contacts");
  //   return savedContacts ? JSON.parse(savedContacts) : 
  //   [
  //     {id: 'id-1', name: 'Rosie Simpson', number: '459-12-56'},
  //     {id: 'id-2', name: 'Hermione Kline', number: '443-89-12'},
  //     {id: 'id-3', name: 'Eden Clements', number: '645-17-79'},
  //     {id: 'id-4', name: 'Annie Copeland', number: '227-91-26'},
  //   ]}),
  //   [filterString, setFilterString] = useState('');
  // useEffect(() => {
  //   const savedContacts = localStorage.getItem("contacts");
  //   if(savedContacts) {
  //     setContacts(JSON.parse(savedContacts));
  //   }
  // }, []);
  // const addContact = (name, number) => {
  //   if(contacts.find(contact => contact.name === name)) {
  //     alert(name + " is alerady in contacts.")
  //     return;
  //   }
  //   setContacts(prev =>
  //     [...prev, {
  //     id: nanoid(),
  //     name,
  //     number,
  //   }])
  // }
  // const deleteContact = (id) => {
  //   setContacts(prev => prev.filter(contact => contact.id !== id));
  // }
  // const getFilter = (event) => {
  //   setFilterString(event.currentTarget.value.toLowerCase());
  // }

  const dispatch = useDispatch();

  const contacts = useSelector(state => state.contacts);

  useEffect(() => {
    dispatch(setContactsFromSave(localStorage.getItem("contacts")));
  }, []);
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);
  return (
    <div className="container">
      <h1 className="title">Phonebook</h1>
      <ContactForm/>
      <h2 className="subtitle">Contacts</h2>
      <Filter/>
      <ContactList/>
    </div>
  );
}

export default App;
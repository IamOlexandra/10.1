import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/actions";
import styles from "./style.module.css";

export default function ContactForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState(""),
    [number, setNumber] = useState("");
  function handleChange(event) {
    const input = event.currentTarget;
    if(input.name === "name") {
      setName(input.value);
    } else if(input.name === "number") {
      setNumber(input.value);
    }
  }
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      dispatch(addContact(name, number))
      event.currentTarget.reset();
      setName("");
      setNumber("");
    }} className={styles.form}>
      <label className={styles.label}>
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          pattern="^[a-zA-Zа-яА-Я]+(([' \-][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
          title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
          required
          className={styles.input}
        />
      </label>
      <label className={styles.label}>
        Number
        <input
          type="tel"
          name="number"
          value={number}
          onChange={handleChange}
          pattern="\+?\d{1,4}?[\-.\s]?\(?\d{1,3}?\)?[\-.\s]?\d{1,4}[\-.\s]?\d{1,4}[\-.\s]?\d{1,9}"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
          className={styles.input}
        />
      </label>
      <button type="submit" className={styles.button}>Add contact</button>
    </form>
  );
}
import { useDispatch } from "react-redux";
import { setFilter } from "../../redux/actions";
import styles from "./style.module.css";

export default function Filter() {
  const dispatch = useDispatch();
  return (
    <div className={styles.section}>
      <p className={styles.text}>Find contacts by name</p>
      <input className={styles.input} type="text" onChange={(event) => {dispatch(setFilter(event.currentTarget.value.toLowerCase()))}}/>
    </div>
  );
}
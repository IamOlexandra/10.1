import { useDispatch } from "react-redux";
import { setFilter } from "../redux/actions";

export default function Filter() {
  const dispatch = useDispatch();
  return (
    <>
      <p>Find contacts by name</p>
      <input type="text" onChange={(event) => {dispatch(setFilter(event.currentTarget.value.toLowerCase()))}}/>
    </>
  );
}
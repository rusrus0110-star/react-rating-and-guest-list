import { useState } from "react";
import styles from "./List.module.css";

function List() {
  const [people, setPeople] = useState([
    { id: 1, name: "Alice", age: 20 },
    { id: 2, name: "Maria", age: 22 },
    { id: 3, name: "Bob", age: 21 },
    { id: 4, name: "Marina", age: 19 },
    { id: 5, name: "Jack", age: 23 },
    { id: 6, name: "Gleb", age: 24 },
    { id: 7, name: "Dima", age: 18 },
    { id: 8, name: "Grisha", age: 20 },
    { id: 9, name: "Serafim", age: 21 },
  ]);

  const removePerson = (id) => {
    setPeople(people.filter((person) => person.id !== id));
  };

  return (
    <div className={styles.containerList}>
      <h2>Guest list</h2>

      <ul className={styles.list}>
        {people.map((person) => (
          <li key={person.id} className={styles.item}>
            <span>
              {person.name}, {person.age} years old
            </span>

            <button
              className={styles.button}
              onClick={() => removePerson(person.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {people.length === 0 && <p className={styles.empty}>The list is empty</p>}
    </div>
  );
}

export default List;

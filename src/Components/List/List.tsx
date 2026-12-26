import Button from "../Buttons/Button";
import type { IListProps } from "../../Types";

const List = ({ task, onClick }: IListProps) => (
  <ul>
    {task.map((item) => (
      <li key={item.id}>
        {item.done ? (
          <>
            <del>{item.text}</del>{" "}
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => !item.done}
            />
            <Button text="Apagar" onClick={onClick} id={item.id} />
          </>
        ) : (
          <>
            {item.text}{" "}
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => !item.done}
            />
            <Button text="Apagar" onClick={onClick} id={item.id} />
          </>
        )}
      </li>
    ))}
  </ul>
);

export default List;

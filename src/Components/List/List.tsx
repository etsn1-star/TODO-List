import Button from "../Buttons/Button";
import type { IListProps } from "../../Types";
import { useState } from "react";

const List = ({ task, onClick, onToggle }: IListProps) => (
  <ul>
    {task.map((item) => (
      <li key={item.id}>
        {item.done ? (
          <>
            <del>{item.text}</del>{" "}
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => onToggle(item.id)}
            />
            <Button text="Apagar" onClick={onClick} id={item.id} />
          </>
        ) : (
          <>
            {item.text}
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => onToggle(item.id)}
            />
            <Button text="Apagar" onClick={onClick} id={item.id} />
          </>
        )}
      </li>
    ))}
  </ul>
);

export default List;

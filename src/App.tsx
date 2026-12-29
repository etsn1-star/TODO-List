import Input from "./Components/Input/Input";
import List from "./Components/List/List";
import { useState } from "react";
import type { ITask } from "./Types";

export function App() {
  const [task, setTask] = useState<ITask[]>([
    { id: 0, text: "teste", done: false },
  ]);

  return (
    <>
      <Input onChange={handleInputChange} />
      <List task={task} onClick={deleteTask} onToggle={onToggle} />
    </>
  );

  function deleteTask(id: number) {
    setTask((prev) => prev.filter((item) => item.id !== id));
  }

  function handleInputChange(value: string) {
    setTask((prev) => [
      ...prev,
      { id: prev.length + 1, text: value, done: false },
    ]);
  }

  function onToggle(id: number) {
    setTask((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }
}

import { useEffect, useState } from "react";
import type { IfunctionInput } from "../../Types";

import SaveButton from "../Buttons/SaveButton";

const Input = ({ onChange }: IfunctionInput) => {
  const [value, setValue] = useState("");

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <SaveButton text="Salvar" onClick={addTask} />
    </div>
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
  }

  function addTask() {
    if (value !== "") {
      onChange(value.trim());
      setValue("");
    } else {
      alert("Digite alguma coisa primeiro!");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      addTask();
    }
  }
};

export default Input;

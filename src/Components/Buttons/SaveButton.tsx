import type { ISaveButtonProps } from "../../Types";

const SaveButton = ({ text, onClick }: ISaveButtonProps) => (
  <button onClick={onClick}>{text}</button>
);

export default SaveButton;

import type { IButtonProps } from "../../Types";

const Button = ({ text, onClick, id }: IButtonProps) => (
  <button onClick={() => onClick(id)}>{text}</button>
);

export default Button;

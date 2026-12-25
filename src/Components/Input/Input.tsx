import Button from "../Button/Button";
const Input = () => (
  <div>
    <input type="text" />
    <Button text="Salvar" onClick={() => console.log("Teste")} />
  </div>
);

export default Input;

export interface ITask {
  id: number;
  text: string;
  done: boolean;
}

export interface IButtonProps {
  text: string;
  onClick: (id: number) => void;
  id: number;
}

export interface ISaveButtonProps {
  text: string;
  onClick: () => void;
}

export interface IListProps {
  task: ITask[];
  onClick: (id: number) => void;
  onToggle: (id: number) => void;
}

export interface IfunctionInput {
  onChange: (value: string) => void;
}

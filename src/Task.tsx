import clsx from "clsx";
import type { TaskData } from "./tasks";

type TaskProps = TaskData & { onToggle: () => void };

function Task({ header, content, is_checked, onToggle }: TaskProps) {

  const checkboxStyles = clsx("flex-4 p-1 border m-3 mt-4 rounded-md", is_checked && "bg-green-600 border border-green-700")
  const taskStyles = clsx("flex border border-gray-400 rounded-md p-2 w-7/10 ml-[10%] mb-3", is_checked ? "bg-green-100" : "bg-white")

  return (
    <div id="TaskBox" className={taskStyles}>
      <div id="CheckBox" onClick={onToggle} className={checkboxStyles}></div>
      <div id="TaskContents" className="flex-90">
        <div id="Content" className="text-lg">{header}</div>
        <div id="SubContent" className="text-gray-400">{content}</div>
      </div>
    </div>
  );
}

export default Task;


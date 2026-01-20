import Input from "./input/Input";
import Button from "./button/Button";
import { useState } from "react";
import EventList from "./EventList";

export default function MainActions() {

  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("Что хотите запланировать?");
  const [search,setSearch] = useState("")
  const [date,setDate] = useState("2025-10-10T14:30")

  const filteredTasks = tasks.filter(task => 
    task.text.toLowerCase().includes(search.toLowerCase()) || task.date.includes(search))

  const addTask = () => {
    setTasks([...tasks, { text, done: false, date }]);
  };

  return (
    <>
    <div className="search">
        <Input placeholder={"Поиск задачи..."} value={search} setValue={setSearch}/>
    </div>
      <div className="actions__wrapper">
        <div className="input__container">
          <Input value={text} setValue={setText} />
          <Input type={"datetime-local"} value={date} setValue={setDate}/>
        </div>
        {date &&
            <div className="button__container">
            <Button className={"button__submit"} onClick={addTask}>
                Submit
            </Button>
            </div>
        }
        {!date&& <h1>Wrong Date!</h1>}
      </div>
      <div className="main__wrapper">
        <EventList tasks={tasks} setTasks={setTasks} filteredTasks={filteredTasks} date={date} />
      </div>
    </>
  );
}

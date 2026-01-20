export default function EventList({ tasks, setTasks, filteredTasks }) {

  const deleteTask = (i) => {
    setTasks(tasks.filter((_, idx) => idx !== i));
  };

  const taskDone = (i) => {
    const updated = tasks.map((task, idx) =>
      idx === i ? { ...task, done: !task.done } : task
    );
    setTasks(updated);
  };

  return (
    
    <>
      {filteredTasks.map((task, idx) => (
        <div
          className={task.done ? "task__done" : "task"}
          key={`${idx}EventList`}>
          {task.text+"  "+task.date.slice(0,10)+"   "+task.date.slice(11,task.date.length)}
          <div className="buttons__container">
            <button className="button__submit" onClick={() => taskDone(idx)}>
              {task.done ? "Выполнено" : "Выполнить"}
            </button>
            <button className="button__delete" onClick={() => deleteTask(idx)}>
              Удалить
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

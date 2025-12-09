import { useContext, useEffect, useState } from 'react';
import { Button, Card } from 'react-bootstrap';
import { TodoContext } from '../contexts/TodoContext';

export default function TodoCard({ todo }) {
  const completed = todo.completed;
  const bg = completed ? 'success' : 'danger';
  const [timer, setTimer] = useState(0);
  const [timerInterval, setTimerInterval] = useState(null);
  const setTodos = useContext(TodoContext).setTodos;

  const startTimer = () => {
    if (timerInterval === null) {
      const intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
      }, 1000);
      setTimerInterval(intervalId);
    }
  };

  const pauseTimer = () => {
    clearInterval(timerInterval);
    setTimerInterval(null);
  };

  const resetTimer = () => {
    clearInterval(timerInterval);
    setTimerInterval(null);
    setTimer(0);
  };

  const deleteTodo = () => {
    setTodos((prevTodos) =>
      prevTodos.filter((prevTodo) => prevTodo.id !== todo.id)
    );
  };

  useEffect(() => {
    return () => {
      clearInterval(timerInterval);
    };
  }, [timerInterval]);

  return (
    <>
      <Card className="my-3">
        <CardBody>
          <CardTitle>{todo.title}</CardTitle>
          <CardText>{todo.description}</CardText>
          <p>Timer: {timer} seconds</p>
          <Button onClick={startTimer}>
            <i className="bi bi-play" className="ms-2"></i>
          </Button>
          <Button onClick={pauseTimer} className="ms-2">
            <i className="bi bi-pause-fill"></i>
          </Button>
          <Button onClick={resetTimer} className="ms-2">
            <i class="bi bi-arrow-clockwise"></i>
          </Button>
          <Button variant="secondary" href={`todo/${todo.id}`} className="ms-2">
            <i class="bi bi-pencil"></i>
          </Button>
          <Button onClick={deleteTodo} className="ms-2">
            <i class="bi bi-trash3"></i>
          </Button>
          <Badge bg={bg}>{!completed && 'Not'} Completed</Badge>
        </CardBody>
      </Card>
    </>
  );
}

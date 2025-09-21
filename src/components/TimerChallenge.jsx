import React, { useRef, useState } from "react";
import ResultModel from "./ResultModel";

const TimerChallenge = ({ title, targetTime }) => {
  const timer = useRef();
  const dialog = useRef();
  const [timeremaining, settimeremaining] = useState(targetTime * 1000);
  const timerisactive = timeremaining > 0 && timeremaining < targetTime * 1000;

  if (timeremaining <= 0) {
    clearInterval(timer.current);

    dialog.current.open();
  }
  function handlereset() {
    settimeremaining(targetTime * 1000);
  }

  function handlestart() {
    timer.current = setInterval(() => {
      settimeremaining((prevtimeremaining) => prevtimeremaining - 10);
    }, 10);
  }
  function handlestop() {
    dialog.current.open();
    clearInterval(timer.current);
  }
  return (
    <>
      <ResultModel
        ref={dialog}
        targetTime={targetTime}
        remainingTime={timeremaining}
        onReset={handlereset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerisactive ? handlestop : handlestart}>
            {timerisactive ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerisactive ? "active" : undefined}>
          {timerisactive ? "time is running...." : "timer inactive"}
        </p>
      </section>
    </>
  );
};

export default TimerChallenge;

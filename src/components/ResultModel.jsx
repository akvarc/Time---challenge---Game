import React, { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const ResultModel = ({ targetTime, remainingTime, onReset, ref }) => {
  const dialog = useRef();
  const userlost = remainingTime <= 0;
  const score = Math.round((1 - remainingTime / (targetTime * 1000))*100);

  const formattedRemainingtime = (remainingTime / 1000).toFixed(2);
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  return createPortal (
    <dialog className="result-modal" ref={dialog} onClose={onReset}>
      {userlost && <h2> You lost </h2>}
      {!userlost && <h2> Your score : {score}</h2> }
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <p>
        You stopped the timer with{''}
        <strong> {formattedRemainingtime} seconds left.</strong>
      </p>

      <form method="dialog" onSubmit={onReset}>
        
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById('modal')
  )
};

export default ResultModel;

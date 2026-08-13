import { useCallback, useEffect, useRef, useState } from "react";

const SIMULATED_DELAY = 400;

function useSimulatedAsyncData(loadData, options = {}) {
  const { delay = SIMULATED_DELAY } = options;
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({
    status: "loading",
    data: null,
    error: null,
  });
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    let timer = null;

    const run = async () => {
      setState({ status: "loading", data: null, error: null });
      try {
        const result = await Promise.resolve(loadData());
        timer = setTimeout(() => {
          if (!cancelledRef.current) {
            setState({ status: "success", data: result, error: null });
          }
        }, delay);
      } catch (error) {
        timer = setTimeout(() => {
          if (!cancelledRef.current) {
            setState({ status: "error", data: null, error });
          }
        }, delay);
      }
    };

    run();

    return () => {
      cancelledRef.current = true;
      if (timer) clearTimeout(timer);
    };
  }, [loadData, delay, attempt]);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  return { ...state, retry };
}

export default useSimulatedAsyncData;

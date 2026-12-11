import { useEffect, useReducer, useState } from "react";

const fetchReducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "FETCH_START": {
      return {
        data: null,
        loading: true,
        error: null,
      };
    }
    case "FETCH_ERROR": {
      return {
        data: null,
        loading: false,
        error: payload,
      };
    }
    case "FETCH_SUCCESS": {
      return {
        data: payload,
        loading: false,
        error: null,
      };
    }
    default: {
      return state;
    }
  }
};

const useFetch = (url = "http://127.0.0.1:8000/", options = {}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [state, dispatch] = useReducer(fetchReducer, {
    data: null,
    loading: Boolean(url),
    error: null,
  });
  const reFetch = () => {
    setReloadKey((prev) => {
      return prev + 1;
    });
  };
  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();
    dispatch({ type: "FETCH_START" });

    const fetchData = async () => {
      try {
        const res = await fetch(url, {
          ...options,
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("مشکلی در ارتباط با سرور رخ داده است");
        }
        const data = await res.json();
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      } catch (error) {
        if (error.name !== "AbortError") {
          dispatch({ type: "FETCH_ERROR", payload: error });
        }
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url, reloadKey]);

  return { ...state, reFetch };
};

export default useFetch;

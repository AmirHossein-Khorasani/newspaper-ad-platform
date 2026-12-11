import { useReducer } from "react";

const mutationReducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "FETCH_START":
      return {
        data: null,
        loading: true,
        error: null,
      };

    case "FETCH_ERROR":
      return {
        data: null,
        loading: false,
        error: payload,
      };

    case "FETCH_SUCCESS":
      return {
        data: payload,
        loading: false,
        error: null,
      };

    default:
      return state;
  }
};

const useMutation = (url, options = {}) => {
  const [state, dispatch] = useReducer(mutationReducer, {
    data: null,
    loading: false,
    error: null,
  });

  const sendRequest = async (infoData) => {
    if (!url) return;

    dispatch({ type: "FETCH_START" });

    try {
      const res = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },

        body: infoData !== undefined ? JSON.stringify(infoData) : undefined,
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const error = new Error(
          data?.detail || "خطایی در ارسال درخواست رخ داده است",
        );

        error.response = data;
        error.status = res.status;

        throw error;
      }

      dispatch({
        type: "FETCH_SUCCESS",
        payload: data,
      });

      return data;
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: error,
      });

      throw error;
    }
  };

  return {
    ...state,
    sendRequest,
  };
};

export { useMutation };

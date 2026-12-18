import NewspaperSelection from "../../features/Home/NewspaperSelection/NewspaperSelection";
import ServicesCategories from "../../features/Home/ServicesCategories/ServicesCategories";
import ContractedNewspapers from "../../features/Home/ContractedNewspapers/ContractedNewspapers";
import PageLoader from "../../components/PageLoader/PageLoader";
import PageError from "../../components/PageError/PageError";
import { publicApi } from "../../services/axios/api";
import { useEffect, useReducer, useState } from "react";
const apiReducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "FETCH_START": {
      return {
        ...state,
        categories: null,
        newspapers: null,
        isLoading: true,
        error: null,
      };
    }
    case "FETCH_SUCCESS": {
      const { categories, newspapers } = payload;
      return {
        ...state,
        categories,
        newspapers,
        isLoading: false,
        error: null,
      };
    }
    case "FETCH_DENIED": {
      return {
        ...state,
        categories: null,
        newspapers: null,
        isLoading: false,
        error: payload,
      };
    }
    default: {
      return state;
    }
  }
};
const HomePage = () => {
  const [reFetchCount, setRefetchCount] = useState(0);
  const [state, dispatch] = useReducer(apiReducer, {
    categories: null,
    newspapers: null,
    isLoading: true,
    error: null,
  });
  const reFetchCountHandler = () => {
    setRefetchCount((prev) => {
      return prev + 1;
    });
  };
  const { categories, newspapers, isLoading, error } = state;
  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      dispatch({ type: "FETCH_START" });
      try {
        const [categories, newspapers] = await Promise.all([
          publicApi.get("ad/api/ad-categories/", {
            signal: controller.signal,
          }),
          publicApi.get("ad/api/ad-contracts/", {
            signal: controller.signal,
          }),
        ]);
        dispatch({
          type: "FETCH_SUCCESS",
          payload: {
            categories,
            newspapers,
          },
        });
      } catch (error) {
        if (error.name !== "AbortError" && error.name !== "CanceledError") {
          dispatch({ type: "FETCH_DENIED", payload: error });
        }
      }
    };
    fetchData();
    return () => {
      controller.abort();
    };
  }, [reFetchCount]);
  if (isLoading) {
    return <PageLoader text="در حال دریافت اطلاعات صفحه..." />;
  }
  if (error) {
    return <PageError onRetry={reFetchCountHandler} />;
  }

  return (
    <>
      <title>صفحه اصلی</title>
      <NewspaperSelection />
      <ServicesCategories categories={categories} />
      <ContractedNewspapers newspapers={newspapers} />
    </>
  );
};

export default HomePage;

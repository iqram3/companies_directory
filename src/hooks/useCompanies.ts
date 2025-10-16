import { useEffect, useReducer } from "react";
import type { Company } from "../types";
import { fetchCompanies } from "../api/client";
import type { QueryParams } from "../api/client";

type State = {
  loading: boolean;
  error: string | null;
  companies: Company[];
  total: number;
  page: number;
  perPage: number;
};

const initial: State = {
  loading: false,
  error: null,
  companies: [],
  total: 0,
  page: 1,
  perPage: 6,
};

type Action =
  | { type: "loading" }
  | {
      type: "success";
      payload: { companies: Company[]; total: number; page: number };
    }
  | { type: "error"; payload: string }
  | { type: "setPage"; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "loading":
      return { ...state, loading: true, error: null };
    case "success":
      return {
        ...state,
        loading: false,
        companies: action.payload.companies,
        total: action.payload.total,
        page: action.payload.page,
      };
    case "error":
      return { ...state, loading: false, error: action.payload };
    case "setPage":
      return { ...state, page: action.payload };
    default:
      return state;
  }
}

export function useCompanies(queryParams: QueryParams) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      dispatch({ type: "loading" });
      try {
        const res = await fetchCompanies({
          ...queryParams,
          page: state.page,
          perPage: state.perPage,
        });
        if (cancelled) return;
        dispatch({
          type: "success",
          payload: { companies: res.data, total: res.total, page: res.page },
        });
      } catch (err: any) {
        if (cancelled) return;
        dispatch({ type: "error", payload: err?.message ?? "Unknown error" });
      }
    }
    load();
    return () => {
      cancelled = true;
    };
    // we purposely depend on state.page and queryParams (shallow object recommended)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(queryParams), state.page]);

  const setPage = (p: number) => dispatch({ type: "setPage", payload: p });

  return { ...state, setPage };
}

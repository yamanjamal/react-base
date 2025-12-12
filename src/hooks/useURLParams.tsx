import { omit } from "lodash-es";
import { useSearchParams } from "react-router-dom";

/**
 * @description this hook is used get, set, delete queries
 * @note this hook solve nested params problem
 */
export const useURLParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const stringify = (params: any): string => {
    return JSON.stringify(params);
  };

  const parse = (str: string) => {
    return JSON.parse(str);
  };

  const setURLParams = (params: any) => {
    setSearchParams({ qq: stringify(params) }, { replace: true });
  };

  const getURLParams = () => {
    try {
      return parse(Object.fromEntries(searchParams)?.qq);
    } catch (error) {
      return {};
    }
  };

  const deleteByKeys = (keys: string[]) => {
    const newQ = omit(getURLParams(), keys);
    setURLParams(newQ);
  };

  const objectToParamString = (params: any): string => {
    return `?qq=${stringify(params)}`;
  };

  return {
    setURLParams,
    getURLParams,
    URLParams: getURLParams(),
    deleteByKeys,
    objectToParamString,
  };
};

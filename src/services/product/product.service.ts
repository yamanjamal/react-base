import { QueryFunctionContext } from '@tanstack/react-query';
import axios from 'axios';
import { PagesOf } from 'interfaces/common';
import { Product } from './product.types';

const PATH = '/products';

/**
 * Description
 * - this service contains all of `project` end-points
 * @deprecated this service is deprecated, please use the query service instead you'll find it in the same folder 
 */
export const _ProductService = {
  index: (params?: any) => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get<PagesOf<Product>>(`${PATH}`, { signal, params }),
    queryKey: ['projects', params]
  }),
  show: (id: string) => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get<Product>(`${PATH}/show/${id}`, { signal }),
    queryKey: ['project', id]
  }),
  my_products: (params?: any) => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get<PagesOf<Product>>(`${PATH}/my_products`, { signal, params }),
    queryKey: ['my_products', params]
  }),
  store: (data: any) => {
    return axios.post<never>(`${PATH}`, data)
  },
  update: (id: string) => (data: any) => {
    return axios.put<never>(`${PATH}/${id}`, data)
  },
  delete: (id: number) => {
    return axios.delete<never>(`${PATH}/delete/${id}`)
  },
};

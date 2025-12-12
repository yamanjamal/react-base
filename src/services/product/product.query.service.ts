/* eslint-disable react-hooks/rules-of-hooks */
import { UseMutationOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosResponse } from "axios";
import { QueryServiceOptions } from "interfaces/common";

import { PagesOf } from 'interfaces/common';
import { Product } from './product.types';


const prefix = "driver";


export const _ProductService = {
    index: () => {
        const queryClient = useQueryClient();
        const queryKey = prefix + 'es';
        return {
            useQuery: (payload?: any, options?: QueryServiceOptions<AxiosResponse<PagesOf<Product>>>) => useQuery(
                [queryKey, payload],
                ({ signal }) => axios.get(`${prefix}`, { signal, params: payload }),
                options
            ),
            invalidate: () => queryClient.invalidateQueries([queryKey]),
            queryKey
        }
    },
    show: () => {
        const queryClient = useQueryClient();
        const queryKey = prefix;
        return {
            useQuery: (id: string, options?: QueryServiceOptions<AxiosResponse<Product>>) => useQuery(
                [queryKey, id],
                ({ signal }) => axios.get(`${prefix}/${id}`, { signal }),
                options
            ),
            invalidate: () => queryClient.invalidateQueries([queryKey]),
            queryKey
        }

    },
    store: () => {
        return {
            useMutation:
                (options?: Omit<UseMutationOptions<never, unknown, any, unknown>, "mutationFn"> | undefined) =>
                    useMutation((payload) => axios.post(`${prefix}`, payload), options),
        }
    },
    update: () => {
        return {
            useMutation:
                (id: string, options?: Omit<UseMutationOptions<never, unknown, any, unknown>, "mutationFn"> | undefined) =>
                    useMutation((payload) => axios.patch(`${prefix}/${id}`, payload), options),
        }
    },
    destroy: () => {
        return {
            useMutation:
                (id: string, options?: Omit<UseMutationOptions<never, unknown, never, unknown>, "mutationFn"> | undefined) =>
                    useMutation((_) => axios.delete(`${prefix}/${id}`), options),
        }
    }
}



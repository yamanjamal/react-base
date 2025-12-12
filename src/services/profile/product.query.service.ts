/* eslint-disable react-hooks/rules-of-hooks */
import { UseMutationOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosResponse } from "axios";
import { QueryServiceOptions } from "interfaces/common";
import { MyProfile, ProfileUpdate } from './profile.types';


const prefix = "/me";


export const _ProductService = {
    index: () => {
        const queryClient = useQueryClient();
        const queryKey = prefix;
        return {
            useQuery: (payload?: any, options?: QueryServiceOptions<AxiosResponse<MyProfile>>) => useQuery(
                [queryKey, payload],
                ({ signal }) => axios.get(`${prefix}`, { signal, params: payload }),
                options
            ),
            invalidate: () => queryClient.invalidateQueries([queryKey]),
            queryKey
        }
    },
    update: () => {
        return {
            useMutation:
                (id: string, options?: Omit<UseMutationOptions<never, unknown, ProfileUpdate, unknown>, "mutationFn"> | undefined) =>
                    useMutation((payload) => axios.patch(`${prefix}/${id}`, payload), options),
        }
    },
    /**
 *
 * Description
 * - add device token to database to receive notification
 *
 */
    deviceToken: () => {
        return {
            useMutation:
                (id: string, options?: Omit<UseMutationOptions<never, unknown, any, unknown>, "mutationFn"> | undefined) =>
                    useMutation((payload) => axios.post(`${prefix}/deviceToken/${id}`, payload), options),
        }
    },

}



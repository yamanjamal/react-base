/* eslint-disable react-hooks/rules-of-hooks */
import { UseMutationOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosResponse } from "axios";
import { QueryServiceOptions } from "interfaces/common";
import { authUtility } from "utils/auth";
import { LoginRes } from './auth.types';


const prefix = '/api/auth';


export const _AuthService = ({

    login: () => {
        return {
            useMutation:
                (options?: Omit<UseMutationOptions<AxiosResponse<LoginRes>, unknown, any, unknown>, "mutationFn"> | undefined) =>
                    useMutation((payload) => axios
                        .post<LoginRes>(`${prefix}/token`, undefined, payload)
                        .then(res => {
                            authUtility.storeToken(res.data.token);
                            return res;
                        }), options),
        }
    },
    logout: () => {
        return {
            useMutation:
                (options?: Omit<UseMutationOptions<AxiosResponse<never>, unknown, never, unknown>, "mutationFn"> | undefined) =>
                    useMutation((payload) => axios.delete(`/${prefix}/token`, payload), options),
        }
    },
    me: () => {
        const queryClient = useQueryClient();
        const queryKey = prefix + '-show-me';
        return {
            useQuery: (id: string,
                options?: QueryServiceOptions<AxiosResponse<any>>) => useQuery(
                    [queryKey, id],
                    ({ signal }) => axios.get(`/${prefix}/me`, { signal }),
                    options
                ),
            invalidate: () => queryClient.invalidateQueries([queryKey]),
            queryKey
        }
    }
})


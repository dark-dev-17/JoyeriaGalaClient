import axios, { type AxiosInstance } from "axios";
import {
    useContext,
    useEffect,
    useMemo,
    useState,
    createContext,
    type ReactNode
} from "react";
import type { AccessTokenResponse } from "../../api/GalaJewerlyClient";

interface IAuthGala {
    setAccessToken: (newToken: AccessTokenResponse) => void
    accessToken: AccessTokenResponse | null | undefined
    axiosIntance: () => AxiosInstance
}

const AuthGalaContext = createContext<IAuthGala | null>(null);

export interface AuthGalaProviderProps {
    children?: React.ReactNode;
}

const AuthGalaProvider = (props: AuthGalaProviderProps) => {
    const { children } = props;

    // const axiosIntance: AxiosInstance = axios.create({
    //     baseURL: import.meta.env.VITE_HOST_API_JEWERLY,
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    //     responseType: "json",
    // });

    // State to hold the authentication token
    const [accessToken, setAccessToken_] = useState<AccessTokenResponse | undefined | null>(
        localStorage.getItem("token") === null || localStorage.getItem("token") === undefined || localStorage.getItem("token") === "" ? undefined : JSON.parse(localStorage.getItem("token") ?? ""));

    // Function to set the authentication token
    const setAccessToken = (newToken: AccessTokenResponse) => {
        setAccessToken_(newToken);
        localStorage.setItem("token", JSON.stringify(newToken))
    };

    const axiosIntance = (): AxiosInstance =>{
        if (accessToken) {
            return axios.create({
               baseURL: import.meta.env.VITE_HOST_API_JEWERLY,
               headers: {
                   "Content-Type": "application/json",
                   authorization: `Bearer ${accessToken?.accessToken}`,
               },
               responseType: "json",
           });
        } else {
           return axios.create({
               baseURL: import.meta.env.VITE_HOST_API_JEWERLY,
               headers: {
                   "Content-Type": "application/json",
               },
               responseType: "json",
           });
        }
    }
    useEffect(() => {
        // if (accessToken) {
        //     axiosIntance.defaults.headers.common["Authorization"] = "Bearer " + accessToken.accessToken;
        //     // localStorage.setItem("token", accessToken.accessToken ?? "");
        //     // axiosIntance.interceptors.request.use(
        //     //     function (config) {
        //     //         // Do something before request is sent
        //     //         // const token = localStorage.getItem('authToken');
        //     //         // if (token) {
        //     //         // }
        //     //         config.headers.Authorization = `Bearer ${accessToken.accessToken}`;
        //     //         return config;
        //     //     },
        //     //     function (error) {
        //     //         // Do something with request error
        //     //         return Promise.reject(error);
        //     //     }
        //     // );
        // } else {
        //    delete axiosIntance.defaults.headers.common["Authorization"];
        //     // localStorage.removeItem("token");
        // }
        // console.log(axiosIntance)
        // // console.log(axiosIntance.defaults.headers.common)
    }, [accessToken, axiosIntance]);

    // Memoized value of the authentication context
    const contextValue = useMemo(
        () => ({
            accessToken,
            setAccessToken,
            axiosIntance
        }),
        [accessToken]
    );

    // Provide the authentication context to the children components
    return (
        <AuthGalaContext.Provider value={contextValue}>{children}</AuthGalaContext.Provider>
    );
}

export const useGalaAuth = () => {
    return useContext(AuthGalaContext);
};

export default AuthGalaProvider;
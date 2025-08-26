import { env } from "../config/env";

const BACK_END_URL = env.BACK_END_URL || "http://192.168.0.118:8081";

const API_ENDPOINTS = {
    LOGIN: `${BACK_END_URL}/api/user/login`,
    SIGNUP: `${BACK_END_URL}/api/user/sign-up`,
    GOOGLE_OAUTH: `${BACK_END_URL}/api/user/login/callback/google`,
    LOGOUT: `${BACK_END_URL}/api/user/logout`,

    //ADMIN API
    AD_LOGIN: `${BACK_END_URL}/api/auth/login`,
    AD_LOGOUT: `${BACK_END_URL}/api/auth/logout`,

    CREATE_CATEGORY: `${BACK_END_URL}/api/category`,
    GET_ALL_CATEGORY: `${BACK_END_URL}/api/category`,
    DELETE_CATEGORY: `${BACK_END_URL}/api/category`,

    CREATE_SUB_CATEGORY: `${BACK_END_URL}/api/category`,
    GET_ALL_SUB_CATEGORY: `${BACK_END_URL}/api/category`,
    DELETE_SUB_CATEGORY: `${BACK_END_URL}/api/category`,

    CREATE_CARD: `${BACK_END_URL}/api/card`,
    GET_ALL_CARD: `${BACK_END_URL}/api/card`,
    GET_ONE_CARD: `${BACK_END_URL}/api/card/:id`,
    UPDATE_CARD: `${BACK_END_URL}/api/card/:cardId`,
    DELETE_CARD: `${BACK_END_URL}/api/card`,

    CREATE_STORAGE: `${BACK_END_URL}/api/storage`,
    GET_ALL_STORAGE: `${BACK_END_URL}/api/storage`,
    DELETE_STORAGE: `${BACK_END_URL}/api/storage`,
};

export default API_ENDPOINTS;

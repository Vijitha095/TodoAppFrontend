
import commonApi from "./commonAPI";

const BASE_URL = import.meta.env.VITE_API_URL;

export const userRegister = (data) => {
    return commonApi(`${BASE_URL}/user`, "POST", data);
};

export const userLogin = (data) => {
    return commonApi(`${BASE_URL}/login`, "POST", data);
};

export const todoList = (header) => {
    return commonApi(`${BASE_URL}/todo`, "GET", "", header);
};

export const todoCreate = (data, header) => {
    return commonApi(`${BASE_URL}/todo`, "POST", data, header);
};

export const todoDelete = (id, header) => {
    return commonApi(`${BASE_URL}/todo/detail/${id}`, "DELETE", "", header);
};

export const getTodo = (id, header) => {
    return commonApi(`${BASE_URL}/todo/detail/${id}`, "GET", "", header);
};

export const todoUpdate = (id, data, header) => {
    return commonApi(`${BASE_URL}/todo/detail/${id}`, "PUT", data, header);
};

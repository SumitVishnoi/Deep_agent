import axios from "axios"

const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
    withCredentials: true
})


export const research = async ({topic})=> {
    const response = await api.post("/api/research", {topic})

    return response.data
}
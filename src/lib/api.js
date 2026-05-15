import apiClient from "./apiClient";

export const SignIn = async (email, password) => {
    const response = await apiClient.post("/api/auth/login/", { email, password });
    return response.data;
};

export const GetUserData = async () => {
    const response = await apiClient.get("/api/auth/me/");
    return response.data;
}

export const GetQuizzes = async () => {
    const response = await apiClient.get("/api/quizzes/");
    return response.data;
}

export const GetQuizData = async (quizId) => {
    const response = await apiClient.get(`/api/quizzes/${quizId}/`);
    return response.data;
}

export const SubmitQuiz = async (payload, quizId) => {
    const response = await apiClient.post(`/api/quizzes/${quizId}/submit/`, payload);
    return response.data;
}


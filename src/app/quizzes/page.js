"use client"
import { GetQuizzes } from "@/lib/api";
import { Box, Container, Typography, CircularProgress } from "@mui/material";
import { useState, useEffect } from "react";
import QuizCard from "@/components/quizCard";

export default function Quizzes() {
    const [quizzes, setQuizzes] = useState()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const GetData = async () => {
            try {
                const data = await GetQuizzes()
                setQuizzes(data);
                setLoading(false);
                console.log(data);
            } catch (error) {
                toast.error(error?.response?.data?.detail || "something went wrong");
            }
        }

        GetData()
    }, [])
    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', height: '40vh', bgcolor: 'primary.main', color: 'white', p: 5 }}>
                <Typography variant="h2" component="h2">Quizzes</Typography>
            </Box>

            <Container maxWidth='lg' sx={{ mt: 4, p: 4, bgcolor: '#eee', borderRadius: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Box sx={{ width: '100%' }}>
                    <Typography variant="h4" component="h3" sx={{ mb: 4 }}>Available Quizzes</Typography>
                    {
                        !loading ?
                            (!quizzes ?
                                <Typography variant="body1" sx={{ textAlign: 'center' }}>No quizzes available</Typography>
                                : quizzes.map((quiz) => (
                                    <QuizCard key={quiz.id} quiz={quiz} />
                                ))) : <CircularProgress aria-label="Loading…" />
                    }
                </Box>
            </Container>
        </>
    )
}
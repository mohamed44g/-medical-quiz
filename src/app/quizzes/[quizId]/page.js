"use client"
import { GetQuizData, SubmitQuiz } from "@/lib/api";
import { Box, Container, Typography, Button, LinearProgress } from "@mui/material"
import { useState, useEffect } from "react"
import { useParams, useRouter } from 'next/navigation'
import { toast } from "react-hot-toast";
import QuestionCard from "@/components/questionCard";



export default function QuizIdPage() {
    const [questions, setQuestion] = useState([]);
    const [quizData, setQuizData] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, SetAnswer] = useState(new Map())
    const { quizId } = useParams();
    const currentQuestion = questions[currentIndex || 0];
    const totalQuestion = questions.length;
    const router = useRouter()

    const handleChange = (event) => {
        SetAnswer((prevMap) => {
            const newMap = new Map(prevMap);
            newMap.set(currentQuestion?.id, event.target.value);
            return newMap;
        })
    }

    const HandelSubmit = async () => {
        const formattedAnswers = Array.from(answers, ([id, option]) => ({
            question_id: id,
            selected_option_id: option
        }));


        const payload = {
            answers: formattedAnswers
        };

        const response = await SubmitQuiz(payload, quizId)
        toast.success("quiz submited successfully you will be redirect to reulit page")
        sessionStorage.setItem('quizResult', JSON.stringify(response));

        router.push(`/quizzes/${quizId}/result`)
    }



    useEffect(() => {
        const GetQuestions = async () => {
            try {
                const data = await GetQuizData(quizId)
                setQuestion(data.questions);
                setQuizData(data);
            } catch (error) {
                toast.error(error?.response?.data?.detail || "something went wrong");
            }
        }

        GetQuestions()
    }, [])

    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', height: '30vh', bgcolor: 'primary.main', color: 'white', p: 5 }}>
                <Typography variant="h2" component="h2">{quizData?.title}</Typography>
            </Box>

            <LinearProgress variant="determinate" value={(currentIndex / totalQuestion) * 100} color="success" sx={{ height: 8 }} />

            <Container maxWidth="lg" sx={{ py: 8 }}>
                <QuestionCard
                    currentIndex={currentIndex}
                    totalQuestion={totalQuestion}
                    currentQuestion={currentQuestion}
                    answers={answers}
                    handleChange={handleChange}
                    setCurrentIndex={setCurrentIndex}
                    HandelSubmit={HandelSubmit}
                />
            </Container>
        </>
    )
}
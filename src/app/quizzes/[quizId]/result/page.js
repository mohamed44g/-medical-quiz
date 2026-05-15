"use client"
import { Box, Typography, Stack, Container, Paper, Button } from "@mui/material"
import { useEffect, useState } from "react"
import Link from "next/link"
import ResultCard from "@/components/resultCard"

export default function Result() {
    const [resultData, setResultData] = useState(null)


    useEffect(() => {
        const result = sessionStorage.getItem('quizResult')
        const resultData = JSON.parse(result)
        setResultData(resultData)

    }, [])


    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', height: '30vh', bgcolor: 'primary.main', color: 'white', p: 5 }}>
                <Box>
                    <Typography variant="h2" component="h2">Quiz result</Typography>
                    <Stack direction="row" spacing={3} sx={{ p: 1, mt: 2 }}>
                        <Typography variant="h6" component="h6">total Score: {resultData?.score}</Typography>
                        <Typography variant="h6" component="h6">correct answers: {resultData?.correct_answers}</Typography>
                        <Typography variant="h6" component="h6">wrong answers: {resultData?.wrong_answers}</Typography>
                        <Typography variant="h6" component="h6">percentage: {resultData?.percentage}%</Typography>
                    </Stack>
                </Box>
            </Box>

            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Typography variant="h5" component="h5">Questions</Typography>
                <hr />

                {
                    resultData?.results && resultData?.results.map((result) => {
                        return (
                            <ResultCard key={result.question_id} result={result} />
                        )
                    })
                }

                <Stack direction={'row'} sx={{ mt: 3, justifyContent: 'space-between' }}>
                    <Link href={`/quizzes/${resultData?.quiz_id}`}><Button variant="contained">Restart Quiz</Button></Link>
                    <Link href={`/quizzes`}><Button variant="contained">Back to Quizzes</Button></Link>
                </Stack>
            </Container>
        </>
    )
}

import { Card, Typography, Stack, Button } from "@mui/material";
import Link from "next/link";

export default function QuizCard({ quiz }) {
    return (
        <Card sx={{ width: '95%', p: 4, color: "#000", m: 3, mx: 'auto', borderRadius: 3 }} key={quiz.id}>
            <Typography variant="h5" component="h4" sx={{ color: "#000" }}>{quiz.title}</Typography>
            <Stack direction={'row'} sx={{ mt: 1, mb: 2 }}>
                <Typography variant="body1" sx={{ color: "#000" }}>{quiz.specialty}</Typography>
                <Typography variant="body1" sx={{ color: "#000", marginInline: 1 }}>|</Typography>
                <Typography variant="body1" sx={{ color: "#000" }}>{quiz.questions_count} questions</Typography>
            </Stack>

            <Link href={`/quizzes/${quiz.id}`}><Button color="primary" variant="contained">Start Quiz</Button></Link>
        </Card>
    );
}
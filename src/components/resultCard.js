import { Paper, Typography } from "@mui/material"

export default function ResultCard({ result }) {
    return (
        <Paper key={result.question_id} sx={{ p: 3, bgcolor: '#eee', borderRadius: 2, mt: 5 }}>
            <Typography variant="body1" component="p">question: {result.question_id}</Typography>
            <Typography variant="body1" component="p">selected option: {result.selected_option_id}</Typography>
            <Typography variant="body1" component="p">correct option: {result.correct_option_id}</Typography>
            <Typography variant="body1" component="p">is correct: {result.is_correct ? 'true' : 'false'} </Typography>
        </Paper>
    )
}
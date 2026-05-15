
import { Box, Button, Paper, Typography } from "@mui/material"
import AnswerForm from "./answerForm"

export default function QuestionCard({ currentIndex, totalQuestion, currentQuestion, answers, handleChange, setCurrentIndex, HandelSubmit }) {
    return (
        <Paper sx={{ p: 3, bgcolor: '#eee', borderRadius: 2 }}>
            <Typography variant="h5" component="h5">Question</Typography>
            <Typography variant="body2" component="p" sx={{ mt: 1 }}>Question {currentIndex + 1} of {totalQuestion}</Typography>
            <Typography variant="h6" component="h6" sx={{ mt: 1 }}>{currentQuestion?.text}</Typography>
            <AnswerForm answers={answers} currentQuestion={currentQuestion} handleChange={handleChange} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <Button variant="outlined" disabled={currentIndex === 0} onClick={() => setCurrentIndex((prev) => prev - 1)}>Previous</Button>
                {
                    //prevent user from sumbit quiz without answer all question
                    currentIndex === totalQuestion - 1 ?
                        <Button variant="contained" color="success" disabled={answers.size != totalQuestion} onClick={HandelSubmit}>Submit</Button>
                        : <Button variant="contained" onClick={() => currentIndex < totalQuestion - 1 && setCurrentIndex((prev) => prev + 1)}>Next</Button>
                }
            </Box>
        </Paper>
    )
}

import { FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material"

export default function AnswerForm({ answers, currentQuestion, handleChange }) {
    return (
        <FormControl sx={{ p: 2 }}>
            <RadioGroup
                name="controlled-radio-buttons-group"
                value={answers.get(currentQuestion?.id) || ''}
                onChange={handleChange}
            >
                {currentQuestion?.options?.map((option, index) => (
                    <FormControlLabel key={index} value={option.id} control={<Radio />} label={option.text} />
                ))}
            </RadioGroup>
        </FormControl>
    )
}
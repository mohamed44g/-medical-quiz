"use client"
import { Box, Container, FormControl, Typography, TextField, Button } from "@mui/material";
import { AccountCircle } from "@mui/icons-material";
import { useState } from "react";
import { SignIn } from "@/lib/api";
import { toast } from "react-hot-toast";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";


export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const HandelSubmit = async () => {
        if (!email || !password) {
            toast.error("Please fill in all fields");
            return;
        }
        try {
            const response = await SignIn(email, password);
            console.log(response);
            Cookies.set('token', response.token);
            toast.success("Login successful and you will be redirected to the home page in 2 seconds");
            setTimeout(() => {
                router.push('/home');
            }, 2000);
        } catch (error) {
            toast.error(error.response.data.detail || "something went wrong");
        }
    }
    return (
        <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <Box sx={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', bgcolor: '#eee', p: 3, borderRadius: 2 }}>
                <Typography variant="h6" component="h1" gutterBottom>
                    Login
                </Typography>
                <AccountCircle sx={{ width: 80, height: 80 }} color="primary" />

                <FormControl sx={{ mt: 2 }}>
                    <TextField id="outlined-basic" label="email" variant="outlined" sx={{ mb: 2 }} value={email} onChange={(e) => setEmail(e.target.value)} />
                    <TextField type="password" id="outlined-basic" label="password" variant="outlined" sx={{ mb: 2 }} value={password} onChange={(e) => setPassword(e.target.value)} />
                    <Button variant="contained" onClick={HandelSubmit}>Login</Button>
                </FormControl>
            </Box>
        </Container>
    );
}
"use client"
import { GetUserData } from "@/lib/api";
import { Box, Container, Paper, Stack, Typography, Card, CardActionArea } from "@mui/material";
import Cookies from "js-cookie";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast"
import { useRouter } from "next/navigation"
import { Quiz, Person, Logout } from "@mui/icons-material"

const CardComponent = ({ children }) => {
    return (
        <Card variant="outlined" sx={{ bgcolor: 'transparent', border: 0 }}>
            {children}
        </Card>
    )
}

export default function Home() {
    const [userData, setUserData] = useState()
    const router = useRouter()

    useEffect(() => {
        const GetData = async () => {
            try {
                const data = await GetUserData()

                setUserData(data);
            } catch (error) {
                toast.error(error?.response?.data?.detail || "something went wrong");
            }
        }

        GetData()
    }, [])

    const HandelLogout = () => {
        toast.success("Loged out successfully")
        Cookies.remove('token')
        router.push('/login')
    }
    return (
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <Box sx={{ width: '100%' }}>
                <Paper sx={{ bgcolor: "#eee", p: 3, borderRadius: 5, width: '90%' }}>
                    <Typography variant="h5" component={'h5'} sx={{ mt: 2 }}>user data</Typography>
                    <hr />

                    <Box sx={{ m: 2 }}>
                        <Typography variant="body1" component={"p"} sx={{ mt: 1 }}>Name: {userData?.name}</Typography>
                        <Typography variant="body1" component={"p"} sx={{ mt: 1 }}>Email: {userData?.email}</Typography>
                        <Typography variant="body1" component={"p"} sx={{ mt: 1 }}>Role: {userData?.role}</Typography>
                    </Box>
                </Paper>

                <Box sx={{ mt: 5, width: '90%' }}>
                    <Stack direction={'row'} sx={{ justifyContent: 'space-between' }}>
                        <Link href="/quizzes" style={{ width: '30%', padding: "30px", display: 'inline-block', backgroundColor: '#eee', textAlign: 'center' }}>
                            <CardComponent>
                                <Quiz color="primary" />
                                <Typography variant="body1" component={"p"} sx={{ mt: 1 }}>Medical Quizzes</Typography>
                            </CardComponent>
                        </Link>

                        <Link href="/profile" style={{ width: '30%', padding: "30px", display: 'inline-block', backgroundColor: '#eee', textAlign: 'center' }}>
                            <CardComponent>
                                <Person color="primary" />
                                <Typography variant="body1" component={"p"} sx={{ mt: 1 }}>Profile</Typography>
                            </CardComponent>
                        </Link>


                        <Card variant="outlined" sx={{ bgcolor: '#eee', width: '30%', textAlign: 'center' }}>
                            <CardActionArea sx={{ width: '100%', height: "100%" }} onClick={HandelLogout}>
                                <Logout color="primary" />
                                <Typography variant="body1" component={"p"} sx={{ mt: 1 }}>Logout</Typography>
                            </CardActionArea>
                        </Card>
                    </Stack>
                </Box>
            </Box >
        </Container >
    );
}
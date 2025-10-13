import { Box, Button, Paper, TextField, Typography } from "@mui/material"
import LoginIcon from "@mui/icons-material/Login"

function Login: React.FC (){
    return (
        <Box>
            <Paper>
                <Box>
                    <LoginIcon />
                    <Typography>Bem vindo</Typography>
                    <Typography>Faça seu login</Typography>
                </Box>
                <Box>
                    <TextField label="Email"/>
                    <TextField label="Senha"/>
                    <Button>Entrar</Button>
                </Box>
            </Paper>
        </Box>
    );
}

export default Login;
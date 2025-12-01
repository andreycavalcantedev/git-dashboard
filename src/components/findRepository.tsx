import { useState } from "react";
import { useRepStore } from "../store/repStore";
import { Box, TextField, CircularProgress, Stack, Alert, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function FindRepository() {
    const { userName, setUserName, setRep } = useRepStore();
    const [load, setLoad] = useState(false);
    const [error, setError] = useState("");

    async function searchRepository() {
        if (!userName.trim()) {
            setError("Digite o nome do usuário!");
            return;
        }

        setLoad(true);
        setError("");
        setRep([]);

        try {
            const response = await fetch(`https://api.github.com/users/${userName}/repos`);

            if (!response.ok) {
                setError("Usuário não encontrado!");
                setLoad(false);
                return;
            }

            const data = await response.json();
            setRep(data)
        } catch {
            setError("Erro ao buscar repositórios");
        }

        setLoad(false);
    }

    return (
        <div style={{ maxWidth: 500, margin: "20px auto" }} >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row"
                }}
            >
                <TextField 
                    label = "Usuário do GitHub"
                    value={userName}
                    onChange={(e) => {setUserName(e.target.value)}}
                    fullWidth
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            searchRepository();
                        }
                    }}
                    sx={{ 
                        width: "400px",
                    }}
                />
                <IconButton
                    onClick={searchRepository}
                    sx={{
                        backgroundColor: "#1976d2",
                        color: "white",
                        marginRight: 1,
                        "&:hover": {
                            backgroundColor: "#115293",
                        },
                        borderRadius: "50%",
                        width: "55px",
                        marginLeft: "10px"
                    }}
                >
                    <SearchIcon />
                </IconButton>
            </Box>

            {load && (
                <Stack direction="row" spacing={2} sx={{ marginTop: 2 }}>
                    <CircularProgress size={28} />
                    <span>Carregando...</span>
                </Stack>
            )}

            {error && <Alert severity="error" sx={{ marginTop: 2 }}>{error}</Alert>}
        </div>
    );
}
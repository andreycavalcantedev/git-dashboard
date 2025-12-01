import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";

type Props = {
    repos: any[];
}

export default function RepositoryTable({ repos }: Props) {
    return (
        <TableContainer 
            component={Paper} 
            elevation={3} 
            sx={{ 
                marginTop: 3,
                borderRadius: 2,
                overflow: "hidden"
            }} 
        >
            <Table>
                <TableHead>
                    <TableRow sx={{ backgroundColor: "#1976d2" }} >
                        <TableCell sx={{ color: "white", fontWeight: "bold" }}><strong>Nome</strong></TableCell>
                        <TableCell sx={{ color: "white", fontWeight: "bold" }}><strong>Linguagem</strong></TableCell>
                        <TableCell sx={{ color: "white", fontWeight: "bold" }}><strong>Estrelas</strong></TableCell>
                        <TableCell sx={{ color: "white", fontWeight: "bold" }}><strong>Forks</strong></TableCell>
                        <TableCell sx={{ color: "white", fontWeight: "bold" }}><strong>Última atualização</strong></TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {repos.map((repo, index) => (
                        <TableRow 
                            key={repo.id}
                            sx={{
                                backgroundColor: index % 2 === 0 ? "#f7faff" : "#e9eef6",
                                "&:hover": {
                                    backgroundColor: "#dbe4f3",
                                    transition: "0.2s"
                                }
                            }}
                        >
                            <TableCell>{repo.name}</TableCell>
                            <TableCell>{repo.language || "não definida"}</TableCell>
                            <TableCell>{repo.stargazers_count}</TableCell>
                            <TableCell>{repo.forks}</TableCell>
                            <TableCell>
                                {new Date(repo.updated_at).toLocaleDateString("pt-BR")}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
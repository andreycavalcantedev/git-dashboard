import FindRepository from "../components/findRepository";
import RepositoryTable from "../components/repositoryTable";
import RepositoryChart from "../components/repositoryChart";
import { useRepStore } from "../store/repStore";
import { Typography, Box } from "@mui/material";

export default function Home() {

    const rep = useRepStore((state) => state.rep);

    return (
        <Box 
            sx={{ 
                padding: 3,
                display: "block",
                width: "96.22%",
                backgroundColor: "#f4f7fb"
            }}
        >
            <Box sx={{ mb: 3 }}>
                <Typography variant="h3" align="center">
                    Git Dashboard
                </Typography>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 2,
                }}
            >
                <FindRepository />
                {rep.length > 0 && <RepositoryChart />}
            </Box>

            {rep.length > 0 && (
                <RepositoryTable repos={rep} />
            )}
        </Box>
    );
}

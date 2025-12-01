import { useRepStore } from "../store/repStore";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";
import { ToggleButtonGroup, ToggleButton, Paper } from "@mui/material";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088FE", "#00C49F"];

export default function RepositoryChart() {
    const { languageStats, chartType, setChartType } = useRepStore();

    if (!languageStats.length) return null;

    return (
        <Paper sx={{ padding: 2, marginTop: 4 }} >
            <ToggleButtonGroup
                exclusive
                value={chartType}
                onChange={(e, v) => v && setChartType(v)}
                sx={{ marginBottom: 2 }}
            >
                <ToggleButton value="bar" >Gráfico de Barras</ToggleButton>
                <ToggleButton value="pie" >Gráfico de Pizza</ToggleButton>
            </ToggleButtonGroup>

            {chartType === "bar" && (
                <BarChart width={500} height={300} data={languageStats} >
                    <XAxis dataKey="language" />
                    <YAxis />
                    <Bar dataKey="count">
                        {languageStats.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Bar>
                    <Tooltip
                        formatter={(value) => {
                            const total = languageStats.reduce((acc, item) => acc + item.count, 0);
                            const percent = ((value as number / total) * 100).toFixed(1) + "%";
                            return [`${value} (${percent})`, "Repositórios"];
                        }}
                        labelFormatter={(label) => `Linguagem: ${label}`}
                    />
                </BarChart>
            )}

            {chartType === "pie" && (
                <PieChart width={500} height={300}>
                    <Pie
                        data={languageStats}
                        dataKey="count"
                        nameKey="language"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {languageStats.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip 
                        formatter={(value) => {
                            const total = languageStats.reduce((acc, item) => acc + item.count, 0);
                            const percent = ((value as number / total) * 100).toFixed(1) + "%";
                            return [`${value} (${percent})`, "Repositórios"];
                        }}
                        labelFormatter={(label, payload) => {
                            if (!payload || !payload.length) return "";
                            return `Linguagem: ${payload[0].name}`;
                        }}
                    />
                    <Legend />
                </PieChart>
            )}
        </Paper>
    );
}
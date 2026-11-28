import { Box, Typography, Button } from "@mui/material"
import { useState } from "react"
import { enqueueSnackbar } from "notistack";
import { DataGrid } from "@mui/x-data-grid";
import NewItem from "./components/newItem";


export default function App(){
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState([]);

  const columns = [
    {field: "name", headerName: "nom", width: 70},
    {field: "rayon", headerName: "rayon", width: 100},
    {field: "number", headerName: "nombre", width: 50},
  ];

  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      width: "100vw",
      height: "100vh",
      alignItems: "center"
    }}>
      <Typography variant="h3">
        Liste de courses
      </Typography>
      <Box sx={{
        border: "solid 2px black",
        height: {sx: "30vh", md: "50vh"},
        width: "50vw",
        borderRadius: 3,
        backgroundColor: "#f2fbf6",
        boxShadow: 6,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}>
        <Button variant="contained" color="success" onClick={() => setOpen(true)}>
          Ajouter un élément
        </Button>
        {rows.length > 0 ? (
          <DataGrid 
            rows={rows}
            columns={columns}
          />
        ) : (
          <Typography>
            Aucun élément enregistré pour le moment
          </Typography>
        )}
      </Box>
      <NewItem open={open} setOpen={setOpen} setRows={setRows} />
    </Box>
  )  
}
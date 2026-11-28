import { Box, Button, Dialog, DialogContent, Typography } from "@mui/material";

export default function NewItem({ setRows, open, setOpen }){

    const handleNewItem = () => {
        return null
    }

    return (
        <Dialog open={open}>
            <DialogContent sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3
            }}>
                <Typography sx={{
                    textAlign: "center",
                    
                }}>
                    Ajouter
                </Typography>
                <Box sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 2
                }}>
                    <Button variant="contained" color="error" onClick={() => setOpen(false)}>
                        Fermer
                    </Button>
                    <Button variant="contained" color="success" onClick={handleNewItem}>
                        Valider
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
}
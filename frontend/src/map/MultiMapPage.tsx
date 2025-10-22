import {Avatar, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, List, ListItem, ListItemAvatar, ListItemText, styled, TextField, Typography, useTheme} from "@mui/material";
import {
    Capability,
    MapEntry,
    useMapListQuery,
    useMapSelectCurrentMutation,
    useRobotStatusQuery,
    useMapRenameMutation,
    useMapDeleteMutation,
} from "../api";
import {useCapabilitiesSupported} from "../CapabilitiesProvider";
import EditMap, { mode } from "./EditMap";
import {SegmentEditHelp} from "./res/SegmentEditHelp";
import {VirtualRestrictionEditHelp} from "./res/VirtualRestrictionEditHelp";
import {useSnackbar} from "notistack";
import React from "react";
import {
    Map as MapIcon,
    Delete as DeleteIcon,
    DriveFileRenameOutline as RenameIcon,
    CheckCircleOutline as DefaultIcon
} from "@mui/icons-material";

const Container = styled(Box)({
    flex: "1",
    height: "100%",
    display: "flex",
    flexFlow: "column",
    justifyContent: "center",
    alignItems: "center",
});

const MultiMapPage = (): React.ReactElement => {
    const [openDeleteDialog, setOpenDeleteDialog] = React.useState(false);
    const [renameDialogOpen, setRenameDialogOpen] = React.useState(false);
    const [newMapName, setNewMapName] = React.useState("");
    const [selectedMap, setSelectedMap] = React.useState<MapEntry>();
    const handleClose = () => {
        setOpenDeleteDialog(false);
    }
    const {
        data: mapsData,
        isPending: mapsIsPending,
        isError: mapsLoadError,
        refetch: refetchMaps
    } = useMapListQuery();

    const {
        data: robotStatus,
        isPending: robotStatusPending
    } = useRobotStatusQuery();

    const [
    ] = useCapabilitiesSupported(
        Capability.MapList,
    );

    const {
        mutate: executeMapSelectCurrentAction,
        isPending: mapSelectCurrentActionExecuting
    } = useMapSelectCurrentMutation();

    const {
        mutate: executeMapRenameAction,
        isPending: mapRenameActionExecuting
    } = useMapRenameMutation();

    const {
        mutate: executeMapDeleteAction,
        isPending: mapDeleteActionExecuting
    } = useMapDeleteMutation();

    const theme = useTheme();

    let helpText = "";


    if (mapsLoadError) {
        return (
            <Container>
                <Typography color="error">Error loading map data</Typography>
                <Box m={1}/>
                <Button color="primary" variant="contained" onClick={() => {
                    return refetchMaps();
                }}>
                    Retry
                </Button>
            </Container>
        );
    }

    if ((!mapsData && mapsIsPending) || (!robotStatus && robotStatusPending) || mapRenameActionExecuting || mapSelectCurrentActionExecuting || mapDeleteActionExecuting) {
        return (
            <Container>
                <CircularProgress/>
            </Container>
        );
    }

    if (!mapsData) {
        return (
            <Container>
                <Typography align="center">No map data</Typography>;
            </Container>
        );
    }

    if (!robotStatus) {
        return (
            <Container>
                <Typography align="center">No robot status</Typography>;
            </Container>
        );
    }

    return <>
        <Dialog open={renameDialogOpen} onClose={() => {
                setRenameDialogOpen(false);
            }}>
                <DialogTitle>Rename Segment</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        How should the Map with the ID {selectedMap?.id} be called?
                    </DialogContentText>
                    <TextField
                        autoFocus
                        margin="dense"
                        variant="standard"
                        label="Map name"
                        fullWidth
                        value={newMapName}
                        onChange={(e) => {
                            setNewMapName(e.target.value);
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => {
                        setRenameDialogOpen(false);
                    }}>Cancel</Button>
                    <Button
                        onClick={() => {
                            setRenameDialogOpen(false);
                            selectedMap && executeMapRenameAction({
                                map_id: selectedMap?.id,
                                name: newMapName.trim()
                            });
                            setNewMapName('');
                        }}>
                        Rename
                    </Button>
                </DialogActions>
            </Dialog>
        <Dialog
            open={openDeleteDialog}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">
            {"Use Google's location service?"}
            </DialogTitle>
            <DialogContent>
            <DialogContentText id="alert-dialog-description">
                Are you sure you want to delete map '{selectedMap?.name}'?
                This action cannot be undone.
            </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} autoFocus>Cancel</Button>
                <Button 
                    color="error" 
                    onClick={() => selectedMap && executeMapDeleteAction({map_id: selectedMap?.id})} 
                >
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
        <List 
        // dense={dense}
        >
        {mapsData.map(map => 
        <ListItem
            key={map.id}
            secondaryAction={
                <>
                    <IconButton 
                        onClick={() => {
                            setSelectedMap(map);
                            setOpenDeleteDialog(true);
                        }}
                        edge="end" 
                        aria-label="delete"
                    >
                        <DeleteIcon />
                    </IconButton>
                    <IconButton onClick={() => {
                        setSelectedMap(map);
                        executeMapSelectCurrentAction({map_id: map.id});
                    }} edge="end" aria-label="default">
                        <DefaultIcon color={map.cur ? 'success' : 'disabled'} />
                    </IconButton>
                    <IconButton 
                        onClick={() => {
                            setSelectedMap(map);
                            setNewMapName(map.name);
                            setRenameDialogOpen(true);
                        }}
                        edge="end" 
                        aria-label="rename">
                        <RenameIcon />
                    </IconButton>
                </> 
            }
        >
            <ListItemAvatar>
            <Avatar>
                <MapIcon />
            </Avatar>
            </ListItemAvatar>
            <ListItemText
            primary={map.name}
            />
        </ListItem>,
        )}
    </List>
  </>
};

export default MultiMapPage;

import {
    Select,
    MenuItem,
    Typography,
    Grid,
    ToggleButtonGroup
} from "@mui/material";
import React, { useEffect } from "react";
import {
    MapEntry,
    useMapListQuery,
    useMapSelectCurrentMutation,
} from "../api";
import ControlsCard from "./ControlsCard";

import {
    Map as MapIcon,
} from "@mui/icons-material";


const Maps = (): React.ReactElement => {
    const {
        data,
        isPending,
        isError,
    } = useMapListQuery();

    const {
        mutate: executeMapSelectCurrentAction,
        isPending: mapSelectCurrentActionExecuting
    } = useMapSelectCurrentMutation();

    const [current, setCurrent] = React.useState<number | undefined>(0);
    useEffect(() => {
        if (data){
            console.log(data?.find(map => map.cur)?.id)
            setCurrent(data?.find(map => map.cur)?.id)
        }
    }, [data])


    const mapsDetails = React.useMemo(() => {
        if (isError) {
            return (
                <Typography color="error">Error loading maps state</Typography>
            );
        }

        if (data === undefined) {
            return null;
        }

        if (data.length === 0) {
            return (
                <Typography color="textSecondary">No maps found</Typography>
            );
        }
        console.log(current)

        return (
            <Grid container direction="row" alignItems="center" pt={1}>
                <Grid item sx={{flexGrow: 1}}>
                    <ToggleButtonGroup size="small" fullWidth>
                        <Select
                            fullWidth
                            defaultValue={current}
                            value={current || ''}
                            onChange={(e) => {
                                const mapId = e.target.value as number;
                                setCurrent(mapId)
                                executeMapSelectCurrentAction({map_id: mapId})

                            }}
                            >
                            {data?.map(map => (
                                <MenuItem key={map.id} value={map.id} selected={map.cur}>{map.name}</MenuItem>
                            ))}
                        </Select>
                    </ToggleButtonGroup>
                </Grid>
            </Grid>
        );
    }, [data, isError, current]);

    return (
        <ControlsCard icon={MapIcon} title="Maps" isLoading={isPending}>
            <Grid container direction="row" sx={{maxHeight: "4em"}}>
                {mapsDetails}
            </Grid>
            
        </ControlsCard>
    );
};

export default Maps;

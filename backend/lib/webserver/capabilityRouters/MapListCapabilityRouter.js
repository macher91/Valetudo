const CapabilityRouter = require("./CapabilityRouter");
const ValetudoMapSnapshot = require("../../entities/core/ValetudoMapSnapshot");

class MapListCapabilityRouter extends CapabilityRouter {
    initRoutes() {
        this.router.get("/", async (req, res) => {
            try {
                res.json(await this.capability.getMaps());
            } catch (e) {
                this.sendErrorResponse(req, res, e);
            }
        });

        this.router.put("/", this.validator, async (req, res) => {
            if (req.body.map_id !== undefined) {
                try {
                    switch (req.body.action) {
                        case "map_select_current":
                            await this.capability.setMap(req.body.map_id);
                            break
                        case "map_rename":
                            await this.capability.renameMap(req.body.map_id, req.body.name);
                            break
                        case "map_delete":
                            await this.capability.deleteMap(req.body.map_id);
                            break     
                    }
                    res.sendStatus(200);
                } catch (e) {
                    this.sendErrorResponse(req, res, e);
                }
                    
            } else {
                res.sendStatus(400);
            }
        });
    }
}

module.exports = MapListCapabilityRouter;

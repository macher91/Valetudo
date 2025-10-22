const MapListCapability = require("../../../core/capabilities/MapListCapability");
const Logger = require("../../../Logger");
const events = require("../../../valetudo_events/events");

/**
 * @template {import("../ViomiValetudoRobot")} T
 * @extends MapListCapability<T>
 */
class ViomiMapListCapability extends MapListCapability {

    constructor(options) {
        super(options);
        this.maps = options.maps;
    }
    /**
     * @abstract
     * @returns {Promise<void>}
     */
    async getMaps() {
        const maps = await this.robot.sendCommand("get_map");
        this.robot.state.maps = maps;
        await this.robot.valetudoEventStore.raise(new events.MultiMapRefreshValetudoEvent({}));
        return maps;
    }

    async setMap(mapId) {
        return await this.robot.sendCommand("set_map", [mapId]);
    }

    async deleteMap(mapId) {
        return await this.robot.sendCommand("delete_map", [mapId]);
    }
    async renameMap(mapId, mapName) {
        return await this.robot.sendCommand("rename_map", {"mapID": mapId, "name": mapName});
    }

    /**
     * @returns {string}
     */
    getType() {
        return ViomiMapListCapability.TYPE;
    }
}

module.exports = ViomiMapListCapability;

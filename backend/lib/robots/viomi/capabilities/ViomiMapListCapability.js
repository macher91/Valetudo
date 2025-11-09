const MapListCapability = require("../../../core/capabilities/MapListCapability");
const ValetudoMultiMap = require("../../../entities/core/ValetudoMultimapMap");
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
     * @returns {Promise<Array<ValetudoMultiMap>>}
     */
    async getMaps() {
        const maps = (await this.robot.sendCommand("get_map")).map(map => {
            return new ValetudoMultiMap(map)
        })
        this.robot.state.maps = maps;
        await this.robot.valetudoEventStore.raise(new events.MultiMapRefreshValetudoEvent({}));
        return maps;
    }

    async setMap(mapId) {
        await this.robot.sendCommand("set_map", [mapId]);
        this.robot.pollMap(); //This will lead to a map update which then causes a mqtt refresh
        await this.robot.valetudoEventStore.raise(new events.MultiMapRefreshValetudoEvent({}));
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

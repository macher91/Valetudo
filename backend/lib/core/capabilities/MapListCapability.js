const Capability = require("./Capability");
const NotImplementedError = require("../NotImplementedError");

/**
 * @template {import("../ValetudoRobot")} T
 */
class MapListCapability extends Capability {
    /**
     * @abstract
     * @returns {Promise<void>}
     */
    async getMaps(maps) {
        throw new NotImplementedError();
    }

    async setMap(mapId) {
        throw new NotImplementedError();
    }

    async deleteMap(mapId) {
        throw new NotImplementedError();
    }

    async renameMap(mapId, mapName) {
        throw new NotImplementedError();
    }

    /**
     * @returns {string}
     */
    getType() {
        return MapListCapability.TYPE;
    }
}

MapListCapability.TYPE = "MapListCapability";

module.exports = MapListCapability;

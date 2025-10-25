const Capability = require("./Capability");
const NotImplementedError = require("../NotImplementedError");
const ValetudoMultiMap = require("../../entities/core/ValetudoMultimapMap");

/**
 * @template {import("../ValetudoRobot")} T
 */
class MapListCapability extends Capability {
    /**
     * @abstract
     * @returns {Promise<Array<ValetudoMultiMap>>}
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

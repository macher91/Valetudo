const StateAttribute = require("./StateAttribute");

class MultiMapStateAttribute extends StateAttribute {
    /**
     * @param {object} options
     * @param {Array<import("../../map/ValetudoMap")>} options.maps
     * @param {object} [options.metaData]
     */
    constructor(options) {
        super(options);

        this.maps = options.maps;
    }
}

module.exports = MultiMapStateAttribute;
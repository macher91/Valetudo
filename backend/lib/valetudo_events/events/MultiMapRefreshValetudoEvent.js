const ValetudoEvent = require("./ValetudoEvent");

class MultiMapRefreshValetudoEvent extends ValetudoEvent {
    /**
     *
     * @param {object}   options
     * @param {object}  [options.metaData]
     * @class
     */
        constructor(options) {
            super(Object.assign({}, options, {id: MultiMapRefreshValetudoEvent.ID}));
        }
    }
    
    MultiMapRefreshValetudoEvent.ID = "multimap_maps_resfreshed";

module.exports = MultiMapRefreshValetudoEvent;

const ValetudoEventHandler = require("./ValetudoEventHandler");

class MultiMapRefreshValetudoEventHandler extends ValetudoEventHandler {
    /**
     * @param {ValetudoEventHandler.INTERACTIONS} interaction
     * @returns {Promise<boolean>}
     */
    async interact(interaction) {
        return true
    }
}

module.exports = MultiMapRefreshValetudoEventHandler;

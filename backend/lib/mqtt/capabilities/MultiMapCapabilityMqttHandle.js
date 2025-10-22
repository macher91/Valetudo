const CapabilityMqttHandle = require("./CapabilityMqttHandle");
const DataType = require("../homie/DataType");
const PropertyMqttHandle = require("../handles/PropertyMqttHandle");
const Logger = require("../../Logger");
const { InLineHassComponent, MultiMapHassComponent } = require("../homeassistant/components");
const ComponentType = require("../homeassistant/ComponentType");
const EntityCategory = require("../homeassistant/EntityCategory");
const HassAnchor = require("../homeassistant/HassAnchor");

class MultiMapCapabilityMqttHandle extends CapabilityMqttHandle {
    /**
     * @param {object} options
     * @param {import("../handles/RobotMqttHandle")} options.parent
     * @param {import("../MqttController")} options.controller MqttController instance
     * @param {import("../../core/ValetudoRobot")} options.robot
     * @param {import("../../core/capabilities/MapListCapability")} options.capability
     */
    constructor(options) {
        super(Object.assign(options, {
            friendlyName: "Multi-Map"
        }));
        this.capability = options.capability;

        this.registerChild(new PropertyMqttHandle({
            parent: this,
            controller: this.controller,
            topicName: "multimap",
            friendlyName: "getMaps",
            datatype: DataType.STRING,
            getter: async () => {
                return JSON.stringify(await this.capability.getMaps());
            },
            helpText: "This handle allows you to get all maps."
        }).also((prop) => {
            const capabilityType = options.capability.getType();
            Logger.info("MultiMapCapabilityMqttHandle init");
            this.controller.withHass((hass) => {
                prop.attachHomeAssistantComponent(
                    new MultiMapHassComponent({
                        hass: hass,
                        robot: this.robot,
                        name: capabilityType,
                        friendlyName: "Maps",
                        componentType: ComponentType.SELECT,
                        autoconf: {
                            // state_topic: prop.getBaseTopic(),
                            state_topic: this.controller.hassAnchorProvider.getTopicReference(
                                HassAnchor.REFERENCE.MULTI_MAP_LIST
                            ),
                            value_template: "{{ value.name }}",
                            command_topic: prop.getBaseTopic() + "/set",
                            icon: "mdi:map",
                            entity_category: EntityCategory.CONFIG,
                        }
                    })
                );
            });
        }));
    }
}

MultiMapCapabilityMqttHandle.OPTIONAL = false;

module.exports = MultiMapCapabilityMqttHandle;
const CapabilityMqttHandle = require("./CapabilityMqttHandle");
const ComponentType = require("../homeassistant/ComponentType");
const DataType = require("../homie/DataType");
const EntityCategory = require("../homeassistant/EntityCategory");
const HassAnchor = require("../homeassistant/HassAnchor");
const InLineHassComponent = require("../homeassistant/components/InLineHassComponent");
const PropertyMqttHandle = require("../handles/PropertyMqttHandle");
const MultiMapRefreshValetudoEvent = require("../../valetudo_events/events/MultiMapRefreshValetudoEvent");
const { MultiMapHassComponent } = require("../homeassistant/components");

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
            friendlyName: "Multi-map"
        }));
        this.capability = options.capability;

        this.registerChild(new PropertyMqttHandle({
            parent: this,
            controller: this.controller,
            topicName: "maps",
            friendlyName: "getMaps",
            datatype: DataType.STRING,
            getter: async () => {
                return await this.capability.getMaps();
            },
            helpText: "This handle allows you to get all maps."
        })
            .also((prop) => {
                const capabilityType = options.capability.getType();
                this.controller.withHass((hass) => {
                    prop.attachHomeAssistantComponent(
                        new MultiMapHassComponent({
                            hass: hass,
                            robot: this.robot,
                            name: capabilityType,
                            friendlyName: "Maps",
                            componentType: ComponentType.SELECT,
                            autoconf: {
                                state_topic: prop.getBaseTopic(),
                                // state_topic: this.controller.hassAnchorProvider.getTopicReference(
                                //     HassAnchor.REFERENCE.MULTI_MAP_LIST
                                // ),
                                value_template: "{{ value.name }}",
                                icon: "mdi:map",
                                entity_category: EntityCategory.CONFIG,
                            }
                        })
                    );
                });
            })
        );


        this.registerChild(new PropertyMqttHandle({
            parent: this,
            controller: this.controller,
            topicName: "currentMap",
            friendlyName: "Current map",
            datatype: DataType.STRING,
            format: "",
            setter: async (value) => {
                const maps = await this.capability.getMaps();
                const map = maps.find(m => {
                    return m.name === value;
                });

                if (map) {
                    await this.capability.setMap(map.id);
                    this.controller.onMapUpdated()
                } else {
                    throw new Error("Invalid map name");
                }
            },
            getter: async () => {
                const maps = await this.capability.getMaps();

                const activeMap = maps.find(m => {
                    return m.cur;
                });

                if (activeMap) {
                    return activeMap.name;
                } else {
                    return null;
                }
            },
            helpText: "This handle allows you to select a map by its name."
        }).also((prop) => {
            const capabilityType = this.capability.getType();

            this.controller.withHass((hass) => {
                prop.attachHomeAssistantComponent(
                    new InLineHassComponent({
                        hass: hass,
                        robot: this.robot,
                        name: capabilityType,
                        friendlyName: "Map selection",
                        componentType: ComponentType.SELECT,
                        autoconf: {
                            state_topic: prop.getBaseTopic(),
                            value_template: "{{ value }}",
                            command_topic: prop.getBaseTopic() + "/set",
                            options: MultiMapCapabilityMqttHandle.CONSTANT_MAPS,
                            icon: "mdi:mdiMapCheck",
                            entity_category: EntityCategory.CONFIG,
                        }
                    })
                );
            });
        }
        )
        );

        // .also((prop) => {

        //     this.controller.withHass((hass) => {
        //         this.hassComponent = new InLineHassComponent({
        //             hass: hass,
        //             robot: this.robot,
        //             name: this.capability.getType(),
        //             friendlyName: "Map selection",
        //             componentType: ComponentType.SELECT,
        //             autoconf: {
        //                 state_topic: prop.getBaseTopic(),
        //                 command_topic: prop.getBaseTopic() + "/set",
        //                 json_attributes_topic: this.controller.hassAnchorProvider.getTopicReference(
        //                     HassAnchor.REFERENCE.MULTI_MAP_LIST
        //                 ),
        //                 json_attributes_template: "{{ value | fromjson }}",
        //                 options: [],
        //                 icon: "mdi:map-search",
        //                 entity_category: EntityCategory.CONFIG
        //             }
        //         });
        //         // this.mapProperty.attachHomeAssistantComponent(this.hassComponent);
        //     });

        //     // this.controller.valetudoEventStore.on(MultiMapRefreshValetudoEvent.ID, () => {
        //     //     if (this.hassComponent) {
        //     //         this.updateHassOptions();
        //     //     }
        //     // });

        //     // if (this.hassComponent) {
        //     //     this.updateHassOptions();
        //     // }
        // }))


        // async updateHassOptions() {
        //     const maps = await this.capability.getMaps();
        //     const mapNames = maps.map(m => {
        //         return m.name;
        //     });

        //     this.mapProperty.format = mapNames.join(",");
        //     this.hassComponent.autoconf.options = mapNames;

        //     await this.controller.hassAnchorProvider.getAnchor(
        //         HassAnchor.ANCHOR.MULTI_MAP
        //     ).post(JSON.stringify(maps));

        //     this.controller.withHass((hass) => {
        //         hass.reconfigureDevice(this.robot);
        //     });
        // }

        // getInterestingStatusAttributes() {
        //     return [];
        // }
    }
}

MultiMapCapabilityMqttHandle.CONSTANT_MAPS = ["Ground floor", "1st floor"]

module.exports = MultiMapCapabilityMqttHandle;
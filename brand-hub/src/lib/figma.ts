export const FIGMA_FILE = "https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System";
export const figmaUrl = (nodeId: string) => `${FIGMA_FILE}?node-id=${nodeId.replace(":", "-")}`;
export const PAGES = {
  grids: "10:93", collage: "10:94", foundations: "10:95", graphics: "10:96",
  components: "10:97", blocks: "10:98", applications: "10:99", slides: "10:100",
};

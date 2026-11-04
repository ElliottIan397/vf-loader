
/* Digitol MIR Section Navigation
   Independent Voiceflow extension
*/

(function () {
  const sections = {
    competitor_map: "market-map",
    technical_appendix: "technicalappendix"
  };

  const extension = {
    name: "NAVIGATE_MIR_SECTION",
    type: "effect",

    match: ({ trace }) =>
      trace?.type === "NAVIGATE_MIR_SECTION" ||
      trace?.payload?.name === "NAVIGATE_MIR_SECTION",

    effect: async ({ trace }) => {
      const section =
        trace?.payload?.section ||
        trace?.payload?.payload?.section;

      const targetId = sections[section];

      if (!targetId) {
        console.warn("MIR: Unknown section", section);
        return;
      }

      const target = document.getElementById(targetId);

      if (!target) {
        console.warn("MIR: Section not found", targetId);
        return;
      }

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      console.log("MIR: Navigated to", section);
    }
  };

  window.DigitolMIRNavigation = {
    extension
  };
})();

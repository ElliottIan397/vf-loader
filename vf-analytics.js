(function () {
    "use strict";

    if (window.__vfAnalyticsLoaded) return;
    window.__vfAnalyticsLoaded = true;

    var opened = false;
    var engaged = false;
    var preloaded = false;

    var initialQuestion =
        new URLSearchParams(window.location.search).get("q");

    function track(eventName) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: eventName
        });

        console.log("[VF Analytics]", eventName);
    }

    window.addEventListener("message", function (event) {
        if (event.origin !== window.location.origin) return;

        var data = event.data;

        if (typeof data === "string") {
            try {
                data = JSON.parse(data);
            } catch (e) {
                return;
            }
        }

        if (!data || !data.type) return;

        if (data.type === "voiceflow:open" && !opened) {
            opened = true;
            track("ai_agent_open");
        }

        if (data.type !== "voiceflow:interact") return;

        var action = data.payload && data.payload.action;

        if (!action || action.type !== "text") return;

        var message = action.payload;

        if (typeof message !== "string" || !message.trim()) return;

        if (initialQuestion &&
            message.trim() === initialQuestion.trim()) {

            if (!preloaded) {
                preloaded = true;
                track("ai_agent_preloaded_question");
            }

            return;
        }

        if (!engaged) {
            engaged = true;
            track("ai_agent_engagement");
        }
    });

    console.log("[VF Analytics] Loaded");
})();

import { defineConfig } from "@gtkx/config";


export default defineConfig({
    applicationId: "com.dockcratelite",
    applicationIcon: "data/icons",
    girPath: [
        "lib/sysroots/amd64/usr/share/gir-1.0"
    ],
    future: {
        v2ByteArrays: true,
        v2ValueReturns: true,
        v2FinishResults: true,
        v2InoutReturns: true,
        v2ResourceImports: true,
        v2DefaultLibraries: true,
        v2TreeShaking: true,
    },
    deploy: {
        name: "Dock Crate Lite",
        summary: "Dock Crate Lite",
        description: [
            "Dock Crate Lite",
        ],
        categories: ["Utility"],
    },
});

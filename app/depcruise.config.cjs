module.exports = {
    options: {
        tsPreCompilationDeps: true,
        tsConfig: {
            fileName: "tsconfig.json"
        }
    },
    forbidden: [
        // ❌ No cross-feature imports
        {
            name: "no-cross-feature-imports",
            severity: "error",
            from: { path: "^src/features/([^/]+)/" }, // any feature
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src/features/(?!\\1/)",         // negative lookahead: blocks other features
            }
        },
        // ❌ App router can only use layouts & feature pages
        {
            name: "router-boundary",
            comment: "Router may only depend on layouts or feature pages",
            severity: "error",
            from: { path: "^src/app/router" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot: "^src/app/layouts|^src/features/.*/pages"
            }
        },
        // ❌ Pages only allowed specific dependencies
        {
            name: "feature-pages-boundary",
            severity: "error",
            from: { path: "^src/features/.*/pages" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot:
                    "^src/features/.*/(components|store|domain)|^src/shared/store"
            }
        },
        // ❌ Feature components restrictions
        {
            name: "feature-components-boundary",
            severity: "error",
            from: { path: "^src/features/.*/components" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot:
                    "^src/features/.*/(components|composables)|^src/shared/(components|composables)"
            }
        },
        // ❌ Feature store → only domain
        {
            name: "feature-store-boundary",
            severity: "error",
            from: { path: "^src/features/.*/store" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot: "^src/features/.*/domain"
            }
        },
        // ❌ Feature domain → services or plugins
        {
            name: "feature-domain-boundary",
            severity: "error",
            from: { path: "^src/features/.*/domain" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot:
                    "^src/features/.*/services|^src/features/.*/plugins|^src/shared/plugins"
            }
        },
        // ❌ Shared plugins must not depend on anything
        {
            name: "plugins-no-deps",
            severity: "error",
            from: { path: "^src/.*/plugins" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src"
            }
        },
        // ❌ No upward dependency to app from shared or features
        {
            name: "no-depend-on-app",
            severity: "error",
            from: { path: "^src/(shared|features)" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src/app"
            }
        }
    ]
};
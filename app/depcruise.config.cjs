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
            name: "features/feature-cannot-depend-on-another-feature",
            severity: "error",
            from: { path: "^src/features/([^/]+)/" }, // any feature
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src/features/(?!$1/)",         // negative lookahead: blocks other features
            }
        },
        // ❌ App router can only use layouts & feature pages
        {
            name: "app/router-can-only-depend-on-layouts-and-feature-pages",
            comment: "App router may only depend on layouts or feature pages (not other app layers or features)",
            severity: "error",
            from: { path: "^src/app/router" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot: "^src/app/layouts|^src/features/.*/pages"
            }
        },
        // ❌ Pages only allowed specific dependencies
        {
            name: "feature/pages-can-only-depend-on-components-stores-types-and-domain",
            severity: "error",
            from: { path: "^src/features/.*/pages" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot:
                    "^src/features/.*/(components|store|domain|types)|^src/shared/store"
            }
        },
        // ❌ Feature components restrictions
        {
            name: "feature/components-can-only-depend-on-shared-and-local-components-and-composables",
            severity: "error",
            from: { path: "^src/features/.*/components" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot:
                    "^src/features/.*/(components|composables|types)|^src/shared/(components|composables)"
            }
        },
        // ❌ Feature store → only domain
        {
            name: "feature/store-can-only-depend-on-domain",
            severity: "error",
            from: { path: "^src/features/.*/store" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot: "^src/features/.*/domain"
            }
        },
        // ❌ Feature domain → services or plugins
        {
            name: "feature/domain-can-only-depend-on-services-plugins-and-shared-plugins",
            severity: "error",
            from: { path: "^src/features/.*/domain" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot:
                    "^src/features/.*/(services|plugins|types)|^src/shared/plugins"
            }
        },
        // ❌ Feature services cannot depend on domain
        {
            name: "feature/services-cannot-depend-on-domain",
            severity: "error",
            from: { path: "^src/features/.*/services" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src/features/.*/domain"
            }
        },
        // ❌ Feature types must not depend on anything
        {
            name: "feature/types-must-not-depend-on-internal-src-code",
            severity: "error",
            from: { path: "^src/features/.*/types" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src"
            }
        },
        // ❌ Feature composables must not depend on anything
        {
            name: "feature/composables-must-not-depend-on-internal-src-code",
            severity: "error",
            from: { path: "^src/features/.*/composables" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src"
            }
        },
        // ❌ Shared plugins must not depend on anything
        {
            name: "shared/plugins-must-not-depend-on-internal-src-code",
            severity: "error",
            from: { path: "^src/.*/plugins" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src"
            }
        },
        // ❌ App components can only use shared components/composables
        {
            name: "app/components-can-only-depend-on-shared-components-and-composables",
            severity: "error",
            from: { path: "^src/app/components" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot: "^src/shared/(components|composables)"
            }
        },
        // ❌ App layouts can only use app components and shared components
        {
            name: "app/layouts-can-only-depend-on-app-components-and-shared",
            severity: "error",
            from: { path: "^src/app/layouts" },
            to: {
                dependencyTypesNot: ["npm"],
                pathNot: "^src/app/components|^src/shared/(components|composables)"
            }
        },
        // ❌ No upward dependency to app from shared or features
        {
            name: "shared-and-features/cannot-depend-on-app-layer",
            severity: "error",
            from: { path: "^src/(shared|features)" },
            to: {
                dependencyTypesNot: ["npm"],
                path: "^src/app"
            }
        }
    ]
};
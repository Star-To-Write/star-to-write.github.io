import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = (
    error,
    request,
    context,
) => {
    const errorDetails =
        error instanceof Error
            ? {
                  name: error.name,
                  message: error.message,
                  stack: error.stack,
                  digest:
                      "digest" in error && typeof error.digest === "string"
                          ? error.digest
                          : undefined,
              }
            : { error };

    console.error("Next.js request error", {
        ...errorDetails,
        method: request.method,
        path: request.path.split("?")[0],
        route: context.routePath,
        router: context.routerKind,
        type: context.routeType,
    });
};

import type { ServerInit } from "@sveltejs/kit"

export const init: ServerInit = async () => {
    process.exit(1)
}
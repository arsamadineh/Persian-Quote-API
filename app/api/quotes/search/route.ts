import { engine, createNextHandler } from "@/lib/engine/instance";

export const dynamic = "force-dynamic";

export const GET = createNextHandler(engine);

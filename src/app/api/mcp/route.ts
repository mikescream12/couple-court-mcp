import { handleMcp } from "@/lib/handler";
export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";
export const GET = handleMcp, POST = handleMcp, DELETE = handleMcp, OPTIONS = handleMcp;

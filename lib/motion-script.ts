// The pause switch's remembered choice (see lib/motion.ts). Kept apart from the hooks there so
// the root layout, a server component, can inline the script.

export const MOTION_STORAGE_KEY = "fable-motion";

// Runs inline in <head>, so a remembered pause applies before anything moves
export const MOTION_INIT_SCRIPT = `try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}`;

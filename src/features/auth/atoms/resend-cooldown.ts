import { atomWithStorage } from "jotai/utils";
import { atom } from "jotai";

import { EMAIL_VERIFICATION_COOLDOWN_SECONDS } from "@/features/auth/utilities/constants";

const lastCooldownAtAtom = atomWithStorage<number | null>(
  "lastCooldownAt",
  null,
  undefined,
  { getOnInit: true }
);

const tickAtom = atom(0);

const resendCooldownAtom = atom(
  (get) => {
    get(tickAtom);

    const lastCooldownAt = get(lastCooldownAtAtom);
    if (!lastCooldownAt) return 0;

    const secondsPassed = Math.floor((Date.now() - lastCooldownAt) / 1000);
    const remainingSeconds =
      EMAIL_VERIFICATION_COOLDOWN_SECONDS - secondsPassed;

    const cooldown = Math.max(remainingSeconds, 0);
    return cooldown;
  },
  (_get, set, action: "start" | "reset" | "tick") => {
    switch (action) {
      case "start": {
        set(lastCooldownAtAtom, Date.now());
        return;
      }
      case "reset": {
        set(lastCooldownAtAtom, null);
        return;
      }
      case "tick": {
        set(tickAtom, (previous) => previous + 1);
        return;
      }
    }
  }
);

export { resendCooldownAtom };

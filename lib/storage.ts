import { createJSONStorage, type StateStorage } from "zustand/middleware";

/**
 * Persistence adapter.
 *
 * Today this writes to localStorage so the prototype works offline with zero setup.
 * To plug in a backend (Supabase / Firebase), implement the same three async methods
 * against your table/collection keyed by the signed-in user's id, e.g.:
 *
 *   getItem:    select state from player_state where user_id = :uid
 *   setItem:    upsert player_state (user_id, state, updated_at)
 *   removeItem: delete from player_state where user_id = :uid
 *
 * The store (lib/store.ts) never touches localStorage directly — only this adapter.
 */
const localAdapter: StateStorage = {
  getItem: (name) => {
    try {
      return typeof window === "undefined" ? null : window.localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      /* storage full or blocked — progress stays in memory for this session */
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      /* ignore */
    }
  },
};

export const playerStorage = createJSONStorage(() => localAdapter);
export const STORAGE_KEY = "icse-arcade:player:v1";

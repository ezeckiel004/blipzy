"use client";

import { useSyncExternalStore } from "react";
import { getBaseDomain, getBaseUrl } from "./workspaceApi";

const SERVER_DOMAIN = "blipzy-ecru.vercel.app";
const SERVER_URL = "https://blipzy-ecru.vercel.app";

const subscribe = () => () => {};

/** Current base domain, read on the client without a mount effect. */
export function useBaseDomain(): string {
  return useSyncExternalStore(
    subscribe,
    () => getBaseDomain(),
    () => SERVER_DOMAIN
  );
}

/** Current app URL, read on the client without a mount effect. */
export function useBaseUrl(): string {
  return useSyncExternalStore(
    subscribe,
    () => getBaseUrl(),
    () => SERVER_URL
  );
}

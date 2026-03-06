"use client";

import { useEffect, useRef, useCallback } from "react";
import { supabaseBrowser as supabase } from "@/lib/supabase-browser";

/**
 * Subscribe to Supabase Realtime changes on a table.
 * @param {string} table - The table name to listen to.
 * @param {Function} onInsert - Callback for INSERT events.
 * @param {Function} onUpdate - Callback for UPDATE events.
 * @param {Function} onDelete - Callback for DELETE events.
 * @param {object} filter - Optional filter { column, value } for row-level changes.
 */
export function useRealtime(table, { onInsert, onUpdate, onDelete, filter } = {}) {
  const channelRef = useRef(null);

  const subscribe = useCallback(() => {
    let channel = supabase.channel(`realtime-${table}-${Date.now()}`);

    const config = {
      event: "*",
      schema: "public",
      table,
    };

    if (filter?.column && filter?.value) {
      config.filter = `${filter.column}=eq.${filter.value}`;
    }

    channel = channel.on("postgres_changes", config, (payload) => {
      switch (payload.eventType) {
        case "INSERT":
          onInsert?.(payload.new);
          break;
        case "UPDATE":
          onUpdate?.(payload.new, payload.old);
          break;
        case "DELETE":
          onDelete?.(payload.old);
          break;
      }
    });

    channel.subscribe();
    channelRef.current = channel;
  }, [table, filter?.column, filter?.value, onInsert, onUpdate, onDelete]);

  useEffect(() => {
    subscribe();
    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [subscribe]);

  return {
    unsubscribe: () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    },
  };
}

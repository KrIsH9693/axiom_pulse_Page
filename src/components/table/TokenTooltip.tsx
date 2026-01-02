"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import { ReactNode } from "react";

export default function TokenTooltip({
  children,
  content,
}: {
  children: ReactNode;
  content: string | ReactNode;
}) {
  return (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Content
          className="bg-zinc-800 text-white px-3 py-1 rounded-md text-sm shadow-md"
          side="top"
        >
          {content}
          <Tooltip.Arrow className="fill-zinc-800" />
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

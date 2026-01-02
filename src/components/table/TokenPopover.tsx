"use client";

import * as Popover from "@radix-ui/react-popover";
import { Token } from "@/types/token";

interface TokenPopoverProps {
  token: Token;
}

export default function TokenPopover({ token }: TokenPopoverProps) {
  return (
    <Popover.Root>
      <Popover.Trigger className="text-blue-400 hover:underline">
        Info
      </Popover.Trigger>
      <Popover.Content className="bg-zinc-900 p-4 rounded shadow-lg w-64">
        <h3 className="font-bold">{token.name}</h3>
        <p>Symbol: {token.symbol}</p>
        <p>24h Change: {token.change.toFixed(2)}%</p>
        <p>Volume: ${token.volume.toLocaleString()}</p>
      </Popover.Content>
    </Popover.Root>
  );
}

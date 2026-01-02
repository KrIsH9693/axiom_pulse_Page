"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ReactNode } from "react";

interface TokenModalProps {
  trigger: ReactNode;
  children: ReactNode;
}

export default function TokenModal({ trigger, children }: TokenModalProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-900 p-6 rounded-md w-96 shadow-lg">
          <Dialog.Title className="sr-only">Token Details</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

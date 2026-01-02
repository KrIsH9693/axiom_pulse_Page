"use client";

import React, { ReactElement, ReactNode, useState } from "react";

interface TabsContextProps {
  activeValue: string;
  onChange: (val: string) => void;
}

interface TabsProps {
  defaultValue: string;
  children: ReactNode;
}

export default function Tabs({ defaultValue, children }: TabsProps) {
  const [active, setActive] = useState(defaultValue);

  const handleChange = (val: string) => {
    setActive(val);
  };

  return (
    <>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        return React.cloneElement(
          child as ReactElement<TabsContextProps>,
          {
            activeValue: active,
            onChange: handleChange,
          }
        );
      })}
    </>
  );
}

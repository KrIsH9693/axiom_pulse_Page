"use client";
import * as React from "react";

interface TabsProps {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (val: string) => void;
}

export function Tabs({ children, value, onValueChange }: TabsProps) {
  const [active, setActive] = React.useState(value || "");

  const handleChange = (val: string) => {
    setActive(val);
    onValueChange?.(val);
  };

  return (
    <div>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeValue: active, onChange: handleChange });
        }
        return child;
      })}
    </div>
  );
}

interface TabsListProps {
  children: React.ReactNode;
}

export function TabsList({ children }: TabsListProps) {
  return <div className="flex space-x-2">{children}</div>;
}

interface TabsTriggerProps {
  value: string;
  activeValue?: string;
  onChange?: (val: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function TabsTrigger({ value, activeValue, onChange, children, className }: TabsTriggerProps) {
  const isActive = activeValue === value;
  return (
    <button
      className={`px-4 py-2 rounded-md transition-colors duration-300 ${
        isActive ? "bg-zinc-800 text-white" : "bg-zinc-700 text-zinc-300 hover:bg-zinc-600"
      } ${className || ""}`}
      onClick={() => onChange?.(value)}
    >
      {children}
    </button>
  );
}

interface TabsContentProps {
  value: string;
  activeValue?: string;
  children: React.ReactNode;
}

export function TabsContent({ value, activeValue, children }: TabsContentProps) {
  if (value !== activeValue) return null;
  return <div className="mt-4">{children}</div>;
}

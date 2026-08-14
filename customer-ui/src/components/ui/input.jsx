import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        `
        h-14
        w-full
        rounded-2xl
        border
        border-slate-200
        bg-white
        px-4
        text-[15px]
        text-slate-900
        placeholder:text-slate-400

        shadow-sm

        transition-all
        duration-200

        outline-none

        hover:border-slate-300

        focus:border-emerald-500
        focus:ring-4
        focus:ring-emerald-100

        disabled:cursor-not-allowed
        disabled:opacity-60

        aria-invalid:border-red-500
        aria-invalid:ring-4
        aria-invalid:ring-red-100
        `,
        className,
      )}
      {...props}
    />
  );
}

export { Input };

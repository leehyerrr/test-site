// utils/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// import classNames from "classnames";
// import { twMerge } from "tailwind-merge";

// // Define ClassValue type similar to clsx
// export type ClassValue =
//   | string
//   | number
//   | null
//   | undefined
//   | { [key: string]: boolean }
//   | ClassValue[];

// export function cn(...inputs: ClassValue[]) {
//   return twMerge(classNames(inputs));
// }

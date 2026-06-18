import { useEffect, useState } from "react";

type Props = {
  name: string;
  age: number;
};

export function useMessage({ name, age }: Props) {
  function show(message: string) {
    console.log(age, name, message);
  }

  return { show };
}

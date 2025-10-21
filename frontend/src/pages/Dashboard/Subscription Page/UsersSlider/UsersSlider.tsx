import { useState } from "react";
import { Slider } from "@/components/ui/slider";

interface Props {
  defaultUsers: number;
  onChange: (n: number) => void;
}

export default function UsersSlider({ defaultUsers, onChange }: Props) {
  const [users, setUsers] = useState(defaultUsers);

  return (
    <div className="flex flex-col items-center w-full mb-6">
      <Slider
        defaultValue={[users]}
        max={100}
        step={1}
        onValueChange={([val]: number[]) => {
          setUsers(val);
          onChange(val);
        }}
        className="w-full cursor-pointer [&_[role=slider]]:border-2 [&_[role=slider]]:border-primaryBrown"
      />
      <p className="text-sm text-black/70 mt-2">{users} users</p>
    </div>
  );
}

import { RegisterOptions, UseFormRegister } from "react-hook-form";

interface InputProps {
  type: string;
  name: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  error?: string;
  rules?: RegisterOptions;
}
export default function Input({
  name,
  type,
  placeholder,
  register,
  error,
  rules,
}: InputProps) {
  return (
    <>
      <input
        {...register(name, rules)}
        type={type}
        placeholder={placeholder}
        className="w-full border-2  h-11 rounded-md px-2"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </>
  );
}

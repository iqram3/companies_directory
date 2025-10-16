interface Props {
  text: string;
  type?: "info" | "error";
}

export default function StatusMessage({ text, type = "info" }: Props) {
  const color = type === "error" ? "text-red-400" : "text-gray-300";
  return <div className={`py-6 text-center ${color}`}>{text}</div>;
}

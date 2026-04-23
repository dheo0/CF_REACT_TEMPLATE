import { CFInput } from "@/components/ui/CFInput";

export default function Home() {
  const onChange = (val: string) => {
    console.log(val + "test");
  };
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      input <CFInput inputType="text" defaultValue="1" onChange={onChange} />
    </div>
  );
}

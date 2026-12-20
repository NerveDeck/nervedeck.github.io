import { KnobLoader } from "@/components/site/knob-loader";

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <KnobLoader size={72} label="Loading" />
    </div>
  );
}

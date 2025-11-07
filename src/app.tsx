import { Suspense } from "react";
import { FormCard } from "./components/form-card";

export default function App() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center font-sans">
      <div className="w-full max-sm:px-4">
        <div className="mx-auto w-full max-w-7xl sm:px-6">
          <Suspense fallback={<div>Loading form...</div>}>
            <FormCard />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

import SurveyForm from "./multi-step-form";
import { Card, CardContent } from "./ui/card";

export function FormCard() {
  return (
    <Card className="grid min-h-[calc(100dvh---spacing(20))] md:min-h-[calc(100dvh-16rem)] h-full">
      <CardContent className="grid w-full lg:grid-cols-2 gap-8">
        <div className="w-full sm:max-w-[calc(100%---spacing(8))] md:max-w-[calc(100%---spacing(32))] mx-auto lg:max-w-[calc(100%-4rem)] xl:max-w-[calc(100%---spacing(32))]">
          <SurveyForm />
        </div>
        <div className="relative hidden rounded-lg bg-muted lg:flex lg:items-center lg:justify-center">
          <img
            alt="Placeholder"
            className="size-16 grayscale"
            height={64}
            src="/placeholder.svg"
            width={64}
          />
        </div>
      </CardContent>
    </Card>
  );
}

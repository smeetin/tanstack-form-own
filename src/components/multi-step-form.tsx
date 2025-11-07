import { revalidateLogic } from "@tanstack/react-form";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import {
  type FormData,
  FormSchema,
  StepOneSchema,
  StepTwoSchema,
} from "@/schema";
import { StepOneForm } from "./form/child-forms/step-one-form";
import { StepTwoForm } from "./form/child-forms/step-two-form";
import { useAppForm } from "./form/generic";
import { useFormStepper } from "./form/hooks/use-stepper";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";

const defaultValues: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
};

export default function SurveyForm() {
  const {
    currentStep,
    step,
    isFirstStep,
    handleBack,
    handleNextStepOrSubmit,
    currentValidator,
  } = useFormStepper([StepOneSchema, StepTwoSchema]);
  const surveryForm = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic({ mode: "change" }),
    validators: {
      onDynamic: currentValidator as typeof FormSchema,
      onDynamicAsyncDebounceMs: 300,
    },
    onSubmit: ({ value }) => {
      const parsedValues = FormSchema.safeParse(value);
      if (parsedValues.success) {
        toast("Success", {
          description: (
            <pre className="mt-2 overflow-x-auto rounded-md border bg-code p-3 text-code-foreground">
              <code>{JSON.stringify(parsedValues.data, null, 2)}</code>
            </pre>
          ),
          classNames: {
            content: "w-full",
          },
        });
      } else {
        toast("Failed");
      }
    },
  });

  const groups: Record<number, ReactNode> = {
    1: <StepOneForm form={surveryForm} />,
    2: <StepTwoForm form={surveryForm} />,
  };

  const handleNext = async () => {
    await handleNextStepOrSubmit(surveryForm);
  };
  const current = groups[currentStep];
  return (
    <surveryForm.AppForm >
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        className="h-full py-10"
      >
        <div className="flex flex-col gap-4  w-full h-full">
          <div className="mb-6">
            <Progress
              className="w-full"
              // biome-ignore lint/style/noMagicNumbers: Simple
              value={(currentStep / Object.keys(groups).length) * 100}
            />
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex-1 will-change-transform"
              exit={{ opacity: 0, y: 35 }}
              initial={{ opacity: 0, y: -35 }}
              key={currentStep}
              transition={{
                duration: 0.65,
                type: "spring",
                ease: ["backIn"],
                damping: 25,
                stiffness: 300,
              }}
            >
              {current}
            </motion.div>
          </AnimatePresence>
          {/*<Separator className="my-6 w-full" />*/}
          <div className="flex w-full items-center justify-between gap-3">
            <surveryForm.StepButton
              disabled={isFirstStep && !step.isCompleted}
              label="Previous"
              onClick={() => {
                handleBack();
              }}
              variant={"outline"}
            />
            {step.isCompleted ? (
              <surveryForm.SubmitButton
                label="Submit"
                onClick={handleNext}
                type="submit"
              />
            ) : (
              <surveryForm.StepButton
                label="Next"
                onClick={handleNext}
                variant={"outline"}
              />
            )}
          </div>
        </div>
      </form>
    </surveryForm.AppForm>
  );
}

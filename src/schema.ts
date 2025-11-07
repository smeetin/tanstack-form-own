import { z } from "zod";

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 50;

const FormSchema = z.object({
  firstName: z
    .string()
    .min(MIN_NAME_LENGTH, { message: "First name is required" })
    .max(MAX_NAME_LENGTH, {
      message: "First name must be less than MAX_NAME_LENGTH characters.",
    })
    .toLowerCase()
    .trim(),
  lastName: z
    .string()
    .min(MIN_NAME_LENGTH, { message: "Last name is required" })
    .max(MAX_NAME_LENGTH, {
      message: "First name must be less than 50 characters.",
    })
    .toLowerCase()
    .trim(),
  email: z
    .email({ message: "Please enter a valid email address" })
    .toLowerCase()
    .trim(),
  phoneNumber: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, {
      message: "Please enter a valid phone number (E.164 format recommended)",
    })
    .trim(),
});

const StepOneSchema = FormSchema.pick({
  firstName: true,
  lastName: true,
});

const StepTwoSchema = FormSchema.pick({
  email: true,
  phoneNumber: true,
});

const StepSchema = z.discriminatedUnion("step", [
  z.object({ step: z.literal(1), data: StepOneSchema }),
  z.object({ step: z.literal(2), data: StepTwoSchema }),
]);

const defaultValues: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
};

type FormData = z.infer<typeof FormSchema>;
type StepOneData = z.infer<typeof StepOneSchema>;
type StepTwoData = z.infer<typeof StepTwoSchema>;

export {
  FormSchema,
  StepOneSchema,
  StepTwoSchema,
  StepSchema,
  defaultValues,
  type FormData,
  type StepOneData,
  type StepTwoData,
};

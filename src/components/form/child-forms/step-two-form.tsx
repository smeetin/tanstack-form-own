import { FieldDescription, FieldSet } from "@/components/ui/field";
import { defaultValues } from "@/schema";
import { withForm } from "../generic";

const StepTwoForm = withForm({
  defaultValues,
  render({ form }) {
    return (
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <h2 className="font-bold text-2xl">Step 2</h2>
          <h1 className="font-bold text-2xl">Contact Details</h1>
          <FieldDescription>
            Please provide your contact details
          </FieldDescription>
        </div>
        <div className="flex flex-col gap-4">
          <form.AppField name="email">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField label="Email" placeholder="Enter your email" />
              </FieldSet>
            )}
          </form.AppField>
          <form.AppField name="phoneNumber">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="Phone number"
                  placeholder="Enter your phone number"
                />
              </FieldSet>
            )}
          </form.AppField>
        </div>
      </div>
    );
  },
});

export { StepTwoForm };

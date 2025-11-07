import { FieldDescription, FieldSet } from "@/components/ui/field";
import { defaultValues } from "@/schema";
import { withForm } from "../generic";

const StepOneForm = withForm({
  defaultValues,
  render({ form }) {
    return (
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <h2 className="font-medium text-2xl">Step 1</h2>
          <h1 className="font-medium text-2xl">Personal Details</h1>
          <FieldDescription>
            Please provide your personal details
          </FieldDescription>
        </div>
        <div className="flex flex-col gap-4">
          <form.AppField name="firstName">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="First Name"
                  placeholder="Enter your first name"
                />
              </FieldSet>
            )}
          </form.AppField>
          <form.AppField name="lastName">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="Last Name"
                  placeholder="Enter your last name"
                />
              </FieldSet>
            )}
          </form.AppField>
        </div>
      </div>
    );
  },
});

export { StepOneForm };

import { FieldDescription, FieldSet } from "@/components/ui/field";
import type { StepOneData } from "@/schema";
import { withFieldGroup } from "../generic";

const defaultValues: StepOneData = { firstName: "", lastName: "" };

export const StepOneGroup = withFieldGroup({
  defaultValues,

  render({ group }) {
    return (
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <h2 className="font-bold text-2xl">Step 1</h2>
          <h1 className="font-bold text-2xl">Personal Details</h1>
          <FieldDescription>
            Please provide your personal details
          </FieldDescription>
        </div>

        <div className="flex flex-col gap-4">
          <group.AppField name="firstName">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="First Name"
                  placeholder="Enter your first name"
                />
              </FieldSet>
            )}
          </group.AppField>

          <group.AppField name="lastName">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="Last Name"
                  placeholder="Enter your last name"
                />
              </FieldSet>
            )}
          </group.AppField>
        </div>
      </div>
    );
  },
});

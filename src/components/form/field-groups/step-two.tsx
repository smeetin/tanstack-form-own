import { FieldDescription, FieldSet } from "@/components/ui/field";
import type { StepTwoData } from "@/schema";
import { withFieldGroup } from "../generic";

const defaultValues: StepTwoData = { email: "", phoneNumber: "" };

export const StepTwoGroup = withFieldGroup({
  defaultValues,

  render({ group }) {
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
          <group.AppField name="email">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="Email"
                  placeholder="Enter your email"
                  type="email"
                />
              </FieldSet>
            )}
          </group.AppField>

          <group.AppField name="phoneNumber">
            {(field) => (
              <FieldSet className="w-full">
                <field.TextField
                  label="Phone Number"
                  placeholder="Enter your phone number"
                />
              </FieldSet>
            )}
          </group.AppField>
        </div>
      </div>
    );
  },
});

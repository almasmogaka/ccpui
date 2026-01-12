import { Checkbox } from "@headlessui/react";
import { Field, useField } from "formik";
import { useState, type ReactNode } from "react";

interface InputProps {
  label?: string;
  name: string;
  validate?: (value: any) => undefined | string | Promise<any>;
  type?: string;
  multiple?: boolean;
  value?: string;
  id?: string | any;
  placeholder?: string | any;
  children?: ReactNode;
  className?: string;
  rows?: string;
  as?: string;
}

const TextInput: React.FC<InputProps> = ({ label, ...props }) => {
  // useField() returns [formik.getFieldProps(), formik.getFieldMeta()]
  // which we can spread on <input>. We can use field meta to show an error
  // message if the field is invalid and it has been touched (i.e. visited)
  const [field, meta] = useField(props);
  return (
    <>
      <label htmlFor={props.id || props.name}>{label}</label>
      <input {...field} {...props} />
      {meta.touched && meta.error ? (
        <div className="error text-red-500">{meta.error}</div>
      ) : null}
    </>
  );
};

const TextAreaInput: React.FC<InputProps> = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <>
      <label htmlFor={props.id || props.name}>{label}</label>
      <Field {...field} {...props} />
      {meta.touched && meta.error ? (
        <div className="error text-red-500">{meta.error}</div>
      ) : null}
    </>
  );
};

const CheckboxInput: React.FC<InputProps> = ({ children, ...props }) => {
  // React treats radios and checkbox inputs differently from other input types: select and textarea.
  // Formik does this too! When you specify `type` to useField(), it will
  // return the correct bag of props for you -- a `checked` prop will be included
  // in `field` alongside `name`, `value`, `onChange`, and `onBlur`
  const [field, meta] = useField({ ...props, type: "checkbox" });
  return (
    <div>
      <label className="pl-1 checkbox-input flex items-center text-sm leading-5 text-[#424242] h-5 not-italic align-top normal-case">
        <input {...field} {...props} />
        {children}
      </label>
      {meta.touched && meta.error ? (
        <div className="error text-red-300">{meta.error}</div>
      ) : null}
    </div>
  );
};

const SelectInput: React.FC<InputProps> = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <div>
      <label htmlFor={props.id || props.name}>{label}</label>
      <select {...field} {...props} />
      {meta.touched && meta.error ? (
        <div className="error text-red-300">{meta.error}</div>
      ) : null}
    </div>
  );
};

const CheckboxField = () => {
  const [enabled, setEnabled] = useState(false);
  return (
    <Checkbox
      checked={enabled}
      onChange={setEnabled}
      className="group block size-4 rounded border bg-white data-checked:bg-[#03300a]"
    >
      {/* Checkmark icon */}
      <svg
        className="stroke-white opacity-0 group-data-checked:opacity-100"
        viewBox="0 0 14 14"
        fill="none"
      >
        <path
          d="M3 8L6 11L11 3.5"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Checkbox>
  );
};

export { TextInput, TextAreaInput, CheckboxInput, SelectInput, CheckboxField };

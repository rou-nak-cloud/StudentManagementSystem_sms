const VARIANT_CLASSES = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  danger: "btn-danger",
};

export default function Button({ variant = "primary", className = "", ...props }) {
  return (
    <>
      <button
        {...props}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${className}`}
      />
    </>
  );
}

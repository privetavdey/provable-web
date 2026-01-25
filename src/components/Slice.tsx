import cx from "classix";

export default function Slice({
  children,
  className = "",
  unconstrained = false,
  _type,
}: {
  children?: React.ReactNode;
  className?: string;
  unconstrained?: boolean;
  _type?: string;
}) {
  return (
    <section
      className={cx(
        "w-full",
        !unconstrained && "lg:px-100 mx-auto px-margin-1 grid-contain",
        className
      )}
    >
      {children}
    </section>
  );
}

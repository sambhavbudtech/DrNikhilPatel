const variants = {
  primary:
    "bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-dark hover:shadow-xl",
  secondary:
    "border border-brand/25 bg-white text-brand shadow-sm hover:border-brand/40 hover:bg-brand/5",
};

const baseStyles =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 motion-reduce:transform-none";

export default function Button({
  children,
  className = "",
  href,
  variant = "primary",
  ...props
}) {
  const Element = href ? "a" : "button";

  return (
    <Element
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...(href ? { href } : {})}
      {...props}
    >
      {children}
    </Element>
  );
}
